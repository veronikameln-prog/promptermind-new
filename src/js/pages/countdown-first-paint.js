/* Перші цифри таймера інтенсиву. Звичайний скрипт (не модуль) одразу після списку цифр:
   виконується під час розбору HTML, тож таймер не чекає на модулі. Далі щосекунди оновлює countdown.js */
(function (list) {
  const left = Math.floor((new Date(list.closest('[data-countdown]').dataset.countdown) - Date.now()) / 1000);
  if (left < 0) {
    list.style.display = 'none';
    return;
  }
  const plural = new Intl.PluralRules('uk');
  [left / 86400, (left / 3600) % 24, (left / 60) % 60, left % 60].forEach((value, i) => {
    const [number, unit] = list.children[i].children;
    const n = Math.floor(value);
    number.textContent = String(n).padStart(2, '0');
    unit.textContent = unit.dataset.forms.split('|')[['one', 'few', 'many'].indexOf(plural.select(n))];
  });
})(document.currentScript.previousElementSibling);
