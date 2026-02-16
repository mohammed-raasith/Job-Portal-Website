// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Toggle Mobile Menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active'); // Optional: Animate hamburger
    });
}

// Close mobile menu when a link is clicked
if (navLinks) {
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });
}

// Data Initialization
const SAMPLE_JOBS = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "TechCorp",
        location: "Remote",
        type: "Full-time",
        description: "We are looking for a skilled React developer..."
    },
    {
        id: 2,
        title: "UX Designer",
        company: "Creative Studio",
        location: "New York, USA",
        type: "Part-time",
        description: "Join our design team to create beautiful interfaces..."
    },
    {
        id: 3,
        title: "Backend Engineer",
        company: "DataSystems",
        location: "London, UK",
        type: "Full-time",
        description: "Experience with Node.js and Python required..."
    },
    {
      id: 4,
      title: "Content Writer",
      company: "Blogify",
      location: "Remote",
      type: "Contract",
      description: "Write engaging content for our tech blog..."
    }
];

// Initialize Jobs in LocalStorage if empty
function initializeJobs() {
    if (!localStorage.getItem('jobs')) {
        localStorage.setItem('jobs', JSON.stringify(SAMPLE_JOBS));
    }
}

// Initialize Users if empty (Optional, but good practice)
function initializeUsers() {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
  }
}

// Run initialization
initializeJobs();
initializeUsers();

// Helper: Get Current User
function getCurrentUser() {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
}

// Helper: Logout
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

// Update UI based on Auth State (Call this on every page load)
function updateAuthUI() {
  const authLink = document.getElementById('auth-link');
  const user = getCurrentUser();
  
  if (authLink) {
    if (user) {
      authLink.innerHTML = `<a href="#" onclick="logout()">Logout (${user.name})</a>`;
      // We need to attach the event listener or use inline onclick carefully.
      // Since innerHTML removes listeners, we'll just set href to # and handle click.
      const logoutBtn = authLink.querySelector('a');
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
      });
    } else {
      authLink.innerHTML = `<a href="login.html" class="btn btn-primary">Login / Register</a>`;
      // Adjust class if needed, or keep it simple link
      // Actually, let's keep it as a nav item style
      authLink.innerHTML = `<a href="login.html">Login / Register</a>`;
    }
  }
}

// Highlight Active Link
function highlightActiveLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });
}

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
    highlightActiveLink();
});
