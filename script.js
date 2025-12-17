// ========================================
// Kilangi Jewellery - Pure JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation
  initMobileNav();
  
  // Header Scroll Effect
  initHeaderScroll();
  
  // Category Tabs
  initCategoryTabs();
  
  // Carousel
  initCarousel();
  
  // Wishlist Buttons
  initWishlistButtons();
  
  // Search Functionality
  initSearch();
  
  // Smooth Scroll
  initSmoothScroll();
});

// Mobile Navigation
function initMobileNav() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeNavBtn = document.getElementById('closeNavBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  
  if (!mobileMenuBtn || !mobileNav) return;
  
  function openNav() {
    mobileNav.classList.add('active');
    mobileNavOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  function closeNav() {
    mobileNav.classList.remove('active');
    mobileNavOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  mobileMenuBtn.addEventListener('click', openNav);
  closeNavBtn.addEventListener('click', closeNav);
  mobileNavOverlay.addEventListener('click', closeNav);
  
  // Close on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
      closeNav();
    }
  });
  
  // Close on link click
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-list a');
  mobileNavLinks.forEach(function(link) {
    link.addEventListener('click', closeNav);
  });
}

// Header Scroll Effect
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  
  let lastScrollY = window.scrollY;
  
  function handleScroll() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScrollY = currentScrollY;
  }
  
  window.addEventListener('scroll', handleScroll, { passive: true });
}

// Category Tabs
function initCategoryTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  
  if (tabButtons.length === 0) return;
  
  tabButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      // Remove active class from all buttons
      tabButtons.forEach(function(b) {
        b.classList.remove('active');
      });
      
      // Add active class to clicked button
      this.classList.add('active');
      
      // Get category
      const category = this.getAttribute('data-category');
      console.log('Category selected:', category);
      
      // Here you would filter products based on category
      // For now, we just log the selection
    });
  });
}

// Carousel
function initCarousel() {
  const carousel = document.getElementById('recentCarousel');
  const prevBtn = document.getElementById('recentPrev');
  const nextBtn = document.getElementById('recentNext');
  
  if (!carousel || !prevBtn || !nextBtn) return;
  
  let scrollAmount = 0;
  const cardWidth = 280;
  
  function getMaxScroll() {
    return carousel.scrollWidth - carousel.clientWidth;
  }
  
  prevBtn.addEventListener('click', function() {
    scrollAmount = Math.max(0, scrollAmount - cardWidth);
    carousel.scrollTo({
      left: scrollAmount,
      behavior: 'smooth'
    });
    updateButtonStates();
  });
  
  nextBtn.addEventListener('click', function() {
    scrollAmount = Math.min(getMaxScroll(), scrollAmount + cardWidth);
    carousel.scrollTo({
      left: scrollAmount,
      behavior: 'smooth'
    });
    updateButtonStates();
  });
  
  function updateButtonStates() {
    prevBtn.style.opacity = scrollAmount <= 0 ? '0.5' : '1';
    nextBtn.style.opacity = scrollAmount >= getMaxScroll() ? '0.5' : '1';
  }
  
  // Initialize button states
  updateButtonStates();
  
  // Update on resize
  window.addEventListener('resize', updateButtonStates);
}

// Wishlist Buttons
function initWishlistButtons() {
  const wishlistBtns = document.querySelectorAll('.wishlist-btn');
  
  wishlistBtns.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      this.classList.toggle('active');
      
      const svg = this.querySelector('svg');
      if (this.classList.contains('active')) {
        svg.style.fill = 'currentColor';
        console.log('Added to wishlist');
      } else {
        svg.style.fill = 'none';
        console.log('Removed from wishlist');
      }
    });
  });
}

// Search Functionality
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  
  if (!searchInput) return;
  
  let debounceTimer;
  
  searchInput.addEventListener('input', function(e) {
    clearTimeout(debounceTimer);
    
    debounceTimer = setTimeout(function() {
      const query = e.target.value.trim();
      
      if (query.length > 2) {
        console.log('Searching for:', query);
        // Here you would implement actual search functionality
        // For now, we just log the search query
      }
    }, 300);
  });
  
  searchInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const query = this.value.trim();
      if (query) {
        console.log('Search submitted:', query);
        // Handle search submission
      }
    }
  });
}

// Smooth Scroll
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(function(link) {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === '#') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        const headerHeight = document.getElementById('header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Intersection Observer for animations
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  const animateElements = document.querySelectorAll('.product-card, .gift-card, .testimonial-card');
  animateElements.forEach(function(el) {
    observer.observe(el);
  });
}

// Initialize scroll animations after a short delay
setTimeout(initScrollAnimations, 100);
