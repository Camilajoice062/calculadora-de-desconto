
function calcularIMC() {

    //entrada de dados

    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    //processamento
    let imc = peso / (altura * altura);

    document.getElementById("resultado").textContent = 'IMC:' + imc;
    //saida
    if (imc < 18.5) {
        document.getElementById("resultado").textContent += ' - Abaixo do peso';
    } else if (imc >= 18.5 && imc < 24.9) {
        document.getElementById("resultado").textContent += ' - Peso normal';
    } else if (imc >= 25 && imc < 29.9) {
        document.getElementById("resultado").textContent += ' - Sobrepeso';
    } else {
        document.getElementById("resultado").textContent += ' - Obesidade';
    }
}
