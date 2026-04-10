const btn = document.querySelector('button');
const input = document.getElementById('nameInput');
const message = document.getElementById('greeting');

// 1. БУЛ ЖЕРДЕ: Баскычка "кулак" салабыз
btn.addEventListener('click', function() {
    
    // 2. БУЛ ЖЕРДЕ: Баскыч БАСЫЛГАНДА ГАНА текстти алып, жазабыз
    let username = input.value; 
    message.textContent = "Салам, " + username + "!";
    
});