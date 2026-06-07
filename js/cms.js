/*
 * Content Management System (CMS) Panel Interactivity
 * Persists data client-side in localStorage for live page updates.
 */

// LocalStorage Migration Version check
(function() {
  const CURRENT_VERSION = '1.2';
  const savedVersion = localStorage.getItem('rinzad_version');
  if (savedVersion !== CURRENT_VERSION) {
    // Clear old state keys
    const keysToClear = ['rinzad_home', 'rinzad_about', 'rinzad_journey', 'rinzad_services', 'rinzad_contact', 'rinzad_skills', 'rinzad_projects'];
    keysToClear.forEach(k => localStorage.removeItem(k));
    localStorage.setItem('rinzad_version', CURRENT_VERSION);
  }
})();

// 1. Central Default Datasets (Synced with Rinzad's Personal Brand Profile)
const DEFAULT_HOME = {
  name: "Rinzad Azad",
  title: "Senior Software Engineer",
  taglines: "Senior Software Engineer, Technology Leader, Digital Transformation Specialist, AI Solution Builder",
  description: "Senior Software Engineer with 15+ years of experience delivering enterprise-grade software solutions across government, asset management, mobility, RFID, barcode technologies, and digital transformation initiatives. Passionate about leveraging modern technologies, low-code platforms, and Artificial Intelligence to create innovative and scalable systems."
};

const DEFAULT_ABOUT = {
  p1: "I am a Senior Software Engineer based in Dubai with extensive experience designing, developing, and delivering enterprise software solutions across multiple industries.",
  p2: "My expertise spans Microsoft technologies, OutSystems low-code development, enterprise integrations, asset management platforms, RFID and barcode solutions, digital government services, and emerging AI technologies.",
  p3: "Throughout my career, I have successfully led development teams, modernized business-critical applications, and delivered solutions that improve operational efficiency and customer experience.",
  highlights: [
    "Enterprise Software Architecture",
    "Digital Government Platforms",
    "OutSystems Development",
    "AI & Intelligent Automation",
    "Team Leadership",
    "Agile & Scrum Delivery",
    "Enterprise Integrations",
    "Asset Management Systems",
    "RFID & Barcode Technologies"
  ]
};

const DEFAULT_JOURNEY = [
  {
    id: 1,
    date: "March 2022 - Present",
    title: "Senior Software Engineer",
    company: "emaratech, Dubai",
    desc: "Develop and enhance UAE immigration and digital government services. Build scalable citizen-centric digital applications using the OutSystems low-code platform and implement UI automation tests using OpenText LeanFT. Collaborate extensively across UX, Backend, and Business teams.",
    responsibilities: [
      "UAE Immigration & Digital Gov Services",
      "OutSystems Low-Code Delivery",
      "LeanFT UI Automation",
      "UX & Backend Teams Sync",
      "Scale Citizen-Centric Systems",
      "JavaScript, HTML, CSS, SQL & Oracle"
    ]
  },
  {
    id: 2,
    date: "March 2021 - March 2022",
    title: "Team Lead",
    company: "Data Capture Systems, Dubai",
    desc: "Led software development teams, managed complex project deliveries, and coordinated customer support operations. Performed comprehensive requirement analysis, mapped systems design blueprints, and mentored developers to coordinate technical activities.",
    responsibilities: [
      "Team & Technical Activities Lead",
      "Project Delivery & Support Management",
      "Requirement Analysis & System Design",
      "Developer Mentorship & Roster Sync"
    ]
  },
  {
    id: 3,
    date: "November 2014 - March 2021",
    title: "Senior Software Analyst",
    company: "Data Capture Systems, Dubai",
    desc: "Designed and developed enterprise asset management solutions and RFID/barcode tracking platforms. Delivered robust mobile and enterprise desktop applications while leading technical support and client implementation initiatives.",
    responsibilities: [
      "Enterprise Asset Management Systems",
      "RFID & Barcode Tracking Platforms",
      "Mobile & Enterprise Applications",
      "Technical Support & Client Onboarding"
    ]
  },
  {
    id: 4,
    date: "March 2013 - October 2014",
    title: "Software Engineer",
    company: "Microhard Infotech, Dubai",
    desc: "Developed databases, applications, and integration scripts using Microsoft technologies. Maintained software setups and resolved customer bugs.",
    responsibilities: [
      "Microsoft Technologies Dev",
      "Integration Programs & Scripts",
      "UAT & Code Debugging"
    ]
  },
  {
    id: 5,
    date: "March 2011 - January 2013",
    title: "Junior Software Engineer",
    company: "IOLITE Technologies, Bangalore",
    desc: "Analyzed business requirements to design, build, and support web-based pages and client databases.",
    responsibilities: [
      "Database Forms Design",
      "Web Pages Coding",
      "Database Maintenance"
    ]
  }
];

const DEFAULT_SERVICES = [
  { id: 1, title: "Enterprise Software Development", desc: "Build secure, scalable, and high-performance enterprise applications using Microsoft .NET technologies.", icon: "code" },
  { id: 2, title: "OutSystems Development", desc: "Rapidly design, build, and deploy high-value applications utilizing the OutSystems low-code platform.", icon: "layers" },
  { id: 3, title: "AIDC & RFID Integrations", desc: "Integrate high-speed RFID readers, barcode scanners, and Zebra printer drivers into core workflows.", icon: "cpu" },
  { id: 4, title: "System Integration", desc: "Integrate disparate databases, biometrics, API gateways, and cloud architectures securely.", icon: "link" },
  { id: 5, title: "Digital Transformation", desc: "Modernize legacy systems, optimize query parameters, and automate manual business processes.", icon: "globe" },
  { id: 6, title: "Technical Consulting", desc: "Provide systems architecture blueprints, technical code reviews, and technology advisory.", icon: "shield" }
];

const DEFAULT_CONTACT = {
  role: "Senior Software Engineer",
  phone: "+971 567601432",
  email: "azad.rinzad120@gmail.com",
  linkedin: "https://www.linkedin.com/in/rinzad-azad-b0180423/",
  location: "Al Qusais, Dubai, UAE"
};

// 2. Data Retrieval Core Helpers
window.getCmsData = function(key, defaults) {
  const stored = localStorage.getItem('rinzad_' + key);
  if (!stored) {
    localStorage.setItem('rinzad_' + key, JSON.stringify(defaults));
    return defaults;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return defaults;
  }
};

window.saveCmsData = function(key, data) {
  localStorage.setItem('rinzad_' + key, JSON.stringify(data));
};

// 3. UI Update Orchestrator (Pushes state changes to DOM immediately)
window.updatePortfolioDOM = function() {
  // A. Home Updates
  const home = window.getCmsData('home', DEFAULT_HOME);
  const heroTitle = document.querySelector('.hero-title span');
  const heroDesc = document.querySelector('.hero-desc');
  if (heroTitle) heroTitle.textContent = home.name;
  if (heroDesc) heroDesc.textContent = home.description;
  
  // Tagline list will automatically update next loop in main.js
  window.typingPhrases = home.taglines.split(',').map(s => s.trim());

  // B. About Updates
  const about = window.getCmsData('about', DEFAULT_ABOUT);
  const aboutTexts = document.querySelectorAll('.about-text');
  if (aboutTexts.length >= 3) {
    aboutTexts[0].textContent = about.p1;
    aboutTexts[1].textContent = about.p2;
    aboutTexts[2].textContent = about.p3;
  }
  
  const highlightsContainer = document.querySelector('.about-highlights');
  if (highlightsContainer && about.highlights) {
    highlightsContainer.innerHTML = about.highlights.map(h => `
      <div class="highlight-item">
        <span class="highlight-icon">✓</span>
        <span>${h}</span>
      </div>
    `).join('');
  }

  // C. Journey Timeline Updates
  const journey = window.getCmsData('journey', DEFAULT_JOURNEY);
  const timeline = document.querySelector('.experience-timeline');
  if (timeline) {
    timeline.innerHTML = journey.map(item => `
      <div class="timeline-item reveal-on-scroll revealed">
        <div class="timeline-dot"></div>
        <div class="timeline-date">${item.date}</div>
        <h3 class="timeline-title">${item.title}</h3>
        <div class="timeline-company">${item.company}</div>
        <p class="timeline-desc">${item.desc}</p>
        <div class="timeline-responsibilities">
          ${item.responsibilities.map(r => `
            <div class="responsibility-tag">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>${r}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // D. Services Updates
  const services = window.getCmsData('services', DEFAULT_SERVICES);
  const servicesGrid = document.querySelector('.services-grid');
  if (servicesGrid) {
    const iconSVGs = {
      code: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>',
      layers: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
      cpu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line></svg>',
      link: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path></svg>',
      globe: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line></svg>',
      shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>'
    };
    servicesGrid.innerHTML = services.map(s => `
      <div class="service-card reveal-on-scroll revealed">
        <div class="service-card-inner">
          <div class="service-icon">
            ${iconSVGs[s.icon] || iconSVGs.code}
          </div>
          <h3 class="service-title">${s.title}</h3>
          <p class="service-desc">${s.desc}</p>
        </div>
      </div>
    `).join('');
  }

  // E. Projects Updates
  if (window.renderProjects) {
    window.renderProjects('all');
  }

  // F. Skills Updates
  if (window.renderSkills) {
    const activeBtn = document.querySelector('.skills-tab-btn.active');
    const category = activeBtn ? activeBtn.getAttribute('data-category') : 'microsoft';
    window.renderSkills(category, 'skills-panel');
    window.animateSkillBars('skills-panel');
  }

  // G. Contact Updates
  const contact = window.getCmsData('contact', DEFAULT_CONTACT);
  const detailTexts = document.querySelectorAll('.contact-detail-text p');
  if (detailTexts.length >= 2) {
    detailTexts[0].textContent = contact.role;
    detailTexts[1].innerHTML = `<a href="${contact.linkedin}" target="_blank" rel="noopener noreferrer">${contact.linkedin.split('in/')[1] || 'Profile'}</a>`;
  }
};

// 4. Form Builder engine based on selected Dropdown list
function renderCmsForm(section) {
  const formContainer = document.getElementById('cms-form-fields');
  if (!formContainer) return;
  
  formContainer.innerHTML = '';
  
  if (section === 'home') {
    const home = window.getCmsData('home', DEFAULT_HOME);
    formContainer.innerHTML = `
      <div class="form-group">
        <label>Full Name</label>
        <input type="text" id="cms-home-name" class="form-control" value="${home.name}">
      </div>
      <div class="form-group">
        <label>Professional Title</label>
        <input type="text" id="cms-home-title" class="form-control" value="${home.title}">
      </div>
      <div class="form-group">
        <label>Taglines / Skill Keywords (comma-separated)</label>
        <input type="text" id="cms-home-taglines" class="form-control" value="${home.taglines}">
      </div>
      <div class="form-group">
        <label>Hero Description</label>
        <textarea id="cms-home-desc" class="form-control" rows="4">${home.description}</textarea>
      </div>
    `;
  }
  
  else if (section === 'about') {
    const about = window.getCmsData('about', DEFAULT_ABOUT);
    formContainer.innerHTML = `
      <div class="form-group">
        <label>Bio Paragraph 1</label>
        <textarea id="cms-about-p1" class="form-control" rows="3">${about.p1}</textarea>
      </div>
      <div class="form-group">
        <label>Bio Paragraph 2</label>
        <textarea id="cms-about-p2" class="form-control" rows="3">${about.p2}</textarea>
      </div>
      <div class="form-group">
        <label>Bio Paragraph 3</label>
        <textarea id="cms-about-p3" class="form-control" rows="3">${about.p3}</textarea>
      </div>
      <div class="form-group">
        <label>Add Profile Highlight Point</label>
        <div style="display:flex; gap:10px;">
          <input type="text" id="cms-about-hl-new" class="form-control" placeholder="OutSystems Development">
          <button type="button" class="btn btn-secondary" onclick="addAboutHighlight()">Add</button>
        </div>
      </div>
      <div class="form-group">
        <label>Current Highlights List (Click ✕ to delete)</label>
        <ul class="cms-bullet-list" id="cms-about-hl-list"></ul>
      </div>
    `;
    refreshAboutHighlightList();
  }
  
  else if (section === 'skills') {
    formContainer.innerHTML = `
      <div class="form-group-row" style="margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px;">
        <div class="form-group">
          <label>Add Technical Skill</label>
          <input type="text" id="cms-skill-name" class="form-control" placeholder="ASP.NET Core">
        </div>
        <div class="form-group">
          <label>Competency Level (0-100%)</label>
          <input type="number" id="cms-skill-level" class="form-control" value="90" min="1" max="100">
        </div>
        <div class="form-group">
          <label>Category</label>
          <select id="cms-skill-category" class="form-control" style="background: var(--bg-secondary); color: var(--text-primary);">
            <option value="microsoft">Enterprise Development</option>
            <option value="frontend">Frontend Technologies</option>
            <option value="lowcode">Low-Code Development</option>
            <option value="databases">Databases</option>
            <option value="mobile">Mobile Development</option>
            <option value="enterprise">Enterprise Technologies</option>
            <option value="ai">Artificial Intelligence</option>
            <option value="practices">Development Practices</option>
          </select>
        </div>
        <div class="form-group" style="justify-content: flex-end;">
          <button type="button" class="btn btn-primary" onclick="addNewSkill()" style="height: 50px;">Add Skill</button>
        </div>
      </div>
      
      <div class="form-group">
        <label>Select Category to View / Delete Skills</label>
        <select id="cms-skill-view-cat" class="form-control" onchange="refreshCmsSkillList(this.value)" style="background: var(--bg-secondary); color: var(--text-primary);">
          <option value="microsoft">Enterprise Development</option>
          <option value="frontend">Frontend Technologies</option>
          <option value="lowcode">Low-Code Development</option>
          <option value="databases">Databases</option>
          <option value="mobile">Mobile Development</option>
          <option value="enterprise">Enterprise Technologies</option>
          <option value="ai">Artificial Intelligence</option>
          <option value="practices">Development Practices</option>
        </select>
      </div>
      <div class="cms-skills-list-wrapper" id="cms-skills-manager-list" style="margin-top: 15px;"></div>
    `;
    refreshCmsSkillList('microsoft');
  }
  
  else if (section === 'journey') {
    formContainer.innerHTML = `
      <div class="form-group-row" style="margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px;">
        <div class="form-group">
          <label>Time Period (e.g. March 2022 - Present)</label>
          <input type="text" id="cms-journey-date" class="form-control" placeholder="March 2022 - Present">
        </div>
        <div class="form-group">
          <label>Position Role</label>
          <input type="text" id="cms-journey-title" class="form-control" placeholder="Senior Software Engineer">
        </div>
        <div class="form-group">
          <label>Company Name & City</label>
          <input type="text" id="cms-journey-company" class="form-control" placeholder="emaratech, Dubai">
        </div>
      </div>
      <div class="form-group">
        <label>Core Description</label>
        <textarea id="cms-journey-desc" class="form-control" rows="3" placeholder="Develop and enhance UAE immigration services..."></textarea>
      </div>
      <div class="form-group">
        <label>Key Deliverables (comma-separated list)</label>
        <input type="text" id="cms-journey-resp" class="form-control" placeholder="Immigration Services, LeanFT Automation, OutSystems Apps">
      </div>
      <div class="form-group">
        <button type="button" class="btn btn-primary" onclick="addNewJourney()">Add Experience Card</button>
      </div>
      
      <div class="form-group" style="margin-top:20px;">
        <label>Current Timeline Experiences (Click ✕ to delete)</label>
        <div class="cms-timeline-manager-list" id="cms-journey-manager-list"></div>
      </div>
    `;
    refreshCmsJourneyList();
  }
  
  else if (section === 'services') {
    formContainer.innerHTML = `
      <div class="form-group-row" style="margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px;">
        <div class="form-group">
          <label>Service Title</label>
          <input type="text" id="cms-service-title" class="form-control" placeholder="RFID Automations">
        </div>
        <div class="form-group">
          <label>Icon Identifier</label>
          <select id="cms-service-icon" class="form-control" style="background: var(--bg-secondary); color: var(--text-primary);">
            <option value="code">Code (Terminal)</option>
            <option value="layers">Layers (Low-Code)</option>
            <option value="cpu">CPU (Hardware/AI)</option>
            <option value="link">Link (Integrations)</option>
            <option value="globe">Globe (Web/Digital)</option>
            <option value="shield">Shield (Consulting)</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label>Short Description</label>
        <textarea id="cms-service-desc" class="form-control" rows="2" placeholder="Develop UHF RFID gate access controls..."></textarea>
      </div>
      <div class="form-group">
        <button type="button" class="btn btn-primary" onclick="addNewService()">Add Service Card</button>
      </div>
      
      <div class="form-group" style="margin-top: 20px;">
        <label>Current Services List (Click ✕ to delete)</label>
        <div class="cms-services-manager-list" id="cms-services-manager-list-container"></div>
      </div>
    `;
    refreshCmsServicesList();
  }
  
  else if (section === 'projects') {
    formContainer.innerHTML = `
      <div class="form-group-row">
        <div class="form-group">
          <label>Project Title</label>
          <input type="text" id="cms-proj-title" class="form-control" placeholder="Smart Assets tracker">
        </div>
        <div class="form-group">
          <label>Filter Category</label>
          <select id="cms-proj-cat" class="form-control" style="background: var(--bg-secondary); color: var(--text-primary);">
            <option value="dotnet">.NET Core</option>
            <option value="aidc">AIDC / Tracking</option>
            <option value="lowcode">OutSystems</option>
            <option value="ai">AI / Python</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label>Tagline Summary</label>
        <input type="text" id="cms-proj-tagline" class="form-control" placeholder="Real-time UHF RFID assets checking.">
      </div>
      <div class="form-group">
        <label>Long Description</label>
        <textarea id="cms-proj-desc" class="form-control" rows="3" placeholder="A comprehensive assets checking platform with Zebra printers drivers..."></textarea>
      </div>
      <div class="form-group-row">
        <div class="form-group">
          <label>Tech Tags (comma-separated)</label>
          <input type="text" id="cms-proj-tags" class="form-control" placeholder="C#, RFID, MSSQL">
        </div>
        <div class="form-group">
          <label>Key Features / Deliverables (comma-separated)</label>
          <input type="text" id="cms-proj-features" class="form-control" placeholder="Offline Xamarin databases sync, ZPL layouts printing">
        </div>
      </div>
      <div class="form-group">
        <button type="button" class="btn btn-primary" onclick="addNewProject()">Add Project Card</button>
      </div>
      
      <div class="form-group" style="margin-top: 20px;">
        <label>Current Projects List (Click ✕ to delete)</label>
        <div class="cms-projects-manager-list" id="cms-projects-manager-list-container"></div>
      </div>
    `;
    refreshCmsProjectList();
  }
  
  else if (section === 'contact') {
    const contact = window.getCmsData('contact', DEFAULT_CONTACT);
    formContainer.innerHTML = `
      <div class="form-group-row">
        <div class="form-group">
          <label>Professional Role/Subtitle</label>
          <input type="text" id="cms-contact-role" class="form-control" value="${contact.role}">
        </div>
        <div class="form-group">
          <label>Phone Number</label>
          <input type="text" id="cms-contact-phone" class="form-control" value="${contact.phone}">
        </div>
      </div>
      <div class="form-group-row">
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="cms-contact-email" class="form-control" value="${contact.email}">
        </div>
        <div class="form-group">
          <label>LinkedIn URL</label>
          <input type="text" id="cms-contact-linkedin" class="form-control" value="${contact.linkedin}">
        </div>
      </div>
      <div class="form-group">
        <label>Office / Residence Location</label>
        <input type="text" id="cms-contact-location" class="form-control" value="${contact.location}">
      </div>
    `;
  }
}

// 5. CMS Interaction Sub-Managers (About Highlights, Skills, Journey, Projects)
function refreshAboutHighlightList() {
  const container = document.getElementById('cms-about-hl-list');
  if (!container) return;
  const about = window.getCmsData('about', DEFAULT_ABOUT);
  container.innerHTML = about.highlights.map((hl, idx) => `
    <li>
      <span>${hl}</span>
      <button class="cms-delete-mini" onclick="deleteAboutHighlight(${idx})">✕</button>
    </li>
  `).join('');
}

window.addAboutHighlight = function() {
  const input = document.getElementById('cms-about-hl-new');
  if (!input || !input.value.trim()) return;
  
  const about = window.getCmsData('about', DEFAULT_ABOUT);
  about.highlights.push(input.value.trim());
  window.saveCmsData('about', about);
  
  input.value = '';
  refreshAboutHighlightList();
  window.updatePortfolioDOM();
};

window.deleteAboutHighlight = function(idx) {
  const about = window.getCmsData('about', DEFAULT_ABOUT);
  about.highlights.splice(idx, 1);
  window.saveCmsData('about', about);
  
  refreshAboutHighlightList();
  window.updatePortfolioDOM();
};

// Skills
window.refreshCmsSkillList = function(category) {
  const container = document.getElementById('cms-skills-manager-list');
  if (!container) return;
  
  const skills = window.getSkillsData();
  const list = skills[category] || [];
  
  if (list.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted);">No skills in this category yet.</p>';
    return;
  }
  
  container.innerHTML = list.map((sk, idx) => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid var(--border-color);">
      <span><strong>${sk.name}</strong> (${sk.level}%)</span>
      <button class="cms-delete-mini" onclick="deleteSkill('${category}', ${idx})">✕ Delete</button>
    </div>
  `).join('');
};

window.addNewSkill = function() {
  const nameInput = document.getElementById('cms-skill-name');
  const levelInput = document.getElementById('cms-skill-level');
  const catInput = document.getElementById('cms-skill-category');
  
  if (!nameInput || !nameInput.value.trim()) return;
  
  const name = nameInput.value.trim();
  const level = Math.max(1, Math.min(100, parseInt(levelInput.value, 10) || 90));
  const category = catInput.value;
  
  const data = window.getSkillsData();
  if (!data[category]) data[category] = [];
  
  data[category].push({ name, level });
  window.saveSkillsData(data);
  
  nameInput.value = '';
  
  // Refresh views
  window.updatePortfolioDOM();
  const selectView = document.getElementById('cms-skill-view-cat');
  if (selectView) {
    selectView.value = category;
  }
  window.refreshCmsSkillList(category);
};

// Experience Journey
function refreshCmsJourneyList() {
  const container = document.getElementById('cms-journey-manager-list');
  if (!container) return;
  const list = window.getCmsData('journey', DEFAULT_JOURNEY);
  
  if (list.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted)">No experience records listed.</p>';
    return;
  }
  
  container.innerHTML = list.map((item, idx) => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid var(--border-color);">
      <div>
        <strong>${item.title}</strong> at <em>${item.company}</em> (${item.date})
      </div>
      <button class="cms-delete-mini" onclick="deleteJourney(${idx})">✕ Delete</button>
    </div>
  `).join('');
}

window.addNewJourney = function() {
  const dateIn = document.getElementById('cms-journey-date');
  const titleIn = document.getElementById('cms-journey-title');
  const compIn = document.getElementById('cms-journey-company');
  const descIn = document.getElementById('cms-journey-desc');
  const respIn = document.getElementById('cms-journey-resp');
  
  if (!dateIn || !titleIn.value.trim() || !compIn.value.trim()) return;
  
  const list = window.getCmsData('journey', DEFAULT_JOURNEY);
  
  const newItem = {
    id: Date.now(),
    date: dateIn.value.trim() || "March 2022 - Present",
    title: titleIn.value.trim(),
    company: compIn.value.trim(),
    desc: descIn.value.trim(),
    responsibilities: respIn.value.split(',').map(s => s.trim()).filter(Boolean)
  };
  
  list.unshift(newItem);
  window.saveCmsData('journey', list);
  
  dateIn.value = '';
  titleIn.value = '';
  compIn.value = '';
  descIn.value = '';
  respIn.value = '';
  
  refreshCmsJourneyList();
  window.updatePortfolioDOM();
};

window.deleteJourney = function(idx) {
  const list = window.getCmsData('journey', DEFAULT_JOURNEY);
  list.splice(idx, 1);
  window.saveCmsData('journey', list);
  
  refreshCmsJourneyList();
  window.updatePortfolioDOM();
};

// Services
function refreshCmsServicesList() {
  const container = document.getElementById('cms-services-manager-list-container');
  if (!container) return;
  const list = window.getCmsData('services', DEFAULT_SERVICES);
  
  if (list.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted)">No services listed.</p>';
    return;
  }
  
  container.innerHTML = list.map((item, idx) => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid var(--border-color);">
      <span><strong>${item.title}</strong> (icon: ${item.icon})</span>
      <button class="cms-delete-mini" onclick="deleteService(${idx})">✕ Delete</button>
    </div>
  `).join('');
}

window.addNewService = function() {
  const titleIn = document.getElementById('cms-service-title');
  const iconIn = document.getElementById('cms-service-icon');
  const descIn = document.getElementById('cms-service-desc');
  
  if (!titleIn || !titleIn.value.trim() || !descIn.value.trim()) return;
  
  const list = window.getCmsData('services', DEFAULT_SERVICES);
  
  const newItem = {
    id: Date.now(),
    title: titleIn.value.trim(),
    desc: descIn.value.trim(),
    icon: iconIn.value
  };
  
  list.push(newItem);
  window.saveCmsData('services', list);
  
  titleIn.value = '';
  descIn.value = '';
  
  refreshCmsServicesList();
  window.updatePortfolioDOM();
};

window.deleteService = function(idx) {
  const list = window.getCmsData('services', DEFAULT_SERVICES);
  list.splice(idx, 1);
  window.saveCmsData('services', list);
  
  refreshCmsServicesList();
  window.updatePortfolioDOM();
};

// Projects
window.refreshCmsProjectList = function() {
  const container = document.getElementById('cms-projects-manager-list-container');
  if (!container) return;
  const list = window.getProjectsData();
  
  if (list.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted)">No projects listed.</p>';
    return;
  }
  
  container.innerHTML = list.map(item => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid var(--border-color);">
      <span><strong>${item.title}</strong> (${item.category.toUpperCase()})</span>
      <button class="cms-delete-mini" onclick="deleteProject(${item.id})">✕ Delete</button>
    </div>
  `).join('');
};

window.addNewProject = function() {
  const titleIn = document.getElementById('cms-proj-title');
  const catIn = document.getElementById('cms-proj-cat');
  const taglineIn = document.getElementById('cms-proj-tagline');
  const descIn = document.getElementById('cms-proj-desc');
  const tagsIn = document.getElementById('cms-proj-tags');
  const featsIn = document.getElementById('cms-proj-features');
  
  if (!titleIn || !titleIn.value.trim() || !taglineIn.value.trim()) return;
  
  const list = window.getProjectsData();
  
  const newItem = {
    id: Date.now(),
    title: titleIn.value.trim(),
    category: catIn.value,
    tagline: taglineIn.value.trim(),
    desc: descIn.value.trim(),
    img: "assets/images/project_asset_mgmt.png",
    tags: tagsIn.value.split(',').map(s => s.trim()).filter(Boolean),
    features: featsIn.value.split(',').map(s => s.trim()).filter(Boolean)
  };
  
  list.push(newItem);
  window.saveProjectsData(list);
  
  titleIn.value = '';
  taglineIn.value = '';
  descIn.value = '';
  tagsIn.value = '';
  featsIn.value = '';
  
  window.refreshCmsProjectList();
  window.updatePortfolioDOM();
};

// Save Orchestrator for CMS Panel
window.saveCmsChanges = function() {
  const section = document.getElementById('cms-section-select').value;
  const statusAlert = document.getElementById('cms-status-msg');
  
  if (section === 'home') {
    const data = {
      name: document.getElementById('cms-home-name').value.trim() || DEFAULT_HOME.name,
      title: document.getElementById('cms-home-title').value.trim() || DEFAULT_HOME.title,
      taglines: document.getElementById('cms-home-taglines').value.trim() || DEFAULT_HOME.taglines,
      description: document.getElementById('cms-home-desc').value.trim() || DEFAULT_HOME.description
    };
    window.saveCmsData('home', data);
  } 
  else if (section === 'about') {
    const currentAbout = window.getCmsData('about', DEFAULT_ABOUT);
    const data = {
      p1: document.getElementById('cms-about-p1').value.trim() || DEFAULT_ABOUT.p1,
      p2: document.getElementById('cms-about-p2').value.trim() || DEFAULT_ABOUT.p2,
      p3: document.getElementById('cms-about-p3').value.trim() || DEFAULT_ABOUT.p3,
      highlights: currentAbout.highlights
    };
    window.saveCmsData('about', data);
  }
  else if (section === 'contact') {
    const data = {
      role: document.getElementById('cms-contact-role').value.trim() || DEFAULT_CONTACT.role,
      phone: document.getElementById('cms-contact-phone').value.trim() || DEFAULT_CONTACT.phone,
      email: document.getElementById('cms-contact-email').value.trim() || DEFAULT_CONTACT.email,
      linkedin: document.getElementById('cms-contact-linkedin').value.trim() || DEFAULT_CONTACT.linkedin,
      location: document.getElementById('cms-contact-location').value.trim() || DEFAULT_CONTACT.location
    };
    window.saveCmsData('contact', data);
    
    const locNode = document.querySelector('.contact-detail-item:last-of-type p');
    if (locNode) locNode.textContent = data.location;
  }
  
  window.updatePortfolioDOM();
  
  if (statusAlert) {
    statusAlert.textContent = "Changes saved and applied successfully!";
    statusAlert.style.display = "block";
    setTimeout(() => {
      statusAlert.style.display = "none";
    }, 3000);
  }
};

window.openCmsModal = function() {
  const overlay = document.getElementById('cms-modal-overlay');
  const select = document.getElementById('cms-section-select');
  if (!overlay || !select) return;
  
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  select.value = 'home';
  renderCmsForm('home');
};

window.closeCmsModal = function() {
  const overlay = document.getElementById('cms-modal-overlay');
  if (!overlay) return;
  
  overlay.classList.remove('active');
  document.body.style.overflow = '';
};

function initCmsManager() {
  const select = document.getElementById('cms-section-select');
  if (select) {
    select.addEventListener('change', (e) => {
      renderCmsForm(e.target.value);
    });
  }
  
  const overlay = document.getElementById('cms-modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        window.closeCmsModal();
      }
    });
  }
  
  window.updatePortfolioDOM();
}

document.addEventListener('DOMContentLoaded', () => {
  initCmsManager();
});
