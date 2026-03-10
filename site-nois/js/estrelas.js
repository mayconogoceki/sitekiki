const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let stars = [];

function resize() { 
    canvas.width = window.innerWidth; 
    canvas.height = window.innerHeight; 
}
window.addEventListener('resize', resize);
resize();

class Star {
    constructor() { this.reset(); }
    
    reset() { 
        this.x = Math.random() * canvas.width; 
        this.y = Math.random() * canvas.height; 
        this.size = Math.random() * 2.5 + 0.5; // Tamanho variado mas suave
        
        // Define uma velocidade pequena e aleatória para os dois eixos (X e Y)
        this.speedX = (Math.random() - 0.5) * 0.5; 
        this.speedY = (Math.random() - 0.5) * 0.5; 
        
        this.opacity = Math.random(); 
        this.blinkSpeed = Math.random() * 0.02; // Velocidade do brilho
    }

    update() { 
        // Movimento flutuante
        this.x += this.speedX;
        this.y += this.speedY;

        // Se sair da tela, reaparece do outro lado (efeito infinito)
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;

        // Efeito opcional de pulsar (brilho suave)
        this.opacity += this.blinkSpeed;
        if (this.opacity > 1 || this.opacity < 0.2) {
            this.blinkSpeed = -this.blinkSpeed;
        }
    }

    draw() { 
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`; 
        ctx.beginPath(); 
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); 
        ctx.fill(); 
    }
}

// Criando 400 estrelas para um céu bem bonito
for (let i = 0; i < 400; i++) stars.push(new Star());

function animate() { 
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    
    stars.forEach(s => { 
        s.update(); 
        s.draw(); 
    }); 
    requestAnimationFrame(animate); 
}
animate();