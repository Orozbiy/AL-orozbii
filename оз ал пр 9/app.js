



let mashina = [
  { marka: 'Audi', model: 'Rs6', speed: 395, turbo: true },
  { marka: 'BMW', model: 'F90', speed: 420, turbo: true },
  { marka: 'Mercedes', model: 'Cls63', speed: 285, turbo: false }
];

let two = mashina[1]; // Бул жерде биз BMW'ну тандадык

let scorst = (two.speed >= 200);

console.log('Анын ылдамдыгы 200дөн жогорубу: ' + scorst);

// ТУУРАСЫ: 'two.marka' деп жазабыз
console.log(two.marka + ' ' + two.model + ' Жарышка даяр');
