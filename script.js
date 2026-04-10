// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Form Validation for Login Form
const loginForm = document.querySelector('.auth-form');
if (loginForm && window.location.pathname.includes('login')) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    
    const email = this.querySelector('input[type="email"]').value.trim();
    const password = this.querySelector('input[type="password"]').value.trim();
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }
    
    // Password validation
    if (password.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }
    
    alert('Login successful!');
    // Here you would normally send data to a server
    this.reset();
  });
}

// Form Validation for Signup Form
if (loginForm && window.location.pathname.includes('Signup')) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    
    const firstName = this.querySelector('input[placeholder="John"]').value.trim();
    const lastName = this.querySelector('input[placeholder="Doe"]').value.trim();
    const email = this.querySelector('input[type="email"]').value.trim();
    const password = this.querySelector('input[type="password"]').value.trim();
    const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value.trim();
    const checkbox = this.querySelector('input[type="checkbox"]').checked;
    
    // Validation checks
    if (!firstName) {
      alert('Please enter your first name');
      return;
    }
    
    if (!lastName) {
      alert('Please enter your last name');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }
    
    if (password.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }
    
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    if (!checkbox) {
      alert('Please agree to the Terms of Service and Privacy Policy');
      return;
    }
    
    alert('Account created successfully!');
    this.reset();
  });
}

// Search functionality
const searchButton = document.querySelector('.btn-find');
if (searchButton) {
  searchButton.addEventListener('click', function () {
    const searchInput = document.querySelector('.search-bar input');
    const query = searchInput.value.trim();
    
    if (!query) {
      alert('Please enter a search term');
      return;
    }
    
    alert(`Searching for: "${query}"`);
    // Here you would normally perform a search
  });
}

// Add Enter key support for search
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
  searchInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      document.querySelector('.btn-find').click();
    }
  });
}

// Interactive navigation - highlight active link
const currentPage = window.location.pathname.split('/').pop() || 'hello.html';
document.querySelectorAll('.nav-links a, .auth-buttons a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage) {
    link.style.fontWeight = 'bold';
    link.style.color = '#4a90e2';
  }
});

// Smooth page transitions
window.addEventListener('load', function () {
  document.body.style.opacity = '1';
});

// Google button click handler
const googleButton = document.querySelector('.btn-google');
if (googleButton) {
  googleButton.addEventListener('click', function (e) {
    e.preventDefault();
    alert('Google authentication coming soon!');
  });
}

// Add animation to cards on scroll (if visible)
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease-out';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all category cards
document.querySelectorAll('.category-card, .service-card').forEach(card => {
  observer.observe(card);
});

// ====================== PROFILE PAGE FUNCTIONALITY ======================

// Profile action buttons
const contactHireBtn = document.querySelector('.btn-action-primary');
if (contactHireBtn) {
  contactHireBtn.addEventListener('click', function () {
    alert('Sending contact request...\nA message will be sent to the freelancer!');
  });
}

const viewPortfolioBtn = document.querySelector('.btn-action-secondary');
if (viewPortfolioBtn) {
  viewPortfolioBtn.addEventListener('click', function () {
    alert('Opening full portfolio...');
  });
}

// Portfolio items hover effect
document.querySelectorAll('.portfolio-item').forEach(item => {
  item.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-8px)';
  });
  item.addEventListener('mouseleave', function () {
    this.style.transform = 'translateY(0)';
  });
});

// Animate skill bars on page load
const skillBars = document.querySelectorAll('.skill-bar');
window.addEventListener('load', function () {
  skillBars.forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.transition = 'width 1s ease-out';
      bar.style.width = width;
    }, 100);
  });
});

// Review helpful tags interaction
document.querySelectorAll('.helpful-tag').forEach(tag => {
  tag.style.cursor = 'pointer';
  tag.addEventListener('click', function (e) {
    e.stopPropagation();
    if (!this.classList.contains('active')) {
      this.classList.add('active');
      this.style.background = '#00B4FF';
      this.style.color = 'white';
    }
  });
});

// Social link interactions
document.querySelectorAll('.social-link').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    alert('Redirecting to: ' + this.textContent);
  });
});
