/* Три форми сайту в справжньому Chrome. Відповіді API підмінено: у базу й Telegram нічого не йде */

import { test, expect } from '@playwright/test';

let sent;

test.beforeEach(async ({ page }) => {
  sent = [];
  await page.clock.setSystemTime(new Date('2027-01-15T12:00:00Z')); // реєстрація ще відкрита, коли б не запустили тест
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:5190)/, (route) => {
    const request = route.request();
    if (!request.url().startsWith('http://localhost:3000/api/')) return route.abort(); // шрифти, карта, відео, погода
    if (request.method() === 'POST') sent.push({ path: new URL(request.url()).pathname, body: request.postDataJSON() });
    return route.fulfill({
      status: request.method() === 'POST' ? 201 : 200,
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: { status: 'registered', capacity: 30, seatsLeft: 12, registrationOpen: true }
    });
  });
});

test('контактна форма: спершу помилки, потім успішна відправка', async ({ page }) => {
  await page.goto('/index.html');
  const form = page.locator('#feedbackForm');
  await form.locator('[type=submit]').click();
  await expect(form.locator('#username')).toHaveAttribute('aria-invalid', 'true');
  expect(sent).toHaveLength(0);

  await form.locator('#username').fill('Олена');
  await form.locator('#email').fill('olena@example.com');
  await form.locator('#phone').fill('+380501234567');
  await form.locator('#message').fill('Коли починається пробний урок?');
  await form.locator('#agreement').check();
  await form.locator('[type=submit]').click();
  await expect(page.getByText('Заявку отримано.')).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0].body).toMatchObject({ type: 'question', email: 'olena@example.com' });
});

test('пробний урок: вікно заявки, телефон приведено до +380', async ({ page }) => {
  await page.goto('/index.html');
  await page.locator('main [data-lead="trial"]').first().click();
  const modal = page.locator('#lead-modal');
  await modal.locator('#lead-name').fill('Максим');
  await modal.locator('#lead-contact').fill('050 123 45 67');
  await modal.locator('[name=consent]').check();
  await modal.locator('[data-lead-form] [type=submit]').click();
  await expect(modal.getByText('Заявку прийнято!')).toBeVisible();
  expect(sent[0].body).toMatchObject({ type: 'trial', contact: '+380501234567' });
});

test('реєстрація на інтенсив', async ({ page }) => {
  await page.goto('/intensive.html');
  const form = page.locator('[data-reg-form]');
  await form.locator('#reg-name').fill('Софія');
  await form.locator('#reg-contact').fill('@sofiia_test');
  await form.locator('[name=consent]').check();
  await form.locator('[type=submit]').click();
  await expect(page.getByText('Місце заброньовано!')).toBeVisible();
  expect(sent[0].path).toBe('/api/events/intensive-2027/registrations');
});
