// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');

    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        burger.classList.toggle('active');
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');

                // Animate timeline items
                if (entry.target.classList.contains('timeline-item')) {
                    const timelineItems = document.querySelectorAll('.timeline-item');
                    timelineItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('animate__animated', 'animate__fadeInUp');
                        }, index * 200);
                    });
                }

                // Animate achievement cards
                if (entry.target.classList.contains('achievement-card')) {
                    const achievementCards = document.querySelectorAll('.achievement-card');
                    achievementCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('animate__animated', 'animate__fadeInUp');
                        }, index * 200);
                    });
                }

                // Animate hobby cards
                if (entry.target.classList.contains('hobby-card')) {
                    const hobbyCards = document.querySelectorAll('.hobby-card');
                    hobbyCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('animate__animated', 'animate__fadeInUp');
                        }, index * 200);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            // Here you would normally send the data to a server
            // For now, we'll just show a success message

            // Create success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you for your message! I will get back to you soon.';

            // Insert after form
            contactForm.parentNode.insertBefore(successMessage, contactForm.nextSibling);

            // Reset form
            contactForm.reset();

            // Remove message after 5 seconds
            setTimeout(() => {
                successMessage.style.opacity = '0';
                setTimeout(() => {
                    successMessage.remove();
                }, 500);
            }, 5000);
        });
    }

    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero::before');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });

    // Typing effect for hero title
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const text = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                heroTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }

        // Start typing effect after a short delay
        setTimeout(typeWriter, 1000);
    }

    // Add cosmic particle effect
    function createFloatingElements() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        // Create stars
        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.classList.add('star');

            // Random position
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;

            // Random size
            const size = Math.random() * 3;

            // Random animation duration
            const duration = Math.random() * 5 + 5;

            // Random opacity
            const opacity = Math.random() * 0.8 + 0.2;

            star.style.left = `${posX}%`;
            star.style.top = `${posY}%`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.opacity = opacity;
            star.style.animation = `twinkle ${duration}s infinite ease-in-out`;

            hero.appendChild(star);
        }

        // Create planets
        for (let i = 0; i < 5; i++) {
            const planet = document.createElement('div');
            planet.classList.add('planet');

            // Random position
            const posX = Math.random() * 80 + 10;
            const posY = Math.random() * 80 + 10;

            // Random size
            const size = Math.random() * 40 + 20;

            // Random animation duration
            const duration = Math.random() * 20 + 20;

            planet.style.left = `${posX}%`;
            planet.style.top = `${posY}%`;
            planet.style.width = `${size}px`;
            planet.style.height = `${size}px`;
            planet.style.animation = `float ${duration}s infinite ease-in-out`;

            hero.appendChild(planet);
        }
    }

    // Create floating elements if hero section exists
    createFloatingElements();

    // Add CSS for floating elements
    const style = document.createElement('style');
    style.textContent = `
        .floating-element {
            position: absolute;
            background: rgba(108, 99, 255, 0.1);
            border-radius: 50%;
            z-index: -1;
        }

        @keyframes float {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0.3;
            }
            50% {
                transform: translateY(-20px) translateX(10px);
                opacity: 0.5;
            }
            100% {
                transform: translateY(0) translateX(0);
                opacity: 0.3;
            }
        }

        .success-message {
            background: #4CAF50;
            color: white;
            padding: 15px;
            border-radius: 5px;
            margin-top: 20px;
            display: flex;
            align-items: center;
            animation: fadeIn 0.5s ease;
        }

        .success-message i {
            margin-right: 10px;
            font-size: 1.2rem;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .nav-link.active {
            color: var(--primary-color);
        }
    `;
    document.head.appendChild(style);
});
