const jsmessage = document.getElementById('message');
const jscard = document.getElementById('card');
const jsshowBtn = document.getElementById('show-btn');
const jshideBtn = document.getElementById('hide-btn');

// 1. Көрсөтүү баскычы (Туура жазгансың!)
jsshowBtn.addEventListener('click', function () {
  jsmessage.textContent = 'Куттуктайм, сен JS окуяларын үйрөндүң!';
  jsmessage.style.color = 'green';
});

// 2. Жашыруу баскычы (Текстти өзгөртүүнү коштук)
jshideBtn.addEventListener('click', function () {
  jscard.style.backgroundColor = 'red';
  jsmessage.textContent = 'Билдирүү жашырылды'; // Бул жерди коштук
});

// 3. Бонус: Чычканды алып келгенде (mouseover)
jscard.addEventListener('mouseover', function () {
  jscard.style.borderWidth = '15px'; // Четин калыңдатуу
});

// Кошумча: Чычканды кайра алып кеткенде (mouseout) - четин кайра ичке кылат
jscard.addEventListener('mouseout', function () {
  jscard.style.borderWidth = '1px';
});