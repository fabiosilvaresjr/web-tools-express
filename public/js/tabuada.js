function contar() {
    // 1. Pegar elementos
    let inputNumero = document.getElementById('numero');
    let res = document.getElementById('resultado');
    
    // 2. Validação
    if (inputNumero.value.length == 0) {
        alert('Por favor, digite um número!');
        return;
    }

    let num = Number(inputNumero.value);

    // 3. Limpar resultado anterior
    res.innerHTML = ''; 
    res.style.display = 'block';

    // 4. Loop para criar a tabuada
    res.innerHTML += `<div style="font-weight:bold; margin-bottom:10px; border-bottom: 2px solid #ddd;">Tabuada do ${num}</div>`;

    for (let c = 1; c <= 10; c++) {
        // Criação de cada linha
        let linha = document.createElement('div');
        linha.className = 'linha-tabuada'; // estilo CSS
        linha.innerHTML = `${num} x ${c} = <strong>${num * c}</strong>`;
        
        // Adiciona a linha na caixa de resultado
        res.appendChild(linha);
    }
}