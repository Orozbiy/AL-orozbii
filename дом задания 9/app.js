const button = document.getElementById('btn');
const text = document.getElementById('text');

button.addEventListener('click', () => {
    text.style.color = 'red';
    text.textContent = 'Ваалейкум Ассалям!';
		button.style.backgroundColor='red';
		button.style.borderRadius='25px';
		button.style.width='200px'
		button.style.height='50px'
		button.textContent ='Озгорулгон  кнопка ';
		button.style.fontWeight = '900'
});

