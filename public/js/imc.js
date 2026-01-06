function calcularIMC() {
    // 1. Pegar elementos
    var txtPeso = document.getElementById("cx1");
    var txtAltura = document.getElementById("cx2");
    var res = document.getElementById("resultado");

    var peso = Number(txtPeso.value);
    var altura = Number(txtAltura.value);

    // 2. Validação
    if (txtPeso.value.length == 0 || txtAltura.value.length == 0 || peso <= 0 || altura <= 0) {
        alert("Por favor, digite peso e altura válidos!");
        return;
    }

    // 3. O Cálculo (Peso dividido por altura ao quadrado)
    var imc = peso / (altura * altura);
    var imcFormatado = imc.toFixed(2); // 2 casas decimais

    // 4. Mostrar a caixa e limpar cores antigas
    res.style.display = 'block';
    res.className = ''; // Reseta as classes

    // 5. Lógica de Classificação
    var classificacao = '';

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
        res.classList.add('alerta'); // Amarelo
    } else if (imc < 24.9) {
        classificacao = 'Peso ideal (Parabéns!)';
        res.classList.add('ideal'); // Verde
    } else if (imc < 29.9) {
        classificacao = 'Sobrepeso';
        res.classList.add('alerta'); // Amarelo
    } else if (imc < 34.9) {
        classificacao = 'Obesidade Grau I';
        res.classList.add('perigo'); // Vermelho
    } else if (imc < 39.9) {
        classificacao = 'Obesidade Grau II';
        res.classList.add('perigo'); // Vermelho
    } else {
        classificacao = 'Obesidade Mórbida';
        res.classList.add('perigo'); // Vermelho
    }

    res.innerHTML = `Seu IMC é <strong>${imcFormatado}</strong><br>Classificação: <strong>${classificacao}</strong>`;
}