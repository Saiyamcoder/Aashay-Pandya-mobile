// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('animated');
      }, parseInt(delay));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

// ===== FAQ ACCORDION =====
document.querySelectorAll('.FAQ-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.FAQ-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ===== CONTACT / FEEDBACK FORM =====
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Feedback Submitted! ✓';
    btn.style.background = 'linear-gradient(135deg, #2a9d5c, #38b87a)';
    setTimeout(() => {
      btn.textContent = 'Submit Feedback';
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}

// ===== APPOINTMENT FORM =====
const appForm = document.getElementById('makeAppointmentForm');
if (appForm) {
  appForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = appForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    // Loading state
    btn.innerHTML = 'Processing...';
    btn.style.opacity = '0.8';

    // Success state
    setTimeout(() => {
      btn.style.opacity = '1';
      btn.classList.add('btn-success-anim');
      btn.innerHTML = '✓ Appointment Confirmed!';

      // Reset after 4 seconds
      setTimeout(() => {
        btn.classList.remove('btn-success-anim');
        btn.innerHTML = originalText;
        appForm.reset();
      }, 4000);
    }, 1200);
  });
}

// ===== SMOOTH COUNTER ANIMATION =====
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target + '+'; clearInterval(timer); }
    else { el.textContent = Math.floor(start) + '+'; }
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
const statsObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const raw = entry.target.textContent.replace(/\D/g, '');
      animateCounter(entry.target, parseInt(raw));
      statsObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => statsObs.observe(el));

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) current = section.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--teal)' : '';
  });
});

// ===== FEEDBACK MODAL LOGIC =====
const feedbackModal = document.getElementById('feedbackModal');
const floatingFeedbackBtn = document.getElementById('floatingFeedbackBtn');
const openFeedbackModal = document.getElementById('openFeedbackModal');
const closeFeedbackModal = document.getElementById('closeFeedbackModal');

function openModal(e) {
  if (e) e.preventDefault();
  if (feedbackModal) feedbackModal.classList.add('show');
}

function closeModal() {
  if (feedbackModal) feedbackModal.classList.remove('show');
}

if (floatingFeedbackBtn) floatingFeedbackBtn.addEventListener('click', openModal);
if (openFeedbackModal) openFeedbackModal.addEventListener('click', openModal);
if (closeFeedbackModal) closeFeedbackModal.addEventListener('click', closeModal);

// Close modal when clicking outside
if (feedbackModal) {
  feedbackModal.addEventListener('click', (e) => {
    if (e.target === feedbackModal) closeModal();
  });
}

// Show floating feedback button only when footer is reached
const footer = document.querySelector('footer');
if (footer && floatingFeedbackBtn) {
  const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        floatingFeedbackBtn.classList.add('show-btn');
      } else {
        floatingFeedbackBtn.classList.remove('show-btn');
      }
    });
  }, { threshold: 0.1 }); // Trigger when 10% of footer is visible

  footerObserver.observe(footer);
}
