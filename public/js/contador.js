function contar() {
    let inicio = document.getElementById('inicio');
    let fim = document.getElementById('fim');
    let passo = document.getElementById('passo');
    let res = document.getElementById('res');

    if (inicio.value.length == 0 || fim.value.length == 0 || passo.value.length == 0) {
        res.style.display = 'block';
        res.innerHTML = 'Impossível contar! Faltam dados.';
        return;
    }

    res.innerHTML = 'Contando: <br>';
    let i = Number(inicio.value);
    let f = Number(fim.value);
    let p = Number(passo.value);

    if (p <= 0) {
        window.alert('Passo inválido! Considerando PASSO 1');
        p = 1;
    }

    res.style.display = 'block'; 

    if (i < f) {
        // Contagem Crescente
        for (let c = i; c <= f; c += p) {
            res.innerHTML += ` ${c} \u{1F449}`;
        }
    } else {
        // Contagem Regressiva
        for (let c = i; c >= f; c -= p) {
            res.innerHTML += ` ${c} \u{1F449}`;
        }
    }
    res.innerHTML += ` \u{1F3C1}`; // Bandeirinha
}

function outracontagem() {
    document.getElementById('inicio').value = '';
    document.getElementById('fim').value = '';
    document.getElementById('passo').value = '';
    
    // Esconde a caixa de resultado
    document.getElementById('res').style.display = 'none';
    document.getElementById('res').innerHTML = 'Preparando contagem...';
}