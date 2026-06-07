/*
 * Contact Form Validation & Submission Logic
 */

function validateField(input, validationFn) {
  const group = input.closest('.form-group');
  if (!group) return false;
  
  const isValid = validationFn(input.value.trim());
  
  if (isValid) {
    group.classList.remove('has-error');
    group.classList.add('has-success');
  } else {
    group.classList.remove('has-success');
    group.classList.add('has-error');
  }
  
  return isValid;
}

function initContactManager() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const companyInput = document.getElementById('form-company');
  const messageInput = document.getElementById('form-message');
  const submitBtn = form.querySelector('button[type="submit"]');
  const statusAlert = document.getElementById('form-status');
  
  // Validation Rules
  const rules = {
    name: (val) => val.length >= 2,
    email: (val) => {
      const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return regex.test(val);
    },
    company: (val) => val.length >= 1, // Optional or required? Let's require it as it's an enterprise contact form
    message: (val) => val.length >= 10
  };
  
  // Event listeners for inline validation
  nameInput.addEventListener('input', () => validateField(nameInput, rules.name));
  emailInput.addEventListener('input', () => validateField(emailInput, rules.email));
  companyInput.addEventListener('input', () => validateField(companyInput, rules.company));
  messageInput.addEventListener('input', () => validateField(messageInput, rules.message));
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateField(nameInput, rules.name);
    const isEmailValid = validateField(emailInput, rules.email);
    const isCompanyValid = validateField(companyInput, rules.company);
    const isMessageValid = validateField(messageInput, rules.message);
    
    if (!isNameValid || !isEmailValid || !isCompanyValid || !isMessageValid) {
      statusAlert.className = "form-status-alert error";
      statusAlert.textContent = "Please correct the highlighted fields before sending.";
      return;
    }
    
    // Form is valid - initiate simulated submit
    submitBtn.disabled = true;
    const origBtnText = submitBtn.textContent;
    submitBtn.textContent = "Sending Message...";
    statusAlert.style.display = "none";
    
    // Simulate API request (1.5 seconds delay)
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = origBtnText;
      
      // Success response
      statusAlert.className = "form-status-alert success";
      statusAlert.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been sent successfully. I will get back to you shortly.`;
      
      // Reset form
      form.reset();
      
      // Remove success visual states
      const groups = form.querySelectorAll('.form-group');
      groups.forEach(g => g.classList.remove('has-success'));
      
      // Fade status alert after 6 seconds
      setTimeout(() => {
        statusAlert.style.display = "none";
      }, 6000);
      
    }, 1500);
  });
}

// Bind to window context
window.initContactManager = initContactManager;
