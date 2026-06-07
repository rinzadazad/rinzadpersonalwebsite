/*
 * Technical Skills Database & Dynamic Management
 */

const DEFAULT_SKILLS = {
  microsoft: [
    { name: "C#", level: 95 },
    { name: "ASP.NET Core", level: 95 },
    { name: "ASP.NET MVC", level: 90 },
    { name: "Web API", level: 95 },
    { name: "Entity Framework", level: 90 },
    { name: "ASP.NET", level: 90 }
  ],
  frontend: [
    { name: "JavaScript", level: 90 },
    { name: "HTML5 & CSS3", level: 95 },
    { name: "jQuery", level: 90 },
    { name: "Bootstrap", level: 90 }
  ],
  lowcode: [
    { name: "OutSystems Reactive Applications", level: 95 },
    { name: "Workflow Automation", level: 95 },
    { name: "Rapid Application Delivery", level: 95 }
  ],
  databases: [
    { name: "Microsoft SQL Server", level: 95 },
    { name: "Oracle", level: 90 },
    { name: "Database Design", level: 90 },
    { name: "SQL CE", level: 85 }
  ],
  mobile: [
    { name: "Xamarin", level: 90 },
    { name: "Android Development", level: 85 },
    { name: "Windows Mobile", level: 85 },
    { name: "Windows CE", level: 80 }
  ],
  enterprise: [
    { name: "RFID Solutions", level: 95 },
    { name: "Barcode Systems", level: 95 },
    { name: "Asset Management Platforms", level: 95 },
    { name: "AIDC Technologies", level: 95 }
  ],
  ai: [
    { name: "LLM Applications", level: 85 },
    { name: "RAG Solutions", level: 85 },
    { name: "Prompt Engineering", level: 90 },
    { name: "AI Chatbots", level: 90 },
    { name: "n8n Automations", level: 85 }
  ],
  practices: [
    { name: "Agile & Scrum", level: 95 },
    { name: "SDLC", level: 95 },
    { name: "Requirement Analysis", level: 95 },
    { name: "Solution Design", level: 95 }
  ]
};

// Retrieve skills from localStorage or initialize with defaults
function getSkillsData() {
  const stored = localStorage.getItem('rinzad_skills');
  if (!stored) {
    localStorage.setItem('rinzad_skills', JSON.stringify(DEFAULT_SKILLS));
    return DEFAULT_SKILLS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return DEFAULT_SKILLS;
  }
}

function saveSkillsData(data) {
  localStorage.setItem('rinzad_skills', JSON.stringify(data));
}

function renderSkills(category, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = '';
  const data = getSkillsData();
  const skills = data[category] || [];
  
  skills.forEach((skill, idx) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'skill-bar-wrapper';
    
    // Check if we are in admin mode or rendering standard page
    const isAdmin = container.classList.contains('cms-editable-list');
    const deleteButton = isAdmin 
      ? `<button class="cms-delete-btn" onclick="deleteSkill('${category}', ${idx})">✕</button>` 
      : '';
      
    wrapper.innerHTML = `
      <div class="skill-bar-header">
        <span class="skill-name">${skill.name} ${deleteButton}</span>
        <span class="skill-pct" data-target="${skill.level}">0%</span>
      </div>
      <div class="skill-bar-bg">
        <div class="skill-bar-fill" style="width: 0%"></div>
      </div>
    `;
    
    container.appendChild(wrapper);
  });
}

function animateSkillBars(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const fills = container.querySelectorAll('.skill-bar-fill');
  const pcts = container.querySelectorAll('.skill-pct');
  
  fills.forEach((fill, index) => {
    const pctElement = pcts[index];
    const targetVal = parseInt(pctElement.getAttribute('data-target'), 10);
    
    // Animate the bar width
    setTimeout(() => {
      fill.style.width = `${targetVal}%`;
    }, 100);
    
    // Counter animation for numbers
    let currentVal = 0;
    const interval = setInterval(() => {
      if (currentVal >= targetVal) {
        pctElement.textContent = `${targetVal}%`;
        clearInterval(interval);
      } else {
        currentVal++;
        pctElement.textContent = `${currentVal}%`;
      }
    }, 1200 / targetVal);
  });
}

function initSkillsManager() {
  const tabButtons = document.querySelectorAll('.skills-tab-btn');
  const contentPanel = document.getElementById('skills-panel');
  
  if (!tabButtons.length || !contentPanel) return;
  
  // Render default active category (microsoft)
  renderSkills('microsoft', 'skills-panel');
  
  // Tab change event listeners
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const category = btn.getAttribute('data-category');
      renderSkills(category, 'skills-panel');
      animateSkillBars('skills-panel');
    });
  });
  
  // Intersection Observer for scroll loading
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkillBars('skills-panel');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  
  observer.observe(contentPanel);
}

// Global CMS helper to delete a skill
window.deleteSkill = function(category, idx) {
  const data = getSkillsData();
  if (data[category]) {
    data[category].splice(idx, 1);
    saveSkillsData(data);
    
    // Re-render
    const panel = document.getElementById('skills-panel');
    if (panel) {
      renderSkills(category, 'skills-panel');
      animateSkillBars('skills-panel');
    }
    if (window.refreshCmsSkillList) {
      window.refreshCmsSkillList(category);
    }
  }
};

// Bind to window context
window.initSkillsManager = initSkillsManager;
window.getSkillsData = getSkillsData;
window.saveSkillsData = saveSkillsData;
window.renderSkills = renderSkills;
window.animateSkillBars = animateSkillBars;
