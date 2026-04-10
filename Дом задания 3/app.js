
const myText = document.getElementById('text');
const myInput = document.getElementById('colorInput');
const myBtn = document.getElementById('changeBtn');


myBtn.addEventListener('click', function() {

    let newColor = myInput.value;
    

    myText.style.color = newColor;

   
    myInput.value = "";
});