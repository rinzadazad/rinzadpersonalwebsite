/*
 * Projects Database & Dynamic Management
 */

const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: "Smart Assets - Asset Management Solution",
    category: "aidc",
    tagline: "Comprehensive Barcode & RFID asset tracking for enterprise organizations.",
    desc: "A premium enterprise asset management suite utilizing Barcode and RFID technologies. Tracks asset lifecycles, automates audit reporting, and prints Zebra barcodes in high volume. Built with Dotnet Core MVC, C#, and SQL Server.",
    img: "assets/images/project_asset_mgmt.png",
    tags: ["Dotnet Core MVC", "C#", "Xamarin", "MSSQL", "Zebra Printing", "RFID"],
    features: [
      "Real-time asset check-in/check-out telemetry.",
      "Zebra barcode and RFID tag thermal printing driver integrations.",
      "Offline database sync for Xamarin mobile scanners.",
      "Enterprise audit automation with instant reports."
    ]
  },
  {
    id: 2,
    title: "Field Force Automation System",
    category: "dotnet",
    tagline: "Real-time field operations management and dispatch tracker.",
    desc: "A backend coordination platform and mobile link designed to automate task dispatching, route optimizations, and job status reporting for technical field operators.",
    img: "assets/images/project_ai_assistant.png",
    tags: ["C#", "Xamarin", "jQuery", "HTML5", "Ajax", "MSSQL"],
    features: [
      "Dynamic field operator task assignments.",
      "Offline operation buffers with automated synchronization.",
      "Mobile tracking maps with geofencing.",
      "Automated SMS/Email coordination alerts."
    ]
  },
  {
    id: 3,
    title: "Inventory Management Suite",
    category: "aidc",
    tagline: "High-volume barcode and RFID-driven inventory flow suite.",
    desc: "A scalable inventory solution incorporating rapid stock checks, warehouse locations mapping, and barcode tag generation, optimizing logistical operations.",
    img: "assets/images/project_lowcode_automation.png",
    tags: ["Dotnet Core MVC", "C#", "Xamarin", "MSSQL", "Barcode & RFID", "Zebra Printing"],
    features: [
      "Instant stock status metrics dashboards.",
      "Multi-aisle warehouse locations mapping.",
      "Zebra ZPL code print templates generator.",
      "Batch scan uploads via handheld terminals."
    ]
  },
  {
    id: 4,
    title: "RFID Based Vehicle Tracking Solution",
    category: "aidc",
    tagline: "Automated gate access and telemetry logging via UHF RFID tags.",
    desc: "A high-security, automated vehicle gate logging system. Scans UHF RFID windshield tags at distance, logs transit records, and matches security clear profiles.",
    img: "assets/images/project_aidc.png",
    tags: ["C#", "Xamarin", "MSSQL", "RFID Readers", "Zebra RFID Printing"],
    features: [
      "Sub-second gate opening checks based on RFID tags.",
      "Windshield tag batch encoding and print layouts.",
      "Automated telemetry access logs database.",
      "CCTV camera integration triggers on gate transits."
    ]
  },
  {
    id: 5,
    title: "Hospital Automation System",
    category: "dotnet",
    tagline: "Clinical operations, patient files, and billing management.",
    desc: "A desktop and server automation suite developed using C# and SQL Server. Digitizes patient onboarding records, appointment logs, doctor rosters, and billing summaries.",
    img: "assets/images/project_asset_mgmt.png",
    tags: ["C#", "MSSQL", "WinForms", "Database Architecture"],
    features: [
      "Patient files and diagnostic logs mapping.",
      "Doctor appointment scheduling engine.",
      "Automated receipt billing and tax calculators.",
      "Secure user permissions for doctors, nurses, and admins."
    ]
  },
  {
    id: 6,
    title: "Time & Attendance Solution",
    category: "dotnet",
    tagline: "Employee check-in logging and shift tracking database.",
    desc: "A software application built using VB and MS SQL Server. Collects biometric card logs, maps shift timing boundaries, and compiles payroll hours.",
    img: "assets/images/project_lowcode_automation.png",
    tags: ["VB", "MSSQL", "Biometrics Link", "Reporting Engine"],
    features: [
      "Biometric card reader data parsing.",
      "Dynamic shift definitions and breaks tracking.",
      "Overtime calculation logs matching labor laws.",
      "Monthly payroll CSV exports compiler."
    ]
  }
];

// Retrieve projects from localStorage or initialize with defaults
function getProjectsData() {
  const stored = localStorage.getItem('rinzad_projects');
  if (!stored) {
    localStorage.setItem('rinzad_projects', JSON.stringify(DEFAULT_PROJECTS));
    return DEFAULT_PROJECTS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return DEFAULT_PROJECTS;
  }
}

function saveProjectsData(data) {
  localStorage.setItem('rinzad_projects', JSON.stringify(data));
}

function renderProjects(filter = "all") {
  const container = document.getElementById('projects-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  const projects = getProjectsData();
  const filtered = filter === "all" 
    ? projects 
    : projects.filter(p => p.category === filter);
  
  filtered.forEach((project, idx) => {
    const card = document.createElement('div');
    card.className = `project-card reveal-on-scroll`;
    card.setAttribute('data-category', project.category);
    
    // Check if we are in CMS rendering view
    const isAdmin = container.classList.contains('cms-editable-list');
    const deleteButton = isAdmin 
      ? `<button class="cms-delete-btn" onclick="deleteProject(${project.id})">✕ Delete</button>` 
      : '';
      
    card.innerHTML = `
      <div class="project-img-container">
        <img src="${project.img || 'assets/images/project_asset_mgmt.png'}" alt="${project.title}">
        <div class="project-img-overlay"></div>
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title} ${deleteButton}</h3>
        <p class="project-desc">${project.tagline}</p>
        <div class="project-tags">
          ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
        </div>
        <div class="project-btn" onclick="openProjectModal(${project.id})">
          Learn More 
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </div>
      </div>
    `;
    
    container.appendChild(card);
  });
}

function openProjectModal(id) {
  const projects = getProjectsData();
  const project = projects.find(p => p.id === id);
  if (!project) return;
  
  const overlay = document.getElementById('project-modal-overlay');
  const body = document.getElementById('modal-content-body');
  const headerImg = document.getElementById('modal-header-image');
  
  if (!overlay || !body || !headerImg) return;
  
  headerImg.src = project.img || 'assets/images/project_asset_mgmt.png';
  headerImg.alt = project.title;
  
  body.innerHTML = `
    <h3 class="modal-title">${project.title}</h3>
    <div class="modal-tech-list">
      ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
    </div>
    <p class="modal-desc">${project.desc}</p>
    <div class="modal-features">
      <h4>Key Deliverables:</h4>
      ${project.features && project.features.length ? project.features.map(f => `
        <div class="modal-feature-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="checkmark"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>${f}</span>
        </div>
      `).join('') : '<p>No specific deliverables listed.</p>'}
    </div>
  `;
  
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const overlay = document.getElementById('project-modal-overlay');
  if (!overlay) return;
  
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function initProjectsManager() {
  renderProjects('all');
  
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      renderProjects(filter);
      
      const newCards = document.querySelectorAll('.project-card');
      newCards.forEach(card => card.classList.add('revealed'));
    });
  });
  
  const overlay = document.getElementById('project-modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeProjectModal();
      }
    });
  }
}

// Global CMS helper to delete a project
window.deleteProject = function(id) {
  const projects = getProjectsData();
  const index = projects.findIndex(p => p.id === id);
  if (index !== -1) {
    projects.splice(index, 1);
    saveProjectsData(projects);
    
    // Re-render project section
    renderProjects('all');
    
    // Update CMS project view if it exists
    if (window.refreshCmsProjectList) {
      window.refreshCmsProjectList();
    }
  }
};

// Bind to window context
window.initProjectsManager = initProjectsManager;
window.getProjectsData = getProjectsData;
window.saveProjectsData = saveProjectsData;
window.renderProjects = renderProjects;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
