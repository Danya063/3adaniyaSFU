'use strict';
const guess = document.querySelector('#guess');
const answers = document.querySelector('#answers');
const log = document.querySelector('#history');
let low, high, current, attempts;

function nextGuess() {
  current = low + Math.floor(Math.random() * (high - low + 1));
  guess.textContent = current + '?';
  log.textContent = 'Прошлые догадки: ' + (attempts.join(', ') || 'нет');
}
function start() {
  low = 1;
  high = 100;
  attempts = [];
  answers.hidden = false;
  nextGuess();
}
answers.onclick = event => {
  const direction = Number(event.target.dataset.answer);
  if (Number.isNaN(direction)) return;
  if (direction === 0) {
    guess.textContent = 'Угадал! ' + current;
    answers.hidden = true;
    log.textContent += '\nВсе попытки: ' + [...attempts, current].join(', ');
    return;
  }
  attempts.push(current);
  if (direction < 0) high = current - 1;
  else low = current + 1;
  if (low > high) {
    answers.hidden = true;
    guess.textContent = 'Нет подходящего числа';
    log.textContent = 'Ответы противоречат друг другу. Попытки: ' + attempts.join(', ');
  } else nextGuess();
};
document.querySelector('#restart').onclick = start;
start();

// Часть А. Граничное значение в произведение не входит.
function productBefore(values) {
  let product = 1;
  for (let i = 0; i < values.length; i++) {
    if (Math.cos(values[i]) < 0) {
      if (!i) return 'До первого подходящего элемента нет чисел.';
      return Number.isFinite(product) ? String(product) : 'Переполнение при умножении.';
    }
    product *= values[i];
  }
  return 'Нет элемента с отрицательным косинусом.';
}
function descending(value) {
  const digits = Array.from(String(Math.abs(Math.trunc(value))), Number);
  const step = digits[1] - digits[0];
  return step < 0 && digits.every((d, i) => !i || d - digits[i - 1] === step);
}
document.querySelector('#numbers').onsubmit = function (event) {
  event.preventDefault();
  const out = this.querySelector('output');
  const parts = this.elements.values.value.trim().split(/[\s;]+/);
  const values = parts.map(s => Number(s.replace(',', '.')));
  if (parts.some((s,i) => !/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(s) ||
      !Number.isSafeInteger(Math.trunc(values[i])))) {
    out.textContent = 'Проверьте числа и разделители. Пример: 1,2 -3 40.';
    return;
  }
  const rest = values.filter(n => !descending(n));
  out.textContent = 'А. ' + productBefore(values) + '\nБ. ' + (rest.join('; ') || 'Массив пуст.');
};
function wordSet(s) {
  return new Set(s.toLowerCase().match(/\p{L}+(?:[-’']\p{L}+)*/gu) || []);
}
document.querySelector('#words').onsubmit = function (event) {
  event.preventDefault();
  const a = wordSet(this.elements.first.value);
  const b = wordSet(this.elements.second.value);
  const common = [...a].filter(word => b.has(word));
  this.querySelector('output').textContent = a.size && b.size
    ? 'Общих слов: ' + common.length + (common.length ? '\n' + common.join(', ') : '')
    : 'В каждом предложении должно быть хотя бы одно слово.';
};
document.querySelectorAll('form').forEach(form => {
  form.oninput = () => { form.querySelector('output').textContent = ''; };
});
