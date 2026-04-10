
const input = document.getElementById('mainInput');
const btn = document.getElementById('analyzeBtn');
const status = document.getElementById('status');
const logList = document.getElementById('logList');


input.addEventListener('input', (e) => {
    let val = e.target.value;
    
 
    if (val.length > 0) {
        status.textContent = `Сиз жазып жатасыз... (${val.length} символ)`;
        status.style.color = "blue";
    } else {
        status.textContent = "Мен сизди угуп жатам...";
        status.style.color = "gray";
    }
});


btn.addEventListener('click', () => {
    const text = input.value.trim().toLowerCase();
    
    if (text === "") {
        status.textContent = "Ката: Бош талааны талдай албайм! ❌";
        status.style.color = "red";
        return;
    }

   
    const li = document.createElement('li');

    let mood = "нейтралдуу 😐";
    if (text.includes("жакшы") || text.includes("сонун") || text.includes("бактылуу")|| text.includes("суйунуп")|| text.includes("нормалный ")|| text.includes("болот")|| text.includes("чарчап")|| text.includes("")) {
        mood = "позитивдүү 😊";
        li.style.borderLeft = "5px solid green";
    } else if (text.includes("жаман") || text.includes("кайгылуу") || text.includes("чарчадым")|| text.includes('нервим чарчады ')||text.includes('капа ')|| text.includes('')) {
        mood = "негативдүү 😔";
        li.style.borderLeft = "5px solid red";
    }

    li.innerHTML = `<strong>Анализ:</strong> "${text}" <br> 
                    <strong>Маанай:</strong> ${mood} <br>
                    <small>Убактысы: ${new Date().toLocaleTimeString()}</small>`;

   
    li.addEventListener('mouseover', () => {
        li.style.backgroundColor = "#f0f0f0";
        li.style.cursor = "help";
    });
    
    li.addEventListener('mouseout', () => {
        li.style.backgroundColor = "transparent";
    });

  
    logList.prepend(li);
    
   
    input.value = "";
    status.textContent = "Талдоо аяктады! Дагы жазыңыз.";
});