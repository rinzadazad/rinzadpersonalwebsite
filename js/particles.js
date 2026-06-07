/*
 * Futuristic Technology Particle Network
 * High-performance canvas animation
 */

class ParticleNetwork {
  constructor(canvasId, containerId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.container = document.getElementById(containerId);
    if (!this.container) return;
    
    this.particles = [];
    this.particleCount = 60;
    this.connectionDistance = 120;
    this.mouse = { x: null, y: null, radius: 150 };
    
    this.init();
    this.animate();
    this.setupListeners();
  }
  
  init() {
    this.resizeCanvas();
    this.createParticles();
  }
  
  resizeCanvas() {
    this.width = this.canvas.width = this.container.offsetWidth;
    this.height = this.canvas.height = this.container.offsetHeight;
    
    // Adjust particle count based on screen width
    if (this.width < 768) {
      this.particleCount = 30;
      this.connectionDistance = 90;
    } else {
      this.particleCount = 70;
      this.connectionDistance = 130;
    }
  }
  
  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2.5 + 1
      });
    }
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    // Draw connections and update particles
    for (let i = 0; i < this.particles.length; i++) {
      const p1 = this.particles[i];
      
      // Update position
      p1.x += p1.vx;
      p1.y += p1.vy;
      
      // Boundary check
      if (p1.x < 0 || p1.x > this.width) p1.vx *= -1;
      if (p1.y < 0 || p1.y > this.height) p1.vy *= -1;
      
      // Mouse interaction (pull/attract)
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = this.mouse.x - p1.x;
        const dy = this.mouse.y - p1.y;
        const dist = Math.hypot(dx, dy);
        
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          p1.x += (dx / dist) * force * 0.6;
          p1.y += (dy / dist) * force * 0.6;
        }
      }
      
      // Get theme colors dynamically
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      const particleColor = isDark ? 'rgba(6, 182, 212, 0.45)' : 'rgba(37, 99, 235, 0.25)';
      const lineColor = isDark ? 'rgba(6, 182, 212, 0.08)' : 'rgba(37, 99, 235, 0.06)';
      
      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = particleColor;
      this.ctx.fill();
      
      // Draw links
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.hypot(dx, dy);
        
        if (dist < this.connectionDistance) {
          const alpha = (1 - dist / this.connectionDistance) * 0.8;
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = isDark 
            ? `rgba(6, 182, 212, ${alpha * 0.15})`
            : `rgba(37, 99, 235, ${alpha * 0.12})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.stroke();
        }
      }
    }
    
    requestAnimationFrame(() => this.animate());
  }
  
  setupListeners() {
    window.addEventListener('resize', () => {
      this.resizeCanvas();
      this.createParticles();
    });
    
    this.container.addEventListener('mousemove', (e) => {
      const rect = this.container.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });
    
    this.container.addEventListener('mouseleave', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
  }
}

// Initialize when library loads or is instantiated in main.js
window.ParticleNetwork = ParticleNetwork;
