let sala = [
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0]
];

function reservar(linha, coluna, cadeira) {
    if (sala[linha][coluna] == 0) {
        sala[linha][coluna] == 1;
        cadeira.style.backgroundColor = "red";
        document.getElementById("mensagem").textContent = "Cadeira reservada com sucesso!";
    } else {
        document.getElementById("mensagem").textContent = "Esta cadeira já está reservada.";
    }
}