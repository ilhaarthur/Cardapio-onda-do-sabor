// Lista dos dias
const dias = ["segunda", "terca", "quarta", "quinta", "sexta"];

// Esconde todos os dias
function esconderTodos() {
    dias.forEach(dia => {
        const elemento = document.getElementById(dia);
        if (elemento) elemento.style.display = "none";
    });
}

// Mostra apenas o dia escolhido
function mostrarDia(dia) {
    esconderTodos();

    const elemento = document.getElementById(dia);

    if (elemento) {
        elemento.style.display = "flex";
        elemento.style.animation = "fade 0.4s ease";
    }
}

// Detecta o dia da semana
function abrirDiaAtual() {

    const hoje = new Date().getDay();

    let dia = "segunda";
    let texto = "Confira nosso cardápio!";

    switch (hoje) {
        case 1:
            dia = "segunda";
            texto = "Hoje é Segunda-feira 🌊";
            break;

        case 2:
            dia = "terca";
            texto = "Hoje é Terça-feira 🍕";
            break;

        case 3:
            dia = "quarta";
            texto = "Hoje é Quarta-feira 🍰";
            break;

        case 4:
            dia = "quinta";
            texto = "Hoje é Quinta-feira 🥟";
            break;

        case 5:
            dia = "sexta";
            texto = "Hoje é Sexta-feira 🎉";
            break;

        default:
            dia = "segunda";
            texto = "Bem-vindo à Onda do Sabor!";
    }

    mostrarDia(dia);

    const mensagem = document.getElementById("mensagem-dia");

    if (mensagem)
        mensagem.innerHTML = texto;
}

// Executa ao abrir
window.onload = abrirDiaAtual;
