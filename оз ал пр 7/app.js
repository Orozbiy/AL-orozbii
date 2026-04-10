
function tekherUpai (upai,syilukBer) {
	  if (upai>=50){
   console.log('	Куттуктайбыз сиз жендиниз')
	 syilukBer();
		} else if  (upai<50){
			console.log('Тилеке каршы упай жетпей калды ');
		}
		else  
		 {
			console.log('туура эмес киизуу!');
			
		}
}

function mashinaBer() {
	console.log('Сизге мкларен берилди !');
	
}
function homBer() {
	console.log('Сизге уй берилди !');
	
}

tekherUpai(45,mashinaBer)
tekherUpai(58,homBer)





// // aralyk - км, ubakyt - саат
// function yldamdykEsepte(aralyk, ubakyt) {
//   // Бул жерде ылдамдыкты эсептейбиз (аралыкты убакытка бөлүңүз)
//   let natija = aralyk / ubakyt ; 
  
//   console.log("Сиздин ылдамдыгыңыз: " + natija + " км/саат");
// }

// // Эми функцияны чакырып көр: 
// // Мисалы: 300 км жолду 3 саатта басып өтсөңүз
// yldamdykEsepte(300000, 30000);


// // 1. Функцияны жарыяла (аныкта)
// function salamBer(orozbii) { // Бул жерге параметрди жаз
//   console.log("Салам, " + orozbii + ", кандайсың?"); // Бул жерге параметрди кош
// }

// // 2. Функцияны өз атың менен чакыр
// salamBer("orozbii"); // Бул жерге өз атыңды жаз