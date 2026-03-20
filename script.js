function getValues() {
    let valor1 = document.getElementById("numero1").value;
    let valor2 = document.getElementById("numero2").value;

    if (valor1 === "" || valor2 === ""){
        alert("Por favor, preencha os campos vazios.")
        return null;
    }

    let n1 = parseFloat(valor1);
    let n2 = parseFloat(valor2);

    if (isNaN(n1) || isNaN(n2)) {
        alert("Por favor, insira somente números.")
        return null;
    }

    return {n1,n2}
}

function showResult(resultado) {
    let resultElement = document.getElementById("resultado")
    if(Number.isInteger(resultado)) {
    resultElement.textContent = resultado;
} else {
        resultElement.textContent = resultado.toFixed(2);
}
}

function soma() {
    let valores = getValues();

    if (valores === null) {
        return
    }

    let result = valores.n1 + valores.n2;

    showResult(result)

}
function subtracao() {
    let valores = getValues();

    if (valores === null) {
        return
    }

    let result = valores.n1 - valores.n2;

    showResult(result)

}
function multiplicacao() {
    let valores = getValues();

    if (valores === null) {
        return
    }

    let result = valores.n1 * valores.n2;

    showResult(result)

}
function divisao() {
    let valores = getValues();

    if (valores === null) {
        return
    }

    let result = valores.n1 / valores.n2;
    if (valores.n2 === 0) {
        alert("Não é possível dividir por 0")
        result = 0
    }

    showResult(result)

}

function limpar() {
    document.getElementById("numero1").value = "";
    document.getElementById("numero2").value = "";
    document.getElementById("resultado").textContent = "";
    document.getElementById("numero1").focus();
}

document.addEventListener("DOMContentLoaded", function() {
    let inputs = document.querySelectorAll("input");

    inputs.forEach(input => {
        input.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                soma();
            }
        });
    });
});