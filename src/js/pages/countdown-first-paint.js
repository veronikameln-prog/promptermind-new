/* Перші цифри таймера інтенсиву. Звичайний скрипт (не модуль) одразу після списку цифр:
   виконується під час розбору HTML, тож таймер не чекає на модулі. Далі щосекунди оновлює countdown.js */
(function (list) {
  const left = Math.floor((new Date(list.closest('[data-countdown]').dataset.countdown) - Date.now()) / 1000);
  if (left < 0) {
    list.style.display = 'none';
    return;
  }
  [left / 86400, (left / 3600) % 24, (left / 60) % 60, left % 60].forEach((value, i) => {
    list.children[i].firstElementChild.textContent = String(Math.floor(value)).padStart(2, '0');
  });
})(document.currentScript.previousElementSibling);
