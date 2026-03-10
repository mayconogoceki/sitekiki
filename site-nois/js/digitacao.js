document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.typewriter');

    const animarDigitacao = (el) => {
        const textoOriginal = el.innerHTML;
        el.innerHTML = '';
        el.style.visibility = 'visible';
        
        let index = 0;
        const velocidade = 50; // Aumente para ficar mais lento

        function digitar() {
            if (index < textoOriginal.length) {
                el.innerHTML += textoOriginal.charAt(index);
                index++;
                setTimeout(digitar, velocidade);
            }
        }
        digitar();
    };

    // Detecta quando o texto aparece na tela ao rolar
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animarDigitacao(entry.target);
                observer.unobserve(entry.target); // Digita só uma vez
            }
        });
    }, { threshold: 0.5 });

    elements.forEach(el => observer.observe(el));
});