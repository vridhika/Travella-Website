// Navigation scroll effect
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Animate hamburger lines
    const spans = hamburger.querySelectorAll('span');
    if (hamburger.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  // Close mobile menu on nav link click
  document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    
    // Reset hamburger animation
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
  }));
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80; // Adjust for fixed nav height
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Add staggered animation for cards in the same section
      const cards = entry.target.querySelectorAll('.event-card, .about-card, .gallery-card');
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, index * 100);
      });
    }
  });
}, observerOptions);

// Observe elements for fade-in
document.querySelectorAll('section, .destination-deal, .event-card, .gallery-card, .about-card').forEach(element => {
  element.classList.add('fade-in');
  observer.observe(element);
});

// Modal functionality for tropical paradise destinations
const tropicalCard = document.querySelector('[data-destination="tropical"]');
const tropicalModal = document.getElementById('tropical-modal');
const closeModalBtn = document.querySelector('.close-modal');

if (tropicalCard && tropicalModal) {
  tropicalCard.addEventListener('click', () => {
    tropicalModal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Add fade-in animation to modal
    setTimeout(() => {
      tropicalModal.style.opacity = '1';
    }, 10);
  });
}

if (closeModalBtn && tropicalModal) {
  closeModalBtn.addEventListener('click', () => {
    tropicalModal.style.opacity = '0';
    setTimeout(() => {
      tropicalModal.style.display = 'none';
      document.body.style.overflow = 'auto'; // Restore scrolling
    }, 300);
  });
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === tropicalModal) {
    tropicalModal.style.opacity = '0';
    setTimeout(() => {
      tropicalModal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }, 300);
  }
});

// Enhanced keyboard navigation for modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && tropicalModal && tropicalModal.style.display === 'block') {
    closeModalBtn.click();
  }
});

// Contact form submission with enhanced feedback
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const destination = this.querySelector('select').value;
    const message = this.querySelector('textarea').value;
    
    // Simple validation
    if (!name || !email || !destination || !message) {
      alert('Please fill in all fields before submitting.');
      return;
    }
    
    // Simulate form submission
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      alert(`Thank you, ${name}! Our travel experts will contact you at ${email} with recommendations for ${destination}.`);
      this.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
}

// CTA button scroll to destinations with smooth reveal
const ctaButton = document.querySelector('.cta-button');

if (ctaButton) {
  ctaButton.addEventListener('click', function(e) {
    e.preventDefault();
    const destinationsSection = document.querySelector('#destinations');
    if (destinationsSection) {
      const offsetTop = destinationsSection.offsetTop - 80;
      window.scrollTo({ 
        top: offsetTop, 
        behavior: 'smooth' 
      });
      
      // Highlight the destinations section briefly
      setTimeout(() => {
        destinationsSection.style.backgroundColor = 'rgba(0, 102, 204, 0.05)';
        setTimeout(() => {
          destinationsSection.style.backgroundColor = '';
        }, 2000);
      }, 800);
    }
  });
}

// Enhanced card hover animations with 3D effect
document.querySelectorAll('.event-card, .gallery-card, .about-card, .destination-deal').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-8px) rotateX(5deg)';
    this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) rotateX(0deg)';
  });
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
  const heroSection = document.querySelector('.hero-section');
  const heroBackground = document.querySelector('.hero-bg');
  
  if (heroSection && heroBackground) {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    if (scrolled < heroSection.offsetHeight) {
      heroBackground.style.transform = `translateY(${rate}px)`;
    }
  }
  
  // Parallax effect for about section
  const aboutSection = document.querySelector('.about-section');
  const aboutBackground = document.querySelector('.about-bg');
  
  if (aboutSection && aboutBackground) {
    const aboutRect = aboutSection.getBoundingClientRect();
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.3;
    
    if (aboutRect.top < window.innerHeight && aboutRect.bottom > 0) {
      aboutBackground.style.transform = `translateY(${rate}px)`;
    }
  }
});

// Loading animation for images
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('load', function() {
    this.style.opacity = '1';
    this.style.filter = 'blur(0px)';
  });
  
  // Set initial loading state
  img.style.opacity = '0';
  img.style.filter = 'blur(5px)';
  img.style.transition = 'opacity 0.3s ease, filter 0.3s ease';
});

// Navbar active link highlighting
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    
    if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);
window.addEventListener('load', updateActiveNavLink);

// Add click animation to buttons
document.querySelectorAll('button, .btn, .cta-button').forEach(button => {
  button.addEventListener('click', function(e) {
    // Create ripple effect
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// Add CSS for ripple effect dynamically
const style = document.createElement('style');
style.textContent = `
  button, .btn, .cta-button {
    position: relative;
    overflow: hidden;
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .nav-link.active {
    color: #0066cc !important;
    border-bottom-color: #0066cc !important;
  }
`;
document.head.appendChild(style);

// Smooth reveal animation for destination details
const destinationDeals = document.querySelectorAll('.destination-deal');
destinationDeals.forEach((deal, index) => {
  const details = deal.querySelector('.destination-details');
  if (details) {
    details.style.opacity = '0';
    details.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      details.style.transition = 'all 0.6s ease';
      details.style.opacity = '1';
      details.style.transform = 'translateY(0)';
    }, 200 + (index * 100));
  }
});

// Initialize all animations and interactions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Preload critical images
  const criticalImages = [
    'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/e62a7d79-1d90-4e59-8d3d-c2866c376d68.png',
    'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/4b057880-bbde-4dea-9649-4b1741259d65.png'
  ];
  
  criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });
  
  // Add loaded class to body for CSS animations
  document.body.classList.add('loaded');
  
  console.log('🌍 Travella website loaded successfully!');
});

// Error handling for images
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    this.style.opacity = '0.5';
    this.alt = 'Image unavailable';
    console.warn('Failed to load image:', this.src);
  });
});

// Performance optimization: Lazy loading for non-critical images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          observer.unobserve(img);
        }
      }
    });
  });
  
  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}
