function identificar() {
    // 1. Pegar os elementos do HTML
    var txtVel = document.getElementById('velocidade');
    var res = document.getElementById('resultado');
    var vel = Number(txtVel.value);

    // 2. Validação simples
    if (txtVel.value.length == 0) {
        window.alert('Por favor, digite a velocidade!');
        return;
    }

    // 3. Mostrar a caixa de resultado
    res.style.display = 'block';

    // 4. Lógica da Multa
    var limite = 60; 
    
    res.innerHTML = `<p>Sua velocidade atual é de <strong>${vel}Km/h</strong></p>`;

    if (vel > limite) {
        res.innerHTML += `<p>Você ultrapassou o limite de ${limite}Km/h.</p>`;
        res.innerHTML += `<p><strong>MULTADO!</strong> Reduza a velocidade.</p>`;
        
        // Muda o estilo visual para ALERTA (Vermelho)
        res.style.backgroundColor = '#ffcccc'; 
        res.style.color = '#b30000';
    } else {
        res.innerHTML += `<p>Você está dentro do limite de ${limite}Km/h.</p>`;
        res.innerHTML += `<p>Dirija sempre com cinto de segurança!</p>`;

        // Muda o estilo visual para SEGURO (Verde)
        res.style.backgroundColor = 'lightgreen';
        res.style.color = 'darkgreen';
    }
}