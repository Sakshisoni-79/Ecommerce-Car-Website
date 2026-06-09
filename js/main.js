// Load a reusable HTML component into a placeholder element
async function loadComponent(id, url) {
  try {
    const res = await fetch(url);
    if (res.ok) {
      const html = await res.text();
      const el = document.getElementById(id);
      if (el) {
        el.innerHTML = html;
        if (id === 'navbar-placeholder') initMobileMenu();
      }
    }
  } catch (err) {
    console.warn(`Could not load component: ${url}`, err);
  }
}

// Mobile hamburger menu toggle
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('translate-x-full');
    });
    // Close drawer when clicking any link inside it
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('translate-x-full');
      });
    });
  }
}

// Highlight the active nav link based on current URL
function highlightActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#navbar a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('text-gray-900', 'bg-gray-100', 'font-semibold');
    }
  });
}

// Dynamically load the chatbot on every page (avoids editing every HTML file)
function loadChatbot() {
  // Don't double-load
  if (document.getElementById('tesla-chat-btn')) return;

  // Inject chatbot CSS
  const cssLink = document.createElement('link');
  cssLink.rel = 'stylesheet';
  cssLink.href = 'css/chatbot.css';
  document.head.appendChild(cssLink);

  // Inject chatbot JS
  const script = document.createElement('script');
  script.src = 'js/chatbot.js';
  script.defer = true;
  document.body.appendChild(script);
}

// Bootstrap everything on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  loadComponent('navbar-placeholder', 'components/navbar.html');
  loadComponent('footer-placeholder', 'components/footer.html');

  // Highlight active nav after navbar loads (small delay for fetch)
  setTimeout(highlightActiveNav, 300);

  // Load chatbot on every page automatically
  loadChatbot();
});
