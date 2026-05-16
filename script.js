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

// Contact form — Web3Forms
async function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-text');
  btn.textContent = 'Sending...';

  const data = {
    access_key: '8f377138-3893-4d61-bc04-3fe6e4aacedf',
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    subject: document.getElementById('subject').value || 'Portfolio Contact',
    message: document.getElementById('message').value,
  };

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (json.success) {
      document.getElementById('form-success').style.display = 'block';
      document.getElementById('form-success').textContent = 'Message sent! I\'ll get back to you soon.';
      e.target.reset();
      btn.textContent = 'Sent!';
    } else {
      btn.textContent = 'Send Message';
      alert('Something went wrong. Please email me directly at eng.mariadakir@gmail.com');
    }
  } catch {
    btn.textContent = 'Send Message';
    alert('Network error. Please email me directly at eng.mariadakir@gmail.com');
  }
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
