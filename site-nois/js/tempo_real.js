/**
 * js/tempo_real.js
 * Sistema de clima dinâmico baseado no horário local
 */

function atualizarClimaReal() {
    // 1. Obtém a hora atual do sistema (0 a 23)
    const agora = new Date();
    const hora = agora.getHours();
    const body = document.body;

    // 2. Remove classes de horários anteriores para não haver conflito
    body.classList.remove('manha', 'tarde', 'noite', 'madrugada');

    // 3. Define as cores e classes baseadas na hora
    if (hora >= 5 && hora < 12) {
        // --- MANHÃ (05:00 às 11:59) ---
        // Cores suaves: Rosa pastel para Laranja claro
        body.style.background = "radial-gradient(circle at top, #ffafbd, #ffc3a0)";
        body.classList.add('manha');
    } 
    else if (hora >= 12 && hora < 18) {
        // --- TARDE (12:00 às 17:59) ---
        // Cores quentes: Laranja pôr do sol
        body.style.background = "radial-gradient(circle at top, #ff7e5f, #feb47b)";
        body.classList.add('tarde');
    } 
    else if (hora >= 18 && hora < 22) {
        // --- NOITE (18:00 às 21:59) ---
        // Azul escuro profundo
        body.style.background = "radial-gradient(circle at top, #2c3e50, #000000)";
        body.classList.add('noite');
    } 
    else {
        // --- MADRUGADA (22:00 às 04:59) ---
        // O roxo e preto original para destacar as estrelas
        body.style.background = "radial-gradient(circle at top, #1b102e, #050108)";
        body.classList.add('madrugada');
    }

    // 4. Log opcional no console para você conferir se está mudando
    console.log("Horário atual: " + hora + "h - Clima atualizado.");
}

// Executa a função assim que o site abrir
atualizarClimaReal();

// Verifica a hora a cada 1 minuto (60000ms) para mudar o clima sem precisar dar F5
setInterval(atualizarClimaReal, 60000);