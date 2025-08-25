document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("btnConfirmar");
    const mensagem = document.getElementById("mensagemConfirmacao");

    btn.addEventListener("click", function () {
        // Aqui você pode integrar com banco de dados ou API depois
        mensagem.textContent = "Presença confirmada com sucesso! ✅";
        btn.disabled = true; // evita confirmar várias vezes
    });
});
