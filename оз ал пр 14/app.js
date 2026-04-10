function changeText() {
    // 1. Элементти ID аркылуу таап алабыз
    let header = document.getElementById('title');
    
    // 2. Анын ичиндеги текстти өзгөртөбүз
    header.innerText = "JavaScript сонун тил!";
    
    // 3. Түсүн өзгөртөбүз
    header.style.color = "green";
}