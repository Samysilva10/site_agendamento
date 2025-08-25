document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formAgendamento");
    const qrContainer = document.getElementById("qrcode");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        let telefone = document.getElementById("telefone").value.trim();
        const dataInput = document.getElementById("dataHora").value;
        const endereco = document.getElementById("endereco").value.trim();

        if (!nome || !telefone || !dataInput || !endereco) {
            alert("Preencha todos os campos!");
            return;
        }

        // --- Garantir DDD correto para WhatsApp (Brasil) ---
        telefone = telefone.replace(/\D/g, ""); // remove caracteres que não são números
        if (!telefone.startsWith("55")) {
            telefone = "55" + telefone;
        }

        // --- Formatar data ---
        const data = new Date(dataInput);
        const dia = String(data.getDate()).padStart(2, "0");
        const mes = String(data.getMonth() + 1).padStart(2, "0");
        const ano = data.getFullYear();
        const horas = String(data.getHours()).padStart(2, "0");
        const minutos = String(data.getMinutes()).padStart(2, "0");
        const dataFormatada = `${dia}/${mes}/${ano} ${horas}:${minutos}`;

        // --- Mensagem WhatsApp ---
        const mensagem = `Olá!\n\nSr(a). ${nome}, conforme conversamos, segue convite da *AÇÃO DE VENDAS DO GRUPO VIAMAR* e o endereço de nossa loja.\n\nVenha aproveitar estas vantagens pois será *somente ${dataFormatada} !!*\n\nObrigada e tenha um ótimo dia!\n\n📍 Endereço: ${endereco}\n🕒 Horário: Seg a Sex - 8h às 19 | Sáb - 9h às 19h`;

        const urlWhatsapp = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
        window.open(urlWhatsapp, "_blank");

        // --- Gerar QR Code para confirmar.html ---
        qrContainer.innerHTML = ""; // limpa QR anterior
        new QRCode(qrContainer, {
            text: "http://26.224.102.73:5500/confirmar.html", // Ip do notebook + porta do live server
            width: 200,
            height: 200,
        });
    });
});
