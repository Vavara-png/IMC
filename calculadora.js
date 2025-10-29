
function calcularImc() {
    // Entrada de dados
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    // Processamento
    let imc = peso / (altura * altura);
    let valorFinal = imc

    // Saída de dados
    if (imc < 18.5) {
        document.getElementById("resultado").textContent = " (Abaixo do peso)" + valorFinal.toFixed(2);
    } else if (imc >= 18.5 && imc < 25) {
        document.getElementById("resultado").textContent = " (Peso normal)" + valorFinal.toFixed(2);
     } else if (imc >= 25 && imc < 30) { 
        document.getElementById("resultado").textContent = " (Sobrepeso)" + valorFinal.toFixed(2);
    }  else { 
        document.getElementById("resultado").textContent = "Obesidade" + valorFinal.toFixed(2)
    }

       
}
 