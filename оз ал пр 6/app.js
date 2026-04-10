// Машинанын ылдамдыгын көзөмөлдөөчү функция
function jarysh(unaldy, finishCallback) {
  console.log(unaldy + " бара жатат...");
  
  // Жарыш бүткөндө (мисалы, 3 секунддан кийин) callback чакырылат
  setTimeout(function() {
    console.log(unaldy + " марага жетти!");
    finishCallback(); // Callback иштеди
  }, 3000);
}

// Марага жеткенде эмне болорун аныктаган функция
function syilyktOO() {
  let kubok = "Алтын Кубок"; // Бул жерде Scope локалдык
  console.log("Куттуктайбыз! Сиз " + kubok + " алдыңыз!");
}

// Ишке киргизүү
jarysh("McLaren", syilyktOO);