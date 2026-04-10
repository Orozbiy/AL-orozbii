let count = 0; // Бул биздин баштапкы саныбыз

const btnplus = document.getElementById('btnplus');
const btnminus =document.getElementById('btnminus');

const counterElement = document.getElementById('counter'); // HTML-де id="counter" болушу шарт!
// Баскычты басканда:

btnplus.addEventListener('click',function(){
	count = count + 1; // Санды бирге көбөйтөбүз
counterElement.textContent = count; // Жаңы санды экранга чыгарабыз
});

btnminus.addEventListener('click', function () {
	count = count - 1; // Санды бирге көбөйтөбүз
counterElement.textContent = count; 
	
});
