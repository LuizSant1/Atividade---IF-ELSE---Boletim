function calcular () {

var nota1 = parseFloat(document.getElementById('num1').value);
var nota2 = parseFloat(document.getElementById('num2').value);
var nota3 = parseFloat(document.getElementById('num3').value);
var nota4 = parseFloat(document.getElementById('num4').value);
var media = (nota1 + nota2 + nota3 + nota4) / 4;


if(media >=7) {
    document.getElementById('resultado').innerHTML ="Aprovado, a média é: " + media
    } else if (media <=5){
        document.getElementById('resultado').innerHTML ="Reprovado, a média é: " + media
    } else{
        alert("Recuperação, a média é: " + media)
    }

}
