// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Create floating sparkles
  const hero = document.querySelector('.hero');
  const colors = ['#fbbf24', '#f59e0b', '#ffffff', '#eab308'];

  function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    const size = Math.random() * 10 + 4;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    sparkle.style.borderRadius = '50%';
    sparkle.style.position = 'absolute';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out infinite`;
    sparkle.style.opacity = Math.random() * 0.7 + 0.3;
    hero.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 5000);
  }

  setInterval(createSparkle, 200);

  // Fireworks effect on click
  hero.addEventListener('click', (e) => {
    const colors = ['#fbbf24', '#ef4444', '#22c55e', '#3b82f6', '#ffffff'];
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.classList.add('firework');
      particle.style.position = 'absolute';
      particle.style.left = `${e.clientX}px`;
      particle.style.top = `${e.clientY}px`;
      particle.style.width = '8px';
      particle.style.height = '8px';
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.borderRadius = '50%';
      particle.style.pointerEvents = 'none';
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 100 + 50;
      const duration = Math.random() * 1 + 0.5;
      particle.style.setProperty('--dx', `${Math.cos(angle) * velocity}px`);
      particle.style.setProperty('--dy', `${Math.sin(angle) * velocity}px`);
      particle.style.animation = `burst ${duration}s ease-out forwards`;
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), duration * 1000);
    }
  });

  // Typing effect for hero heading
  const heading = document.querySelector('.hero h1');
  const text = heading.textContent;
  heading.textContent = '';
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      heading.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  }
  typeWriter();
});