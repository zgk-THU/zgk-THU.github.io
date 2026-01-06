export default class FogModule {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.width = 0;
        this.height = 0;
        this.animationId = null;
        this.san = 100; // Default SAN
    }

    init(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        this.canvas = document.createElement('canvas');
        this.canvas.id = 'fog-canvas';
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none'; // Click-through
        this.canvas.style.zIndex = '10'; // Above map, below UI controls
        this.canvas.style.mixBlendMode = 'multiply'; // Darken effect

        container.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');

        this.resize();
        window.addEventListener('resize', () => this.resize());

        // Initialize particles
        this.createParticles();
        this.animate();

        // Listen for SAN updates
        window.addEventListener('san-update', (e) => {
            this.updateSanity(e.detail.san);
        });
        
        // Listen for view changes to pause/resume if needed
        window.addEventListener('viewChanged', (e) => {
            if (e.detail.viewId === 'map') {
                this.canvas.style.display = 'block';
            } else {
                this.canvas.style.display = 'none';
            }
        });
    }

    resize() {
        if (!this.canvas) return;
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.width = rect.width;
        this.height = rect.height;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    createParticles() {
        const particleCount = 80;
        this.particles = [];
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 100 + 50,
                alpha: Math.random() * 0.3
            });
        }
    }

    updateSanity(san) {
        this.san = san;
        // Adjust fog density based on SAN
        // Lower SAN = thicker, faster, darker fog
    }

    animate() {
        if (!this.ctx) return;
        
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Calculate fog parameters based on SAN
        // SAN 100: very light fog (alpha multiplier 0.5)
        // SAN 0: heavy dark fog (alpha multiplier 2.0)
        const densityFactor = 1 + (100 - this.san) / 50; 
        const speedFactor = 1 + (100 - this.san) / 100;

        this.particles.forEach(p => {
            p.x += p.vx * speedFactor;
            p.y += p.vy * speedFactor;

            // Wrap around
            if (p.x < -p.radius) p.x = this.width + p.radius;
            if (p.x > this.width + p.radius) p.x = -p.radius;
            if (p.y < -p.radius) p.y = this.height + p.radius;
            if (p.y > this.height + p.radius) p.y = -p.radius;

            this.ctx.beginPath();
            const gradient = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            
            // Fog color: dark grey/blackish
            const alpha = p.alpha * 0.15 * densityFactor; // Base visibility
            
            gradient.addColorStop(0, `rgba(20, 20, 30, ${alpha})`);
            gradient.addColorStop(1, 'rgba(20, 20, 30, 0)');
            
            this.ctx.fillStyle = gradient;
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // Global composite overlay for low SAN (vignette/darkness)
        if (this.san < 50) {
            const darkness = (50 - this.san) / 50 * 0.3;
            this.ctx.fillStyle = `rgba(0, 0, 0, ${darkness})`;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }

        this.animationId = requestAnimationFrame(() => this.animate());
    }
}

