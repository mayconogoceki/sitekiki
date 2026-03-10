const auroraCanvas = document.getElementById('auroraCanvas');
const auroraCtx = auroraCanvas.getContext('2d');

let simplex; // Para gerar o movimento orgânico
let time = 0;
const bands = []; // As faixas da aurora
const numBands = 5; // Quantas "ondulações" de luz
const auroraColors = [
    [100, 255, 100], // Verde vibrante
    [150, 200, 255], // Azul claro
    [255, 150, 255], // Rosa/Roxo
    [100, 200, 255], // Outro tom de azul
    [255, 200, 100]  // Laranja suave
];

function initAurora() {
    auroraCanvas.width = window.innerWidth;
    auroraCanvas.height = window.innerHeight;

    // Inicializa o gerador de ruído Simplex (para ondas naturais)
    simplex = new SimplexNoise();

    // Define as faixas iniciais
    for (let i = 0; i < numBands; i++) {
        bands.push({
            color: auroraColors[i % auroraColors.length],
            yOffset: Math.random() * auroraCanvas.height / 2 + auroraCanvas.height / 4, // Posição vertical
            amplitude: Math.random() * 80 + 50, // Altura da onda
            frequency: Math.random() * 0.0005 + 0.0002 // Quão "esticada" é a onda
        });
    }
}

function drawAurora() {
    auroraCtx.clearRect(0, 0, auroraCanvas.width, auroraCanvas.height);

    time += 0.005; // Velocidade do movimento da aurora

    bands.forEach(band => {
        auroraCtx.beginPath();
        auroraCtx.moveTo(0, band.yOffset + simplex.noise2D(0, time * band.frequency) * band.amplitude);

        for (let x = 0; x <= auroraCanvas.width; x += 5) { // Desenha ponto por ponto
            const y = band.yOffset + simplex.noise2D(x * band.frequency, time * band.frequency) * band.amplitude;
            auroraCtx.lineTo(x, y);
        }

        auroraCtx.lineTo(auroraCanvas.width, auroraCanvas.height);
        auroraCtx.lineTo(0, auroraCanvas.height);
        auroraCtx.closePath();

        const gradient = auroraCtx.createLinearGradient(0, band.yOffset - band.amplitude, 0, band.yOffset + band.amplitude);
        gradient.addColorStop(0, `rgba(${band.color[0]}, ${band.color[1]}, ${band.color[2]}, 0)`); // Transparente em cima
        gradient.addColorStop(0.5, `rgba(${band.color[0]}, ${band.color[1]}, ${band.color[2]}, 0.2)`); // Mais visível no centro
        gradient.addColorStop(1, `rgba(${band.color[0]}, ${band.color[1]}, ${band.color[2]}, 0)`); // Transparente embaixo
        
        auroraCtx.fillStyle = gradient;
        auroraCtx.fill();
    });

    requestAnimationFrame(drawAurora);
}

// Para usar o SimplexNoise, precisamos de uma implementação.
// Adicione esta parte *no início* do seu arquivo aurora.js
// ou antes de onde você usa `new SimplexNoise()`.

/*
 * A SimplexNoise é uma biblioteca de ruído. Ela gera padrões
 * orgânicos e suaves, ideais para efeitos naturais como a aurora.
 * Copie e cole este bloco de código antes de "const auroraCanvas = ..."
 * no seu arquivo `js/aurora.js`.
 */
/*
Copyright (C) 2011-2016 PerlinWorm (https://github.com/PerlinWorm)
Released under the MIT license
*/
class SimplexNoise {
    constructor(random) {
        if (random) this.random = random;
        else this.random = Math.random;
        this.p = new Uint8Array(256);
        this.perm = new Uint8Array(512);
        this.perm2 = new Uint8Array(512);
        for (let i = 0; i < 256; i++) {
            this.p[i] = i;
        }
        for (let i = 0; i < 256; i++) {
            const r = ~~(this.random() * (256 - i));
            const tmp = this.p[i];
            this.p[i] = this.p[i + r];
            this.p[i + r] = tmp;
        }
        for (let i = 0; i < 512; i++) {
            this.perm[i] = this.p[i & 255];
            this.perm2[i] = this.perm[i] % 12;
        }
    }
    grad3d = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]);
    noise2D = (x, y) => {
        let n0 = 0;
        let n1 = 0;
        let n2 = 0;
        const F2 = 0.5 * (Math.sqrt(3.0) - 1.0);
        const s = (x + y) * F2;
        const i = Math.floor(x + s);
        const j = Math.floor(y + s);
        const G2 = (3.0 - Math.sqrt(3.0)) / 6.0;
        const t = (i + j) * G2;
        const X0 = i - t;
        const Y0 = j - t;
        const x0 = x - X0;
        const y0 = y - Y0;
        let i1, j1;
        if (x0 > y0) {
            i1 = 1;
            j1 = 0;
        } else {
            i1 = 0;
            j1 = 1;
        }
        const x1 = x0 - i1 + G2;
        const y1 = y0 - j1 + G2;
        const x2 = x0 - 1.0 + 2.0 * G2;
        const y2 = y0 - 1.0 + 2.0 * G2;
        const ii = i & 255;
        const jj = j & 255;
        let t0 = 0.5 - x0 * x0 - y0 * y0;
        if (t0 >= 0) {
            const gi0 = this.perm2[ii + this.perm[jj]] * 3;
            t0 *= t0;
            n0 = t0 * t0 * (this.grad3d[gi0] * x0 + this.grad3d[gi0 + 1] * y0);
        }
        let t1 = 0.5 - x1 * x1 - y1 * y1;
        if (t1 >= 0) {
            const gi1 = this.perm2[ii + i1 + this.perm[jj + j1]] * 3;
            t1 *= t1;
            n1 = t1 * t1 * (this.grad3d[gi1] * x1 + this.grad3d[gi1 + 1] * y1);
        }
        let t2 = 0.5 - x2 * x2 - y2 * y2;
        if (t2 >= 0) {
            const gi2 = this.perm2[ii + 1 + this.perm[jj + 1]] * 3;
            t2 *= t2;
            n2 = t2 * t2 * (this.grad3d[gi2] * x2 + this.grad3d[gi2 + 1] * y2);
        }
        return 40.0 * (n0 + n1 + n2);
    }
}
// Fim do código SimplexNoise

initAurora();
drawAurora();

window.addEventListener('resize', initAurora); // Garante que a aurora se ajuste à tela