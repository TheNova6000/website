
// Cursor following animation with cosmic theme
document.addEventListener('DOMContentLoaded', () => {
    // Create cursor elements
    const cursor = document.createElement('div');
    cursor.className = 'cosmic-cursor';
    document.body.appendChild(cursor);

    const cursorTrail = document.createElement('div');
    cursorTrail.className = 'cosmic-cursor-trail';
    document.body.appendChild(cursorTrail);

    // Create particles container
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'cosmic-particles';
    document.body.appendChild(particlesContainer);

    // Create cosmic bubbles container - insert at beginning of body to be behind everything
    const bubblesContainer = document.createElement('div');
    bubblesContainer.className = 'cosmic-bubbles';
    document.body.insertBefore(bubblesContainer, document.body.firstChild);

    // Create cosmic bubbles
    function createBubbles() {
        const bubbleCount = 30;

        for (let i = 0; i < bubbleCount; i++) {
            const bubble = document.createElement('div');
            bubble.className = 'cosmic-bubble';

            // Random size
            const size = Math.random() * 60 + 20;

            // Random position
            const posX = Math.random() * window.innerWidth;
            const posY = Math.random() * window.innerHeight;

            // Random color - cosmic theme (purple, blue, teal)
            const colors = ['rgba(124, 58, 237, 0.2)', 'rgba(67, 56, 202, 0.2)', 'rgba(34, 211, 238, 0.2)', 'rgba(139, 92, 246, 0.2)', 'rgba(99, 102, 241, 0.2)'];
            const color = colors[Math.floor(Math.random() * colors.length)];

            // Random animation duration
            const duration = Math.random() * 20 + 10;

            // Set styles
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            bubble.style.left = `${posX}px`;
            bubble.style.top = `${posY}px`;
            bubble.style.backgroundColor = color;
            bubble.style.animationDuration = `${duration}s`;

            // Store original position
            bubble.dataset.originalX = posX;
            bubble.dataset.originalY = posY;

            // Add to container
            bubblesContainer.appendChild(bubble);
        }
    }

    // Create cosmic particles
    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cosmic-particle';

        // Random size
        const size = Math.random() * 6 + 2;

        // Random color - cosmic theme (purple, blue, teal)
        const colors = ['#7c3aed', '#4338ca', '#22d3ee', '#8b5cf6', '#6366f1'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        // Random animation duration
        const duration = Math.random() * 1 + 0.5;

        // Random distance
        const distance = Math.random() * 50 + 20;

        // Random angle
        const angle = Math.random() * Math.PI * 2;

        // Set styles
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        particle.style.animationDuration = `${duration}s`;

        // Calculate end position
        const endX = x + Math.cos(angle) * distance;
        const endY = y + Math.sin(angle) * distance;

        // Add to container
        particlesContainer.appendChild(particle);

        // Animate
        setTimeout(() => {
            particle.style.transform = `translate(${endX - x}px, ${endY - y}px) scale(0)`;
            particle.style.opacity = '0';
        }, 10);

        // Remove after animation completes
        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }

    // Mouse move event
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let trailX = 0;
    let trailY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Create particle occasionally
        if (Math.random() > 0.7) {
            createParticle(mouseX, mouseY);
        }

        // Repel bubbles from cursor
        const bubbles = document.querySelectorAll('.cosmic-bubble');
        const repelRadius = 150; // Distance at which bubbles start to react

        bubbles.forEach(bubble => {
            const bubbleRect = bubble.getBoundingClientRect();
            const bubbleX = bubbleRect.left + bubbleRect.width / 2;
            const bubbleY = bubbleRect.top + bubbleRect.height / 2;

            // Calculate distance between cursor and bubble
            const dx = bubbleX - mouseX;
            const dy = bubbleY - mouseY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // If bubble is within repel radius, move it away
            if (distance < repelRadius) {
                // Calculate force (stronger when closer)
                const force = (1 - distance / repelRadius) * 100;

                // Calculate angle from cursor to bubble
                const angle = Math.atan2(dy, dx);

                // Calculate new position (away from cursor)
                const newX = bubbleX + Math.cos(angle) * force;
                const newY = bubbleY + Math.sin(angle) * force;

                // Apply new position
                bubble.style.transform = `translate(${newX - bubbleX}px, ${newY - bubbleY}px)`;
            } else {
                // Return to original position when cursor is far
                const originalX = parseFloat(bubble.dataset.originalX);
                const originalY = parseFloat(bubble.dataset.originalY);
                const bubbleCenterX = bubbleRect.left + bubbleRect.width / 2;
                const bubbleCenterY = bubbleRect.top + bubbleRect.height / 2;

                // Calculate return movement
                const returnX = (originalX - bubbleCenterX) * 0.1;
                const returnY = (originalY - bubbleCenterY) * 0.1;

                // Apply return movement
                bubble.style.transform = `translate(${returnX}px, ${returnY}px)`;
            }
        });
    });

    // Animation loop for cursor
    function animateCursor() {
        // Lerp for smooth following
        const speed = 0.2;
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;

        // Update cursor position
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;

        requestAnimationFrame(animateCursor);
    }

    // Animation loop for trail
    function animateTrail() {
        // Slower lerp for trail
        const speed = 0.1;
        trailX += (mouseX - trailX) * speed;
        trailY += (mouseY - trailY) * speed;

        // Update trail position
        cursorTrail.style.left = `${trailX}px`;
        cursorTrail.style.top = `${trailY}px`;

        requestAnimationFrame(animateTrail);
    }

    // Start animations
    animateCursor();
    animateTrail();

    // Create bubbles
    createBubbles();

    // Add cursor effects on hover
    const interactiveElements = document.querySelectorAll('a, button, .btn, .nav-link, .hobby-card, .achievement-card, .volunteer-card');

    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('cosmic-cursor-hover');
            cursorTrail.classList.add('cosmic-cursor-trail-hover');
        });

        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('cosmic-cursor-hover');
            cursorTrail.classList.remove('cosmic-cursor-trail-hover');
        });
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        // Update bubble positions
        const bubbles = document.querySelectorAll('.cosmic-bubble');
        bubbles.forEach(bubble => {
            // Update original position to stay within new window size
            const originalX = Math.min(parseFloat(bubble.dataset.originalX), window.innerWidth - 100);
            const originalY = Math.min(parseFloat(bubble.dataset.originalY), window.innerHeight - 100);

            bubble.dataset.originalX = originalX;
            bubble.dataset.originalY = originalY;
            bubble.style.left = `${originalX}px`;
            bubble.style.top = `${originalY}px`;
        });
    });

    // Add CSS for cursor elements
    const style = document.createElement('style');
    style.textContent = `
        body {
            cursor: none;
        }

        .cosmic-cursor, .cosmic-cursor-trail {
            position: fixed;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: none;
        }

        .cosmic-cursor {
            background: radial-gradient(circle, rgba(124, 58, 237, 0.8), rgba(67, 56, 202, 0.4));
            box-shadow: 0 0 15px rgba(124, 58, 237, 0.6);
        }

        .cosmic-cursor-hover {
            width: 40px;
            height: 40px;
            background: radial-gradient(circle, rgba(34, 211, 238, 0.8), rgba(124, 58, 237, 0.4));
            box-shadow: 0 0 25px rgba(34, 211, 238, 0.8);
        }

        .cosmic-cursor-trail {
            background: radial-gradient(circle, rgba(124, 58, 237, 0.4), rgba(67, 56, 202, 0.2));
            width: 30px;
            height: 30px;
        }

        .cosmic-cursor-trail-hover {
            width: 50px;
            height: 50px;
            background: radial-gradient(circle, rgba(34, 211, 238, 0.4), rgba(124, 58, 237, 0.2));
        }

        .cosmic-particles {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9998;
        }

        .cosmic-particle {
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
            opacity: 0.8;
            transition: all 1s ease-out;
        }

        .cosmic-bubbles {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
            overflow: hidden;
        }

        .cosmic-bubble {
            position: absolute;
            border-radius: 50%;
            filter: blur(2px);
            transition: transform 0.3s ease-out;
        }

        @media (max-width: 768px) {
            .cosmic-cursor, .cosmic-cursor-trail {
                display: none;
            }
            body {
                cursor: auto;
            }
        }
    `;
    document.head.appendChild(style);
});

