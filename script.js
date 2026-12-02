function atualizarRelogio() {
    const agora = new Date();

    const data = agora.toLocaleDateString('pt-BR');

    const hora = agora.toLocaleTimeString('pt-BR');

    document.getElementById("data").textContent = data;
    document.getElementById("hora").textContent = hora;
}

atualizarRelogio();

setInterval(atualizarRelogio, 1000);