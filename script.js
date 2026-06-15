document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       MOBILE NAV MENU
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }

    // Close menu when link clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (mobileToggle) {
                    const icon = mobileToggle.querySelector('i');
                    icon.className = 'fas fa-bars';
                }
            }
        });
    });

    /* ==========================================================================
       SCROLL INDICATORS & ACTIVE LINKS
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const header = document.querySelector('.header');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Sticky Header scroll styling
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }

        // Section highlighting in navigation
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    /* ==========================================================================
       SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       3D PARALLAX TILT EFFECT
       ========================================================================== */
    const tiltElements = document.querySelectorAll('.tilt-element');

    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            
            // Mouse coordinate relative to the element box
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Normalize inputs: map x, y to ranges between -0.5 and 0.5
            const normX = (x / rect.width) - 0.5;
            const normY = (y / rect.height) - 0.5;
            
            // Intensity variable from markup dataset
            const intensity = parseFloat(el.getAttribute('data-tilt-intensity')) || 10;
            
            // Calculate tilt degrees
            const tiltX = -normY * intensity;
            const tiltY = normX * intensity;
            
            // Apply 3D rotation with zoom
            el.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        el.addEventListener('mouseleave', () => {
            // Smoothly reset transformations
            el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            el.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
        });
        
        el.addEventListener('mouseenter', () => {
            // Remove transitions for immediate pointer tracking
            el.style.transition = 'none';
        });
    });

    /* ==========================================================================
       TYPEWRITER EFFECT
       ========================================================================== */
    const typewriterElement = document.getElementById('typewriter');
    const words = ["Software Engineer", "Web & Cloud Enthusiast", "Python Developer", "React Developer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function handleTyping() {
        if (!typewriterElement) return;

        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(handleTyping, typingSpeed);
    }

    // Initialize typing
    if (typewriterElement) {
        setTimeout(handleTyping, 1000);
    }

    /* ==========================================================================
       3D PARTICLES CANVAS BACKGROUND
       ========================================================================== */
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let numParticles = 80;
        let connectionDistance = 110;
        let mouse = { x: null, y: null, radius: 150 };

        // Adjust particle density based on viewport width
        function setParticleCount() {
            if (window.innerWidth < 768) {
                numParticles = 40;
                connectionDistance = 85;
            } else {
                numParticles = 85;
                connectionDistance = 120;
            }
        }

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            setParticleCount();
            initParticles();
        }

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.baseSize = Math.random() * 2 + 1;
                this.size = this.baseSize;
                
                // Direction speeds
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                
                // Depth coordinates for pseudo-3D parallax motion
                this.depth = Math.random() * 0.8 + 0.2; // 0.2 to 1.0
            }

            update() {
                // Apply speed scaled by depth (parallax)
                this.x += this.speedX * this.depth;
                this.y += this.speedY * this.depth;

                // Screen wrapping bounds
                if (this.x < 0) this.x = canvas.width;
                if (this.x > canvas.width) this.x = 0;
                if (this.y < 0) this.y = canvas.height;
                if (this.y > canvas.height) this.y = 0;

                // Mouse interaction / gravity warp
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < mouse.radius) {
                        // Warp/push particles gently based on cursor
                        const force = (mouse.radius - dist) / mouse.radius;
                        // Move slightly toward/away depending on depth
                        this.x -= (dx / dist) * force * 1.5 * this.depth;
                        this.y -= (dy / dist) * force * 1.5 * this.depth;
                        this.size = this.baseSize * (1 + force * 1.2);
                    } else {
                        // Ease size back to normal
                        if (this.size > this.baseSize) {
                            this.size -= 0.05;
                        }
                    }
                } else {
                    if (this.size > this.baseSize) {
                        this.size -= 0.05;
                    }
                }
            }

            draw() {
                // Opacity is mapped to depth (further particles are dimmer)
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 229, 255, ${0.15 + (this.depth * 0.45)})`;
                ctx.shadowBlur = this.depth > 0.7 ? 6 : 0;
                ctx.shadowColor = '#00e5ff';
                ctx.fill();
                ctx.shadowBlur = 0; // reset
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const p1 = particles[i];
                    const p2 = particles[j];
                    
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        // Fade connection line based on proximity and depth average
                        const opacity = (1 - (dist / connectionDistance)) * 0.15 * ((p1.depth + p2.depth) / 2);
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(0, 114, 255, ${opacity})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw radial glow in background center
            const gradient = ctx.createRadialGradient(
                canvas.width / 2, canvas.height / 2, 0,
                canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height)
            );
            gradient.addColorStop(0, '#0a0d26');
            gradient.addColorStop(0.5, '#070913');
            gradient.addColorStop(1, '#04050a');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            drawConnections();
            requestAnimationFrame(animate);
        }

        // Start
        resizeCanvas();
        animate();
    }

    /* ==========================================================================
       CONTACT FORM SUBMIT SIMULATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Visual loading feedback
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending Message <i class="fas fa-spinner fa-spin"></i>';
            
            // Get form details
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Simulate server network ping
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                // Show success
                formFeedback.className = 'form-feedback success';
                formFeedback.textContent = 'Success! Message sent successfully. Redirecting to your mail client...';
                
                // Create mailto link as fallback to launch mail client
                const mailtoLink = `mailto:mothukuriyeswanth@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Hello Yeswanth,\n\n" + message + "\n\nBest regards,\n" + name + "\n" + email)}`;
                
                // Trigger mailto launch after a brief delay
                setTimeout(() => {
                    window.location.href = mailtoLink;
                    contactForm.reset();
                    // Fade feedback out
                    setTimeout(() => {
                        formFeedback.style.display = 'none';
                    }, 5000);
                }, 1000);
                
            }, 1500);
        });
    }
});
