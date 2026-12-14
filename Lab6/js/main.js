'use strict';
const form = document.querySelector('form');
const result = document.querySelector('output');
const fields = [...form.querySelectorAll('input,select,textarea')];
const labels = ['Сумма, ₽','Срок, мес.','Цель','Заёмщик','Дата рождения',
  'Доход, ₽','Телефон','Почта','Комментарий','Согласие'];

function validate(field) {
  const s = field.value.trim();
  if (field.validity.badInput) return 'Проверьте формат значения.';
  if (field.type === 'checkbox') return field.checked ? '' : 'Подтвердите согласие.';
  if (!s && field.required) return 'Заполните поле.';
  switch (field.name) {
    case 'full':
      if (!/^\p{L}+(?:[-'’]\p{L}+)*(?:\s+\p{L}+(?:[-'’]\p{L}+)*)+$/u.test(s))
        return 'Укажите фамилию и имя буквами.';
      break;
    case 'birth': {
      const today = new Date();
      const born = new Date(s + 'T00:00:00');
      const adult = new Date(born.getFullYear()+18, born.getMonth(), born.getDate());
      if (isNaN(+born) || born.getFullYear() < 1900 || adult > today)
        return 'Проверьте дату. Заёмщику должно быть не менее 18 лет.';
      break;
    }
    case 'purpose':
      if (!/\p{L}/u.test(s)) return 'Опишите цель словами.';
      break;
    case 'phone':
      if (!/^(?:\+7|8)[ -]?(?:\(\d{3}\)|\d{3})[ -]?\d{3}[ -]?\d{2}[ -]?\d{2}$/.test(s))
        return 'Пример номера: +7 (999) 123-45-67.';
      break;
    case 'email':
      if (!field.validity.valid || !/^[^\s@.]+(?:\.[^\s@.]+)*@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}$/i.test(s))
        return 'Пример адреса: name@example.org.';
      break;
    case 'income':
    case 'amount':
      if (!/^\d+$/.test(s) || !field.validity.valid)
        return 'Введите целое число от ' + field.min + ' до ' + field.max + '.';
      break;
  }
  return '';
}
function mark(field, message) {
  field.setAttribute('aria-invalid', String(Boolean(message)));
  document.getElementById(field.name + '-error').textContent = message;
}
fields.forEach(field => {
  const hint = document.createElement('span');
  hint.className = 'error';
  hint.id = field.name + '-error';
  field.setAttribute('aria-describedby', hint.id);
  (field.type === 'checkbox' ? field.parentElement : field).after(hint);
  field.oninput = () => {
    result.textContent = '';
    if (field.getAttribute('aria-invalid') === 'true') mark(field,validate(field));
  };
});
form.onreset = () => {
  result.textContent = '';
  fields.forEach(f => mark(f,''));
};
form.onsubmit = event => {
  event.preventDefault();
  result.textContent = '';
  fields.forEach(field => mark(field, validate(field)));
  const invalid = form.querySelector('[aria-invalid=true]');
  if (invalid) return invalid.focus();
  const data = fields.map((f,i) => labels[i] + ': ' +
    (f.type === 'checkbox' ? 'Да' : f.value.trim() || '—'));
  form.reset();
  result.textContent = 'Заявка заполнена верно\n' + data.join('\n');
  result.scrollIntoView({block:'nearest'});
};
