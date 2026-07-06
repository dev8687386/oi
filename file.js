function botao(){
var altura = document.getElementById("altura").value;
altura = Number(altura);

var peso = document.getElementById("peso").value;
peso = Number(peso);

var texto = document.getElementById("texto");


    var total = peso / (altura * altura);
     
texto.innerHTML = total;

}   
