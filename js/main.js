/*
 * Main Application Orchestrator
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Particles Background
  if (window.ParticleNetwork) {
    new window.ParticleNetwork('hero-particles', 'hero');
  }
  
  // 2. Initialize Skills Manager
  if (window.initSkillsManager) {
    window.initSkillsManager();
  }
  
  // 3. Initialize Projects Filter & Modals
  if (window.initProjectsManager) {
    window.initProjectsManager();
  }
  
  // 4. Initialize Contact Manager
  if (window.initContactManager) {
    window.initContactManager();
  }
  
  // 5. Setup Site Navigation & Header
  setupHeaderInteractivity();
  
  // 6. Setup Theme Switcher
  setupThemeSwitcher();
  
  // 7. Setup Typing Tagline
  setupTypingEffect();
  
  // 8. Setup Scroll Reveals & Counter Animations
  setupScrollObservers();
  
  // 9. Remove Loader Screen once fully loaded
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader-screen');
    if (loader) {
      loader.classList.add('fade-out');
    }
  });
  
  // Backup loader remover in case window load event already fired
  setTimeout(() => {
    const loader = document.getElementById('loader-screen');
    if (loader && !loader.classList.contains('fade-out')) {
      loader.classList.add('fade-out');
    }
  }, 1200);
});

/* ==========================================================================
   Header and Scroll Progress
   ========================================================================== */
function setupHeaderInteractivity() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');
  const menuToggle = document.getElementById('menu-toggle');
  const progressBar = document.getElementById('nav-progress-bar');
  const scrollTopBtn = document.getElementById('scroll-top');
  const links = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');
  
  // Mobile Hamburger Toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      
      // Animate hamburger lines
      const spans = menuToggle.querySelectorAll('span');
      if (navLinks.classList.contains('active')) {
        spans[0].style.transform = 'translateY(8px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
    
    // Close mobile menu on clicking any link
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }
  
  // Scroll Actions
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Header background scrolling shift
    if (scrollPos > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Progress indicator bar width
    if (progressBar && docHeight > 0) {
      const scrollPct = (scrollPos / docHeight) * 100;
      progressBar.style.width = `${scrollPct}%`;
    }
    
    // Back to top button visibility
    if (scrollTopBtn) {
      if (scrollPos > 600) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
    
    // Sync active menu link with viewport position
    let activeId = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      if (scrollPos >= secTop && scrollPos < secTop + secHeight) {
        activeId = sec.getAttribute('id');
      }
    });
    
    if (activeId) {
      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeId}`) {
          link.classList.add('active');
        }
      });
    }
  });
  
  // Back to top click handler
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   Theme Management (Light / Dark Switcher)
   ========================================================================== */
function setupThemeSwitcher() {
  const toggle = document.getElementById('theme-toggle-btn');
  if (!toggle) return;
  
  // Load saved setting, default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  toggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

/* ==========================================================================
   Typing Tagline Effect (Hero Section)
   ========================================================================== */
function setupTypingEffect() {
  const target = document.getElementById('hero-typed-target');
  if (!target) return;
  
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 80;
  
  function type() {
    // Dynamically retrieve latest phrases (supports CMS edits)
    const phrases = window.typingPhrases && window.typingPhrases.length 
      ? window.typingPhrases 
      : [
          "Microsoft .NET Expert",
          "OutSystems Certified Developer",
          "AI Enthusiast",
          "Solution Builder"
        ];
        
    const currentPhrase = phrases[phraseIdx % phrases.length];
    
    if (isDeleting) {
      target.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 40;
    } else {
      target.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 100;
    }
    
    if (!isDeleting && charIdx === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2000;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingSpeed = 400;
    }
    
    setTimeout(type, typingSpeed);
  }
  
  type();
}

/* ==========================================================================
   Scroll Reveals & Stats Counter
   ========================================================================== */
function setupScrollObservers() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const counterElements = document.querySelectorAll('.counter-num');
  
  // 1. Elements reveal observers
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  revealElements.forEach(el => revealObserver.observe(el));
  
  // 2. Stats counter count-up observer
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  
  counterElements.forEach(el => counterObserver.observe(el));
}

function animateCounter(counterEl) {
  const target = parseInt(counterEl.getAttribute('data-count'), 10);
  const duration = 2000; // 2 seconds
  const stepTime = 30;
  const steps = duration / stepTime;
  const increment = target / steps;
  
  let current = 0;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      counterEl.textContent = `${target}+`;
      clearInterval(timer);
    } else {
      // Format number nicely
      counterEl.textContent = `${Math.floor(current)}+`;
    }
  }, stepTime);
}
