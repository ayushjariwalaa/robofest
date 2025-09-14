// Wait for DOM to fully load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initParticleBackground();
    setupMobileMenu();
    setupCountdownTimer();
    setupSmoothScrolling();
    setupContactCards();
    setupNavHighlighting();
});

// Particle background animation
function initParticleBackground() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create particles
    const particles = [];
    const colors = ['#ff00ff', '#00ffff', '#6600ff'];
    const particleCount = 100;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 3 - 1.5;
            this.speedY = Math.random() * 3 - 1.5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
            
            // Add glow effect
            ctx.shadowBlur = 15;
            ctx.shadowColor = this.color;
        }
    }
    
    // Create particle array
    function init() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            // Connect particles with lines
            for (let j = i; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 255, 255, ${1 - distance/100})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                    ctx.closePath();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    init();
    animate();
}

// Mobile menu toggle
function setupMobileMenu() {
    const nav = document.querySelector('nav');
    if (!nav) return;
    
    const menuToggle = document.createElement('button');
    menuToggle.innerHTML = '☰';
    menuToggle.classList.add('menu-toggle');
    document.body.insertBefore(menuToggle, nav);
    
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('nav-open');
        menuToggle.innerHTML = nav.classList.contains('nav-open') ? '✕' : '☰';
    });
    
    // Check if mobile
    if (window.innerWidth < 768) {
        nav.classList.add('nav-collapsed');
    }
    
    window.addEventListener('resize', function() {
        if (window.innerWidth < 768) {
            nav.classList.add('nav-collapsed');
        } else {
            nav.classList.remove('nav-collapsed', 'nav-open');
            menuToggle.innerHTML = '☰';
        }
    });
}

// Countdown timer for the event
function setupCountdownTimer() {
    const countdownContainer = document.querySelector('.countdown-container');
    if (!countdownContainer) return;
    
    function updateCountdown() {
        const eventDate = new Date('September 19, 2025 09:00:00').getTime();
        const now = new Date().getTime();
        const distance = eventDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
        
        if (distance < 0) {
            clearInterval(countdownTimer);
            document.querySelector('.countdown').innerHTML = "<h3>Event is Live Now!</h3>";
        }
    }
    
    // Update countdown every second
    const countdownTimer = setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Interactive contact cards
function setupContactCards() {
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', function() {
            const text = this.innerText;
            // Simple check for phone numbers
            if (text.includes('9') && text.length < 15 && text.match(/\d/g).length >= 10) {
                const phoneNumber = text.match(/\d+/g).join('');
                navigator.clipboard.writeText(phoneNumber)
                    .then(() => {
                        showNotification('Phone number copied to clipboard!');
                    })
                    .catch(err => {
                        console.error('Failed to copy: ', err);
                    });
            }
        });
    });
}

// Show notification
function showNotification(message) {
    // Create notification element if it doesn't exist
    let notification = document.querySelector('.notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.className = 'notification';
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.classList.add('show');
    
    // Hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Active navigation highlighting on scroll
function setupNavHighlighting() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id') || '';
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href.includes(current) && current !== '') {
                link.classList.add('active');
            } else if (current === '' && href === 'index.html') {
                link.classList.add('active');
            }
        });
    });
}

// Form validation (if you add forms later)
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ff0066';
            input.placeholder = 'This field is required!';
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

// Active navigation highlighting on scroll - FIXED VERSION
function setupNavHighlighting() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul a');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    // Function to update active nav link
    function updateActiveNav() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id') || '';
            }
        });
        
        // Remove active class from all links first
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to current page link
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const currentPageLink = document.querySelector(`nav a[href="${currentPage}"]`);
        
        if (currentPageLink) {
            currentPageLink.classList.add('active');
        }
        
        // If we're on homepage, also highlight based on scroll position
        if (currentPage === 'index.html' && current !== '') {
            const sectionLink = document.querySelector(`nav a[href="#${current}"]`);
            if (sectionLink) {
                sectionLink.classList.add('active');
            }
        }
    }
    
    // Run on scroll and on load
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial call
}
// Mobile menu toggle - UPDATED
function setupMobileMenu() {
    const nav = document.querySelector('nav');
    if (!nav) return;
    
    // Only create toggle button for mobile view
    if (window.innerWidth < 768) {
        const menuToggle = document.createElement('button');
        menuToggle.innerHTML = '☰';
        menuToggle.classList.add('menu-toggle');
        document.body.insertBefore(menuToggle, nav);
        
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('nav-open');
            menuToggle.innerHTML = nav.classList.contains('nav-open') ? '✕' : '☰';
        });
        
        nav.classList.add('nav-collapsed');
    }
    
    window.addEventListener('resize', function() {
        const menuToggle = document.querySelector('.menu-toggle');
        
        if (window.innerWidth < 768) {
            if (!menuToggle) {
                const newToggle = document.createElement('button');
                newToggle.innerHTML = '☰';
                newToggle.classList.add('menu-toggle');
                document.body.insertBefore(newToggle, nav);
                
                newToggle.addEventListener('click', function() {
                    nav.classList.toggle('nav-open');
                    newToggle.innerHTML = nav.classList.contains('nav-open') ? '✕' : '☰';
                });
            }
            nav.classList.add('nav-collapsed');
        } else {
            if (menuToggle) {
                menuToggle.remove();
            }
            nav.classList.remove('nav-collapsed', 'nav-open');
        }
    });
}