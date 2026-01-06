function calcularMedia() {
    // 1. Pegar elementos
    let nome = document.getElementById('nome').value;
    let n1 = Number(document.getElementById('n1').value);
    let n2 = Number(document.getElementById('n2').value);
    let res = document.getElementById('resultado');

    // 2. Validações básicas
    if (nome === '' || document.getElementById('n1').value === '' || document.getElementById('n2').value === '') {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    if (n1 > 10 || n1 < 0 || n2 > 10 || n2 < 0) {
        alert('As notas devem ser entre 0 e 10!');
        return;
    }

    // 3. Cálculo
    let media = (n1 + n2) / 2;

    // 4. Mostrar a caixa e limpar classes antigas
    res.style.display = 'block';
    res.className = ''; // Limpa se estava vermelho/verde antes

    // 5. Lógica da Situação
    let mensagem = `<strong>Aluno:</strong> ${nome}<br><strong>Média Final:</strong> ${media.toFixed(1)}<br><br>`;

    if (media >= 6) {
        res.innerHTML = mensagem + "✅ PARABÉNS! Você foi <strong>APROVADO</strong>!";
        res.classList.add('aprovado');
    } else if (media >= 4) {
        res.innerHTML = mensagem + "⚠️ ATENÇÃO! Você está de <strong>RECUPERAÇÃO</strong>.";
        res.classList.add('recuperacao');
    } else {
        res.innerHTML = mensagem + "❌ ESTUDE MAIS! Você foi <strong>REPROVADO</strong>.";
        res.classList.add('reprovado');
    }
}