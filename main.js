import './style.css';
import confetti from 'canvas-confetti';

// The "HAPPIEST BIRTHDAY ESHAN" text bursts in at 8.0s exactly based on CSS animation.
// We will trigger the confetti from both corners right as that text appears.
const CONFETTI_DELAY_MS = 8100; // Slight delay past the start of the burst animation

const loginOverlay = document.getElementById('login-overlay');
const loginForm = document.getElementById('password-form');
const passwordInput = document.getElementById('password-input');
const errorMessage = document.getElementById('error-msg');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = passwordInput.value;
  
  if (val === 'lavishaeshan<3') {
    // Correct password
    errorMessage.style.display = 'none';
    passwordInput.classList.remove('error');
    
    // Fade out overlay
    loginOverlay.style.opacity = '0';
    setTimeout(() => {
      loginOverlay.style.display = 'none';
      // Kick off CSS animations
      document.body.classList.add('authorized');
      // Trigger precisely 8.1 seconds from THIS moment
      setTimeout(fireConfetti, 8100);
    }, 500);
    
  } else {
    // Error state
    passwordInput.classList.add('error');
    errorMessage.style.display = 'block';
    // Small shake
    loginForm.animate([
      { transform: 'translateX(0)' }, { transform: 'translateX(-5px)' },
      { transform: 'translateX(5px)' }, { transform: 'translateX(-5px)' },
      { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }
    ], { duration: 300 });
  }
});

function fireConfetti() {
  const duration = 4000;
  const end = Date.now() + duration;

  // We want an elegant burst of golden, pastel, and white colors
  const colors = ['#FFE696', '#FF96BB', '#96E6FF', '#FFFFFF'];

  (function frame() {
    // left side burst
    confetti({
      particleCount: 8,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.95 },
      colors: colors,
      zIndex: 100
    });
    // right side burst
    confetti({
      particleCount: 8,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.95 },
      colors: colors,
      zIndex: 100
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
}
