function somar() {
    var cx1 = window.document.getElementById("cx1");
    var cx2 = window.document.getElementById("cx2");
    var n1 = Number(cx1.value);
    var n2 = Number(cx2.value);
    
    var soma = n1 + n2;
    var res = window.document.getElementById("resultado");

    if (cx1.value.length == 0 || cx2.value.length == 0) {
        res.innerHTML = `Por favor, insira dois números válidos!`;
        res.style.backgroundColor = "lightcoral"; 
    } else {
        res.style.backgroundColor = "lightgreen";
        res.innerHTML = `A soma de ${n1} + ${n2} é igual a ${soma}`;
    }
}