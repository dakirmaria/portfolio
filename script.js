// Typewriter effect
const roles = [
  'IT Consultant',
  'Product Strategist',
  'Product Owner',
  'SaaS Builder',
  'UX/UI Designer',
];
let roleIdx = 0, charIdx = 0, deleting = false;
const tw = document.getElementById('typewriter');

function typeWriter() {
  const current = roles[roleIdx];
  if (!deleting) {
    tw.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeWriter, 1800);
      return;
    }
  } else {
    tw.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeWriter, deleting ? 55 : 90);
}
typeWriter();

// Navbar scroll state
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile hamburger
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  navbar.classList.toggle('mobile-open');
});
// Close on nav link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navbar.classList.remove('mobile-open'));
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.about-card, .timeline-card, .skill-category, .project-card, .contact-item, .contact-form'
).forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  observer.observe(el);
});

// Contact form — open mailto
function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const subject = document.getElementById('subject').value || 'Portfolio Contact';
  const message = document.getElementById('message').value;
  const body = `Hi Maria,%0A%0A${encodeURIComponent(message)}%0A%0ABest,%0A${encodeURIComponent(name)}`;
  window.location.href = `mailto:eng.mariadakir@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  document.getElementById('form-success').style.display = 'block';
  document.getElementById('btn-text').textContent = 'Opening Email...';
}

// Active nav link highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--white)' : '';
  });
}, { passive: true });
