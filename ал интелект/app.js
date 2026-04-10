const input = document.getElementById('userInput');
const btn = document.getElementById('sendBtn');
const messageBox = document.getElementById('messages');
const status = document.getElementById('status');

// Боттун мээси
const responses = {
   "салам": "Салам! Кандайсың?",
        "кандай": "Жакшы, рахмат. Өзүң кандайсың?",
        "бот": "Мен Орозбий AI чат ботмун. Сизге жардам берүүгө даярмын!",
        "жардам": "Сизге кандай жардам керек? Мага суроо берсеңиз болот.",
        "ооруп": "Сакайып кетиңиз! Ден соолук тилейм.",
        "атын ким": "Менин атым Орозбий AI.",
        "эмне жанылык": "Баары жайында, сиздечи?",
};

// Билдирүү кошуу функциясы
function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('msg', sender === 'user' ? 'user-msg' : 'bot-msg');
    div.textContent = text;
    messageBox.appendChild(div);
    messageBox.scrollTop = messageBox.scrollHeight; // Скроллду ылдый түшүрөт
}

// Боттун жооп берүү функциясы
function getBotResponse(userText) {
    const cleanText = userText.toLowerCase();
    status.textContent = "Бот жооп жазып жатат...";
    
    setTimeout(() => {
        let answer = "Кечиресиз, мен сизди түшүнбөдүм. Башкача сурап көрүңүзчү?";
        
        // Массивди текшерүү
        for (let key in responses) {
            if (cleanText.includes(key)) {
                answer = responses[key];
                break;
            }
        }
        
        addMessage(answer, 'bot');
        status.textContent = "";
    }, 2000); // 1 секунддук "ойлонуу" паузасы
}

btn.addEventListener('click', () => {
    const val = input.value.trim();
    if (val !== "") {
        addMessage(val, 'user');
        getBotResponse(val);
        input.value = "";
    }
});

// Enter баскычын басканда
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        btn.click(); // Жөнөтүү баскычын автоматтык түрдө басат
    }
});

// Жазып жаткан учурдагы окуя
input.addEventListener('input', () => {
    if (input.value.length > 0) {
        status.textContent = "Сиз жазып жатасыз...";
    } else {
        status.textContent = "";
    }
});