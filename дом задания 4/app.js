// 1. Адегенде элементтерди ӨЗ-ӨЗҮНЧӨ табабыз
const text = document.getElementById('myText');
const input = document.getElementById('myInput');
const btn = document.getElementById('myBtn');

// 2. Баскычты басканда (click)
btn.addEventListener('click', function() {
    
    // 3. Инпуттун ичиндеги санды алабыз
    let newSize = input.value;
    
    // 4. Тексттин өлчөмүн (fontSize) өзгөртөбүз
    // "px" сөзүн тырмакчага алып, сан менен бириктиребиз
    text.style.fontSize = newSize + "px"; 

    // Инпутту тазалап коюу (милдеттүү эмес)
    input.value = "";
});