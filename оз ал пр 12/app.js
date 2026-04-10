let shop = ["нан", "сүт", "май", "жумуртка"];
let izdoo =(prompt("Эмне сатып аласыз?"));

if (shop.includes(izdoo.toLowerCase())){
	alert("Бул товар бизде бар, баасы 50 сом.")
} else if (izdoo===''){
	alert("Сураныч, товардын атын жазыңыз!")
}else {
	alert('Бул товар бизде жок кечиресиз!')
}