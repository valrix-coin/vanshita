// ========================================
// Vanshita Parekh Portfolio - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  
  // === Navigation ===
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !expanded);
      navMenu.classList.toggle('active');
    });
  }
  
  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    });
  });
  
  // Active navigation highlighting
  const sections = document.querySelectorAll('section[id]');
  
  function highlightNav() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      
      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  }
  
  window.addEventListener('scroll', highlightNav);
  
  // Scroll progress indicator
  const scrollProgress = document.querySelector('.scroll-progress');
  
  function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    if (scrollProgress) scrollProgress.style.width = scrolled + '%';
  }
  
  window.addEventListener('scroll', updateScrollProgress);
  
  // === Reveal Animations ===
  const revealCards = document.querySelectorAll('.reveal-card');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealCards.forEach(card => revealObserver.observe(card));
  
  // === Modal Functionality ===
  const modal = document.getElementById('project-modal');
  const modalClose = modal?.querySelector('.modal-close');
  const modalBackdrop = modal?.querySelector('.modal-backdrop');
  
  const projectData = {
    'oye-kake': {
      image: 'assets/images/projects/oye-kake.svg',
      category: 'Social Media',
      title: 'Oye Kake',
      role: 'Content Strategy & Production',
      industry: 'Food & Beverage',
      objective: 'Build brand awareness through consistent social media presence and influencer partnerships.',
      approach: 'Developed a content calendar aligned with brand voice, coordinated regular photoshoots, and partnered with micro-influencers.',
      contribution: 'Managed end-to-end content planning, production coordination, and influencer marketing initiatives.'
    },
    'kerala-quarters': {
      image: 'assets/images/projects/kerala-quarters.svg',
      category: 'Brand Launch',
      title: 'Kerala Quarters',
      role: 'Launch Campaign Support',
      industry: 'Hospitality',
      objective: 'Support the successful launch of a new restaurant brand in a competitive market.',
      approach: 'Created teaser content, coordinated launch event coverage, and executed a multi-platform content strategy.',
      contribution: 'Supported launch campaigns through strategic content planning and production coordination.'
    },
    'taftoon': {
      image: 'assets/images/projects/taftoon.svg',
      category: 'Content Strategy',
      title: 'Taftoon',
      role: 'Social Media Execution',
      industry: 'Food & Beverage',
      objective: 'Maintain consistent brand presence and engage target audience through relevant content.',
      approach: 'Executed daily content posts, stories, and reels while maintaining visual consistency.',
      contribution: 'Executed social media content strategy and coordinated creative production.'
    },
    'cirqa-1960': {
      image: 'assets/images/projects/cirqa-1960.svg',
      category: 'Digital Campaign',
      title: 'Cirqa 1960',
      role: 'Content Production',
      industry: 'Hospitality',
      objective: 'Create digital content that reflects the brand heritage while appealing to modern audiences.',
      approach: 'Produced visual content blending traditional aesthetics with contemporary social media formats.',
      contribution: 'Managed digital content production while maintaining brand consistency.'
    },
    'jolies': {
      image: 'assets/images/projects/jolies.svg',
      category: 'Creative Strategy',
      title: "Jolie's",
      role: 'Strategy Lead',
      industry: 'Beauty & Lifestyle',
      objective: 'Elevate brand positioning through strategic content and improved client communication.',
      approach: 'Led strategy sessions, developed content pillars, and managed ongoing client servicing.',
      contribution: 'Led content strategy and client servicing for the brand.'
    },
    'ama-stays': {
      image: 'assets/images/projects/ama-stays.svg',
      category: 'Hospitality Marketing',
      title: 'Ama Stays & Trails',
      role: 'Campaign Management',
      industry: 'Hospitality',
      objective: 'Drive bookings and brand awareness through compelling campaign content.',
      approach: 'Planned seasonal campaigns, coordinated property shoots, and created aspirational content.',
      contribution: 'Managed campaign planning and creative production.'
    }
  };
  
  function openModal(projectKey) {
    const data = projectData[projectKey];
    if (!data || !modal) return;
    
    modal.querySelector('.modal-image').src = data.image;
    modal.querySelector('.modal-image').alt = data.title;
    modal.querySelector('.modal-category').textContent = data.category;
    modal.querySelector('.modal-title').textContent = data.title;
    modal.querySelector('.modal-role').textContent = data.role;
    modal.querySelector('.modal-industry').textContent = data.industry;
    modal.querySelector('.modal-objective').textContent = data.objective;
    modal.querySelector('.modal-approach').textContent = data.approach;
    modal.querySelector('.modal-contribution').textContent = data.contribution;
    
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }
  
  function closeModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  
  // Project card clicks
  document.querySelectorAll('.project-card').forEach(card => {
    const handleClick = () => {
      const projectKey = card.getAttribute('data-project');
      openModal(projectKey);
    };
    
    card.addEventListener('click', handleClick);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleClick();
      }
    });
  });
  
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  
  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });
  
  // === Contact Form ===
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(contactForm);
      const name = formData.get('name') || contactForm.querySelector('input[type="text"]').value;
      const email = formData.get('email') || contactForm.querySelector('input[type="email"]').value;
      const message = formData.get('message') || contactForm.querySelector('textarea').value;
      
      // Simple validation
      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
      }
      
      // In production, send to backend
      console.log('Form submitted:', { name, email, message });
      alert('Thank you! Your message has been received. I will get back to you soon.');
      contactForm.reset();
    });
  }
  
  // === Smooth Scroll for Anchor Links ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
});
