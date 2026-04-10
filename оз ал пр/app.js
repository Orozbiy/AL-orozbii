let age = 18;
if (age >=18) {
	console.log('Сен чонсун');

	
}

let agge =16;
if (agge >= 18 ) {
	console.log("Сен жашсын ");

}
let score = 85;

if (score >= 90) {
    console.log("5");
} else if (score >= 70) {
    console.log("4");
} else if (score >= 50) {
    console.log("3");
} else {
    console.log("2");
}
let day1 = 3;

switch (day1) {
    case 1:
        console.log("Дүйшөмбү");
        break;
    case 2:
        console.log("Шейшемби");
        break;
    case 3:
        console.log("Шаршемби");
        break;
    default:
        console.log("Белгисиз күн");
}



// 5️⃣ Логикалык операторлор
// ✅ 1. AND ( && ) – ЖАНА
// Эки шарт тең чын болушу керек.
// JavaScript
// Копировать код
let ages = 20;
let hasPassport = true;

if (ages >= 18 && hasPassport) {
    console.log("Чет өлкөгө чыга аласың");
}
// ✅ 2. OR ( || ) – ЖЕ
// Бирөө гана чын болсо жетиштүү.
// JavaScript
// Копировать код
let isStudent = true;
let isPensioner = false;

if (isStudent || isPensioner) {
    console.log("Жеңилдик бар");
}
// ✅ 3. NOT ( ! ) – Тескерисинче
// JavaScript
// Копировать код
let isLoggedIn = false;

if (!isLoggedIn) {
    console.log("Кирүү керек");
}
// !false = true






// let username = "admin";
// let password = "1234";

// if (username === "admin" && password === "1234") {
//     console.log("Кирдиң");
    
// } else {
//     console.log("Ката логин же пароль");
// }






let name6 = "Орозбий";
let ager = 20;
let isStudente = true;

let name0 = "Орозбий";
console.log(typeof name0);   // string

let aget = 20;
console.log(typeof age);    // number

let isStudentt = true;
console.log(typeof isStudentt); // boolean

let xt;
console.log(typeof xt); // undefined

let yt = null;
console.log(typeof yt); // object ❗ (бул JS өзгөчөлүгү)
let emptyValue = null;
let notDefined;

console.log(name6);
console.log(age);
console.log(isStudent);
console.log(emptyValue);
console.log(notDefined);


let user = {
  name: "Орозбий",
  age: 20
};

let numbers = [10, 20, 30];

function hello() {
  console.log("Салам!");
}

let name = "Орозбий";
console.log(typeof name);   // string

let agew = 20;
console.log(typeof agew);    // number

let isStudentw = true;
console.log(typeof isStudentw); // boolean

let x;
console.log(typeof x); // undefined

let y = null;
console.log(typeof y); // object ❗ (бул JS өзгөчөлүгү)







