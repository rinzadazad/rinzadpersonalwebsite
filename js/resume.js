/*
 * Dynamic PDF/Print Resume Generator
 * Reads active localStorage data to generate an A4 print-optimized resume.
 */

window.generateResumePDF = function() {
  // 1. Fetch current active data
  const home = window.getCmsData('home', {
    name: "Rinzad Azad",
    title: "Senior Software Analyst",
    description: "Accomplished Senior Software Developer with 10+ year's experience leading projects by acting as the architect, developer, and programmer analyst."
  });
  
  const contact = window.getCmsData('contact', {
    role: "Senior Software Analyst",
    phone: "+971 567601432",
    email: "azad.rinzad120@gmail.com",
    linkedin: "https://www.linkedin.com/in/rinzad-azad-b0180423/",
    location: "Al Qusais, Dubai, UAE"
  });
  
  const about = window.getCmsData('about', { highlights: [] });
  const journey = window.getCmsData('journey', []);
  const skills = window.getSkillsData ? window.getSkillsData() : {};
  const projects = window.getProjectsData ? window.getProjectsData() : [];

  // 2. Open new window for print format
  const w = window.open('', '_blank');
  if (!w) {
    alert("Please allow popups to generate and view the resume PDF.");
    return;
  }

  // 3. Construct HTML document content
  w.document.write(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Resume - ${home.name}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
    
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #1A202C;
      background: #FFFFFF;
      line-height: 1.5;
      padding: 40px;
      font-size: 10pt;
    }
    
    a {
      color: #2563EB;
      text-decoration: none;
    }
    
    /* Layout Structure */
    .header {
      border-bottom: 2px solid #E2E8F0;
      padding-bottom: 20px;
      margin-bottom: 25px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    
    .header-left h1 {
      font-size: 24pt;
      font-weight: 800;
      color: #0F172A;
      letter-spacing: -0.5px;
      line-height: 1.1;
    }
    
    .header-left h2 {
      font-size: 13pt;
      font-weight: 600;
      color: #2563EB;
      margin-top: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .header-right {
      text-align: right;
      font-size: 9pt;
      color: #4A5568;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    
    .resume-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 30px;
    }
    
    .col-left {
      border-right: 1px solid #EDF2F7;
      padding-right: 25px;
    }
    
    .section-title {
      font-size: 11pt;
      font-weight: 700;
      color: #0F172A;
      border-bottom: 1.5px solid #2563EB;
      padding-bottom: 5px;
      margin-bottom: 15px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .summary-text {
      color: #4A5568;
      font-size: 9.5pt;
      margin-bottom: 25px;
      text-align: justify;
    }
    
    /* Skills styling */
    .skill-cat {
      margin-bottom: 15px;
    }
    
    .skill-cat h4 {
      font-size: 9pt;
      font-weight: 700;
      color: #2D3748;
      margin-bottom: 5px;
    }
    
    .skill-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 15px;
    }
    
    .skill-tag {
      background: #F1F5F9;
      color: #334155;
      font-size: 8pt;
      padding: 3px 8px;
      border-radius: 4px;
      font-weight: 500;
    }
    
    /* Experience & Projects styling */
    .experience-item {
      margin-bottom: 20px;
    }
    
    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 4px;
    }
    
    .exp-title {
      font-weight: 700;
      font-size: 11pt;
      color: #0F172A;
    }
    
    .exp-date {
      font-size: 8.5pt;
      font-weight: 600;
      color: #2563EB;
    }
    
    .exp-company {
      font-size: 9.5pt;
      font-weight: 600;
      color: #4A5568;
      margin-bottom: 6px;
    }
    
    .exp-desc {
      font-size: 9pt;
      color: #4A5568;
      margin-bottom: 8px;
      text-align: justify;
    }
    
    .bullet-list {
      list-style-type: square;
      padding-left: 15px;
      font-size: 8.5pt;
      color: #4A5568;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    
    .project-item {
      margin-bottom: 15px;
    }
    
    .project-title {
      font-weight: 700;
      font-size: 10pt;
      color: #0F172A;
      margin-bottom: 3px;
    }
    
    .project-desc {
      font-size: 8.5pt;
      color: #4A5568;
      margin-bottom: 5px;
    }
    
    .project-tags {
      font-size: 8pt;
      color: #2563EB;
      font-weight: 600;
    }
    
    .education-item {
      margin-bottom: 15px;
    }
    
    .edu-degree {
      font-weight: 700;
      font-size: 9.5pt;
      color: #0F172A;
    }
    
    .edu-school {
      font-size: 8.5pt;
      color: #4A5568;
      font-weight: 500;
    }
    
    .edu-date {
      font-size: 8pt;
      color: #718096;
    }
    
    /* Print optimizations */
    @media print {
      body {
        padding: 0;
      }
      .no-print-btn {
        display: none;
      }
    }
    
    /* Floating print button bar */
    .no-print-btn {
      position: fixed;
      top: 20px;
      right: 20px;
      background: #2563EB;
      color: #FFFFFF;
      padding: 10px 20px;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(37,99,235,0.3);
      font-size: 10pt;
      border: none;
    }
    .no-print-btn:hover {
      background: #1D4ED8;
    }
  </style>
</head>
<body>

  <!-- Floating action button -->
  <button class="no-print-btn" onclick="window.print()">Print / Save PDF</button>

  <div class="header">
    <div class="header-left">
      <h1>${home.name}</h1>
      <h2>${home.title}</h2>
    </div>
    <div class="header-right">
      <span>📍 ${contact.location}</span>
      <span>📞 ${contact.phone}</span>
      <span>✉️ <a href="mailto:${contact.email}">${contact.email}</a></span>
      <span>🔗 <a href="${contact.linkedin}" target="_blank">linkedin.com/in/${contact.linkedin.split('in/')[1] || 'profile'}</a></span>
    </div>
  </div>

  <div class="resume-grid">
    <!-- Left Column: Summary, Skills, Education -->
    <div class="col-left">
      <div class="section-title">Profile Summary</div>
      <div class="summary-text">${home.description}</div>
      
      <div class="section-title">Technical Expertise</div>
      ${Object.keys(skills).map(cat => {
        const catNames = {
          microsoft: "Microsoft Technologies",
          frontend: "Frontend Development",
          lowcode: "Low-Code Development",
          hardware: "Devices & Hardware Integrations",
          databases: "Databases",
          ai: "Methodologies & Automation"
        };
        const list = skills[cat] || [];
        if (list.length === 0) return '';
        return `
          <div class="skill-cat">
            <h4>${catNames[cat] || cat}</h4>
            <div class="skill-list">
              ${list.map(sk => `<span class="skill-tag">${sk.name}</span>`).join('')}
            </div>
          </div>
        `;
      }).join('')}
      
      <div class="section-title" style="margin-top: 25px;">Education</div>
      <div class="education-item">
        <div class="edu-degree">BTech in Computer Science & Engineering</div>
        <div class="edu-school">SCMS School of Engineering & Technology, Angamaly</div>
        <div class="edu-date">2006 - 2010</div>
      </div>
      <div class="education-item">
        <div class="edu-degree">Higher Secondary in Computer Science</div>
        <div class="edu-school">Kerala State Board, Cochin</div>
        <div class="edu-date">2003 - 2005</div>
      </div>
    </div>
    
    <!-- Right Column: Experience, Key Projects -->
    <div class="col-right">
      <div class="section-title">Professional Journey</div>
      ${journey.map(job => `
        <div class="experience-item">
          <div class="exp-header">
            <span class="exp-title">${job.title}</span>
            <span class="exp-date">${job.date}</span>
          </div>
          <div class="exp-company">${job.company}</div>
          <div class="exp-desc">${job.desc}</div>
          ${job.responsibilities && job.responsibilities.length ? `
            <ul class="bullet-list">
              ${job.responsibilities.map(r => `<li>${r}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `).join('')}
      
      <div class="section-title" style="margin-top: 25px;">Core Solutions Built</div>
      ${projects.map(proj => `
        <div class="project-item">
          <div class="project-title">${proj.title}</div>
          <div class="project-desc">${proj.tagline}</div>
          <div class="project-tags">Tech stack: ${proj.tags.join(', ')}</div>
        </div>
      `).join('')}
    </div>
  </div>

</body>
</html>
  `);
  
  w.document.close();
  // Auto-launch browser printing after a short rendering buffer
  setTimeout(() => {
    w.print();
  }, 500);
};
