function verificar() {
    let data = new Date();
    let anoAtual = data.getFullYear();
    let fano = document.getElementById('txtano');
    let res = document.getElementById('res');
    
    // Validação
    if (fano.value.length == 0 || Number(fano.value) > anoAtual || Number(fano.value) < 1900) {
        window.alert('ERRO! Verifique os dados e tente novamente.');
        return;
    }

    let fsex = document.getElementsByName('radsex');
    let idade = anoAtual - Number(fano.value);
    let genero = '';
    
    // Cria a tag img dinamicamente
    let img = document.createElement('img');
    img.setAttribute('id', 'foto');

    // Lógica de Gênero e Idade
    if (fsex[0].checked) {
        genero = 'Homem';
        if (idade >= 0 && idade < 10) {
            // Criança
            img.setAttribute('src', '/img/foto-bebe-m.jpg');
        } else if (idade < 21) {
            // Jovem
            img.setAttribute('src', '/img/foto-jovem-m.jpg');
        } else if (idade < 50) {
            // Adulto
            img.setAttribute('src', '/img/foto-adulto-m.jpg');
        } else {
            // Idoso
            img.setAttribute('src', '/img/foto-idoso-m.jpg');
        }
    } else if (fsex[1].checked) {
        genero = 'Mulher';
        if (idade >= 0 && idade < 10) {
            // Criança
            img.setAttribute('src', '/img/foto-bebe-f.jpg');
        } else if (idade < 21) {
            // Jovem
            img.setAttribute('src', '/img/foto-jovem-f.jpg');
        } else if (idade < 50) {
            // Adulto
            img.setAttribute('src', '/img/foto-adulto-f.jpg');
        } else {
            // Idoso
            img.setAttribute('src', '/img/foto-idoso-f.jpg');
        }
    }

    res.style.textAlign = 'center';
    res.innerHTML = `Detectamos <strong>${genero}</strong> com <strong>${idade}</strong> anos.`;
    res.appendChild(img); // Adiciona a foto na tela
}

function limpartudo() {
    document.getElementById('txtano').value = '';
    document.getElementById('res').innerHTML = 'Preencha os dados acima para ver o resultado.';
    document.getElementById('masc').checked = true;
}