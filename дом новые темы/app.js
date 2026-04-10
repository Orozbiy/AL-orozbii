// 1. Адегенде баарын таап алабыз
const box = document.getElementById('box');
const redBtn = document.getElementById('redBtn');
const yellowBtn = document.getElementById('yellowBtn');
const greenbtn =document.getElementById('greenbtn');

// 2. Кызыл баскычты басканда
redBtn.addEventListener('click', function () {
    box.style.backgroundColor = 'red'; // Болгону ушул!
});

// 3. Сары баскычты басканда
yellowBtn.addEventListener('click', function () {
    box.style.backgroundColor = 'yellow';
});


greenbtn.addEventListener('click',function() {
	 box.style.backgroundColor ='green'
});