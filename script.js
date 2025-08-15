// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form submission handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Simulate form submission (in a real app, this would send to a server)
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.gallery-item, .feature-item, .contact-item');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Gallery lightbox effect (simple version)
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const overlay = this.querySelector('.gallery-overlay');
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <img src="${img.src}" alt="${img.alt}">
                    <div class="lightbox-info">
                        <h3>${overlay.querySelector('h3').textContent}</h3>
                        <p>${overlay.querySelector('p').textContent}</p>
                    </div>
                    <button class="lightbox-close">&times;</button>
                </div>
            `;
            
            // Add lightbox styles
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            const lightboxContent = lightbox.querySelector('.lightbox-content');
            lightboxContent.style.cssText = `
                position: relative;
                max-width: 90%;
                max-height: 90%;
                background: white;
                border-radius: 12px;
                overflow: hidden;
                transform: scale(0.8);
                transition: transform 0.3s ease;
            `;
            
            const lightboxImg = lightbox.querySelector('img');
            lightboxImg.style.cssText = `
                width: 100%;
                height: auto;
                max-height: 70vh;
                object-fit: cover;
            `;
            
            const lightboxInfo = lightbox.querySelector('.lightbox-info');
            lightboxInfo.style.cssText = `
                padding: 1.5rem;
                text-align: center;
            `;
            
            const closeBtn = lightbox.querySelector('.lightbox-close');
            closeBtn.style.cssText = `
                position: absolute;
                top: 10px;
                right: 15px;
                background: none;
                border: none;
                font-size: 2rem;
                color: #111827;
                cursor: pointer;
                z-index: 10001;
            `;
            
            document.body.appendChild(lightbox);
            
            // Animate in
            setTimeout(() => {
                lightbox.style.opacity = '1';
                lightboxContent.style.transform = 'scale(1)';
            }, 10);
            
            // Close lightbox
            const closeLightbox = () => {
                lightbox.style.opacity = '0';
                lightboxContent.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    document.body.removeChild(lightbox);
                }, 300);
            };
            
            closeBtn.addEventListener('click', closeLightbox);
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
            
            // Close on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    closeLightbox();
                }
            });
        });
    });

    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Tent Hiring Functionality
    const modal = document.getElementById('hiringModal');
    const modalClose = document.querySelector('.modal-close');
    const selectTentBtns = document.querySelectorAll('.select-tent-btn');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const emailBtn = document.getElementById('emailBtn');
    const phoneBtn = document.getElementById('phoneBtn');
    const daysInput = document.getElementById('daysInput');

    let selectedTentType = '';
    let selectedTentPrice = 0;

    // Open modal when tent is selected
    selectTentBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tentCard = this.closest('.tent-card');
            selectedTentType = tentCard.dataset.tentType;
            selectedTentPrice = parseInt(tentCard.dataset.price);
            
            // Update modal content
            document.getElementById('selectedTentName').textContent = selectedTentType;
            document.getElementById('selectedTentPrice').textContent = `KES ${selectedTentPrice.toLocaleString()}/day`;
            
            // Show modal
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal
    modalClose.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // WhatsApp button
    whatsappBtn.addEventListener('click', function() {
        const days = daysInput.value;
        const message = `Hello Hemashe Tents, I would like to hire a ${selectedTentType} for ${days} day(s). Please assist me with booking details.`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/254702248984?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
    });

    // Email button
    emailBtn.addEventListener('click', function() {
        const days = daysInput.value;
        const subject = 'Tent Hiring Request';
        const body = `Hello Hemashe Tents, I would like to hire a ${selectedTentType} for ${days} day(s). Please assist me with booking details.`;
        const mailtoUrl = `mailto:pinakleorgltd@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoUrl, '_blank');
    });

    // Phone button
    phoneBtn.addEventListener('click', function() {
        window.open('tel:+254702248984', '_blank');
    });

    // FAQ Accordion Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // New Tent Orders Functionality
    let currentStep = 1;
    let orderData = {
        tentType: '',
        capacity: '',
        color: ''
    };

    // Tent type selection
    const tentTypeCards = document.querySelectorAll('.tent-type-card');
    tentTypeCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove previous selection
            tentTypeCards.forEach(c => c.classList.remove('selected'));
            // Add selection to current card
            this.classList.add('selected');
            orderData.tentType = this.dataset.tentType;
            
            // Move to next step after a short delay
            setTimeout(() => {
                goToStep(2);
            }, 500);
        });
    });

    // Capacity selection
    const capacityCards = document.querySelectorAll('.capacity-card');
    capacityCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove previous selection
            capacityCards.forEach(c => c.classList.remove('selected'));
            // Add selection to current card
            this.classList.add('selected');
            orderData.capacity = this.dataset.capacity;
            
            // Move to next step after a short delay
            setTimeout(() => {
                goToStep(3);
            }, 500);
        });
    });

    // Color selection
    const colorCards = document.querySelectorAll('.color-card');
    colorCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove previous selection
            colorCards.forEach(c => c.classList.remove('selected'));
            // Add selection to current card
            this.classList.add('selected');
            orderData.color = this.dataset.color;
            
            // Update summary and move to next step after a short delay
            updateOrderSummary();
            setTimeout(() => {
                goToStep(4);
            }, 500);
        });
    });

    // Step navigation function
    window.goToStep = function(step) {
        // Hide all steps
        document.querySelectorAll('.order-step').forEach(s => {
            s.classList.remove('active');
        });
        
        // Show target step
        document.getElementById(`step${step}`).classList.add('active');
        currentStep = step;
        
        // Scroll to top of section
        document.getElementById('new-orders').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    };

    // Update order summary
    function updateOrderSummary() {
        document.getElementById('summaryTentType').textContent = orderData.tentType || '-';
        document.getElementById('summaryCapacity').textContent = orderData.capacity ? `${orderData.capacity} Seater` : '-';
        document.getElementById('summaryColor').textContent = orderData.color || '-';
    }

    // Open order modal
    window.openOrderModal = function() {
        // Update modal content
        document.getElementById('modalTentType').textContent = orderData.tentType || '-';
        document.getElementById('modalCapacity').textContent = orderData.capacity ? `${orderData.capacity} Seater` : '-';
        document.getElementById('modalColor').textContent = orderData.color || '-';
        
        // Show modal
        document.getElementById('orderModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    // Close order modal
    window.closeOrderModal = function() {
        document.getElementById('orderModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    // Order modal contact buttons
    const orderWhatsappBtn = document.getElementById('orderWhatsappBtn');
    const orderEmailBtn = document.getElementById('orderEmailBtn');
    const orderPhoneBtn = document.getElementById('orderPhoneBtn');

    // WhatsApp button for orders
    orderWhatsappBtn.addEventListener('click', function() {
        const message = `Hello Hemashe Tents, I would like to order a new ${orderData.tentType} for ${orderData.capacity} people with ${orderData.color} color options. Please contact me with details.`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/254702248984?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
    });

    // Email button for orders
    orderEmailBtn.addEventListener('click', function() {
        const subject = 'New Tent Order Request';
        const body = `Hello Hemashe Tents, I would like to order a new ${orderData.tentType} for ${orderData.capacity} people with ${orderData.color} color options. Please contact me with details.`;
        const mailtoUrl = `mailto:pinakleorgltd@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoUrl, '_blank');
    });

    // Phone button for orders
    orderPhoneBtn.addEventListener('click', function() {
        window.open('tel:+254702248984', '_blank');
    });

    // Close order modal when clicking outside
    window.addEventListener('click', function(e) {
        const orderModal = document.getElementById('orderModal');
        if (e.target === orderModal) {
            closeOrderModal();
        }
    });

    // Close order modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.getElementById('orderModal').style.display === 'block') {
            closeOrderModal();
        }
    });

    // Live Chat Functionality
    const liveChatBtn = document.getElementById('liveChatBtn');
    const liveChatModal = document.getElementById('liveChatModal');
    const chatCloseBtn = document.getElementById('chatCloseBtn');
    const whatsappChatBtn = document.getElementById('whatsappChatBtn');
    const phoneChatBtn = document.getElementById('phoneChatBtn');
    const emailChatBtn = document.getElementById('emailChatBtn');

    // Open chat modal
    liveChatBtn.addEventListener('click', function() {
        liveChatModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close chat modal
    chatCloseBtn.addEventListener('click', function() {
        liveChatModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close chat modal when clicking outside
    liveChatModal.addEventListener('click', function(e) {
        if (e.target === liveChatModal) {
            liveChatModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Close chat modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && liveChatModal.classList.contains('active')) {
            liveChatModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Chat option buttons
    whatsappChatBtn.addEventListener('click', function() {
        const message = "Hello Hemashe Tents! I'd like to get more information about your tent services.";
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/254702248984?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
        liveChatModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    phoneChatBtn.addEventListener('click', function() {
        window.open('tel:+254702248984', '_blank');
        liveChatModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    emailChatBtn.addEventListener('click', function() {
        const subject = 'Inquiry about Tent Services';
        const body = "Hello Hemashe Tents,\n\nI'm interested in your tent services and would like to get more information.\n\nPlease contact me with details.\n\nThank you!";
        const mailtoUrl = `mailto:pinakleorgltd@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoUrl, '_blank');
        liveChatModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const optimizedScrollHandler = debounce(function() {
    // Add any scroll-based animations here
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);
