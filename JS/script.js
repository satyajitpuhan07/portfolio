// ============================================
// Footer year
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// Mobile nav toggle
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinksWrap = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navLinksWrap.classList.toggle('open');
  });

  // Close mobile menu after clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navLinksWrap.classList.remove('open');
    });
  });
}

// ============================================
// Terminal typing effect
// ============================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const terminalBody = document.getElementById('terminalBody');

const terminalScript = [
  { type: 'prompt', text: 'intro' },
  { type: 'output', text: 'Satyajit Puhan — Full Stack Developer (MERN · PHP)' },
  { type: 'prompt', text: 'skills' },
  { type: 'output', text: 'Building scalable, responsive web apps.\nReact.js · Node.js · Express.js · MongoDB · PHP · MySQL' },
  { type: 'prompt', text: 'education' },
  { type: 'output', text: 'B.Tech CSE @ Nalanda Institute of Technology (CGPA 8.05)\nOpen to full-stack roles & collaborations.' },
];

function buildLine(html) {
  const line = document.createElement('div');
  line.className = 'terminal-line';
  line.innerHTML = html;
  return line;
}

async function typeText(el, text, speed = 22) {
  for (let i = 0; i < text.length; i++) {
    el.textContent += text[i];
    // eslint-disable-next-line no-await-in-loop
    await new Promise(r => setTimeout(r, speed));
  }
}

async function runTerminal() {
  if (!terminalBody) return;

  // If user prefers reduced motion, render instantly without animation
  if (prefersReducedMotion) {
    terminalScript.forEach(step => {
      if (step.type === 'prompt') {
        terminalBody.appendChild(buildLine(`<span class="terminal-prompt">$</span> ${step.text}`));
      } else {
        terminalBody.appendChild(buildLine(`<span class="terminal-comment">${step.text.replace(/\n/g, '<br>')}</span>`));
      }
    });
    return;
  }

  for (const step of terminalScript) {
    if (step.type === 'prompt') {
      const line = buildLine('<span class="terminal-prompt">$</span> <span class="cmd"></span>');
      terminalBody.appendChild(line);
      const cmdSpan = line.querySelector('.cmd');
      await typeText(cmdSpan, step.text, 28);
      await new Promise(r => setTimeout(r, 220));
    } else {
      const line = buildLine('<span class="terminal-comment"></span>');
      terminalBody.appendChild(line);
      const span = line.querySelector('span');
      // Render output a bit faster, preserving line breaks
      const parts = step.text.split('\n');
      for (let p = 0; p < parts.length; p++) {
        await typeText(span, parts[p], 10);
        if (p < parts.length - 1) span.innerHTML += '<br>';
      }
      await new Promise(r => setTimeout(r, 300));
    }
  }

  // Blinking cursor at the end
  const cursorLine = buildLine('<span class="terminal-prompt">$</span> <span class="terminal-cursor"></span>');
  terminalBody.appendChild(cursorLine);
}

runTerminal();

// ============================================
// Scroll-reveal for sections
// ============================================
const revealTargets = document.querySelectorAll(
  '.about-card, .skill-block, .log-entry, .project-card, .contact-card'
);

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

if (!prefersReducedMotion) {
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
}

// ============================================
// Active nav link on scroll
// ============================================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(sec => navObserver.observe(sec));