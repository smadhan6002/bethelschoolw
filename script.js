/**
 * BETHEL NURSERY AND PRIMARY SCHOOL - PREMIUM WEBSITE LOGICAL ENGINE
 * Fully client-side responsive interactions & high-performance scroll systems.
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. PAGE LOADER SYSTEM
    const pageLoader = document.getElementById('pageLoader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            pageLoader.classList.add('loaded');
            // Enable animations of the initial viewport
            triggerInitialReveal();
        }, 1200); // Premium visual buffering
    });

    // Fallback if load event fires late
    setTimeout(() => {
        if (!pageLoader.classList.contains('loaded')) {
            pageLoader.classList.add('loaded');
            triggerInitialReveal();
        }
    }, 3500);

    // 2. GLASS STICKY HEADER & ACTIVE NAV SCROLL TRACKING
    const header = document.getElementById('mainHeader');
    
    const handleScroll = () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately to check position

    // 3. RESPONSIVE MOBILE NAVIGATION DRAWER
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerClose = document.getElementById('drawerClose');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    const openDrawer = () => {
        menuToggle.classList.add('active');
        mobileDrawer.classList.add('active');
        mobileDrawer.setAttribute('aria-hidden', 'false');
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
    };

    const closeDrawer = () => {
        menuToggle.classList.remove('active');
        mobileDrawer.classList.remove('active');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = ''; // Unlock scrolling
    };

    menuToggle.addEventListener('click', () => {
        if (mobileDrawer.classList.contains('active')) {
            closeDrawer();
        } else {
            openDrawer();
        }
    });

    drawerClose.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);
    
    // Close drawer when mobile nav links are clicked
    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            setTimeout(closeDrawer, 150);
        });
    });

    // 4. LAYER-BASED ANCHOR SCROLL SYSTEM
    const layerNavigators = document.querySelectorAll('.layer-navigator');
    layerNavigators.forEach(navigator => {
        navigator.addEventListener('click', () => {
            const targetId = navigator.getAttribute('data-target');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 4b. HERO CTA "ADMISSIONS OPEN" SMOOTH SCROLL & REDIRECT
    const heroAdmissionsBtn = document.getElementById('heroAdmissionsBtn');
    if (heroAdmissionsBtn) {
        heroAdmissionsBtn.addEventListener('click', (e) => {
            const targetId = '#contact';
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
                // Update URL hash without causing a jump
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                } else {
                    location.hash = targetId;
                }
            }
        });
    }

    // 5. GLOBAL INTERSECTION OBSERVER FOR SCROLL REVEALS & ACTIVE STATE TRACKING
    const sections = document.querySelectorAll('.story-layer');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileDrawerLinks = document.querySelectorAll('.drawer-link');

    // Section activation callback (highlights current page in nav bar)
    const activeSectionOptions = {
        root: null,
        threshold: 0.25, // Activate when 25% visible
        rootMargin: '0px'
    };

    const activeSectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Highlight desktop links
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });

                // Highlight mobile drawer links
                mobileDrawerLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.style.color = 'var(--color-primary-light)';
                    } else {
                        link.style.color = '';
                    }
                });
            }
        });
    }, activeSectionOptions);

    sections.forEach(section => {
        activeSectionObserver.observe(section);
    });

    // Scroll Fade-in Observers
    const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-stagger > *');
    
    const revealOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px' // Reveal shortly before entry
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                revealObserver.unobserve(entry.target); // Trigger only once
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    const triggerInitialReveal = () => {
        // Find visible reveal elements on hero and reveal them immediately
        const heroElements = document.querySelectorAll('#home .reveal-fade-up, #home .reveal-stagger > *');
        heroElements.forEach(el => {
            el.classList.add('reveal-active');
        });
    };

    // 6. GALLERY REGISTRATION INDEX & DATA SYSTEM
    // Using a structured image asset registry for category filtering and fullscreen dynamic lightbox downloads.
    const galleryData = [
        {
            src: 'assets/gallery-class-1.jpg',
            category: 'classrooms',
            categoryName: 'Classrooms',
            title: 'Interactive Smart Board Drills',
            desc: 'Toddlers learning visual concepts through creative digital educational platforms.'
        },
        {
            src: 'assets/gallery-annual-1.jpg',
            category: 'annual-day',
            categoryName: 'Annual Day',
            title: 'Stage Drama Presentations',
            desc: 'Developing speech clarity, social bravery, and expression skills at our yearly festival.'
        },
        {
            src: 'assets/gallery-sports-1.jpg',
            category: 'sports',
            categoryName: 'Sports Day',
            title: 'Sprint Relays & PE Formations',
            desc: 'Healthy body balance, peer coordination, and early active athletic training.'
        },
        {
            src: 'assets/gallery-celebrations-1.jpg',
            category: 'celebrations',
            categoryName: 'Celebrations',
            title: 'Festival Harmony Programs',
            desc: 'Celebrating cultural unity and family values inside our decorated auditorium.'
        },
        {
            src: 'assets/gallery-class-2.jpg',
            category: 'classrooms',
            categoryName: 'Classrooms',
            title: 'Foundational Phonics & Puzzles',
            desc: 'Tactile primary activities designed to improve child motor logic and cognitive memory.'
        },
        {
            src: 'assets/gallery-cultural-1.jpg',
            category: 'cultural',
            categoryName: 'Cultural Events',
            title: 'Traditional Folk Dancing',
            desc: 'Inspiring young students to value cultural history through traditional dance forms.'
        }
    ];

    // 7. INTERACTIVE GALLERY FILTERING
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.getAttribute('data-filter');
            
            // Toggle active filter button states
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Toggle category elements
            galleryItems.forEach((item, index) => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.remove('hidden');
                    // Trigger tiny delay for grid animations
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.85)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 350);
                }
            });
        });
    });

    // 8. DYNAMIC CINEMATIC LIGHTBOX MODAL WITH SWIPE & KEYBOARD ARROWS
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCat = document.getElementById('lightboxCat');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxDownloadBtn = document.getElementById('lightboxDownloadBtn');
    
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxClose = document.getElementById('lightboxClose');

    let currentPhotoIndex = 0;
    let activeFilteredPhotos = [...galleryData];

    // Render lightbox state
    const updateLightboxImg = (index) => {
        lightboxImg.classList.remove('reveal');
        
        setTimeout(() => {
            const photo = activeFilteredPhotos[index];
            lightboxImg.src = photo.src;
            lightboxCat.textContent = photo.categoryName;
            lightboxTitle.textContent = photo.title;
            lightboxDesc.textContent = photo.desc;
            
            // Set downloadable values
            lightboxDownloadBtn.href = photo.src;
            lightboxDownloadBtn.setAttribute('download', `Bethel_School_${photo.category}_${index + 1}.jpg`);

            setTimeout(() => {
                lightboxImg.classList.add('reveal');
            }, 50);
        }, 200);
    };

    const openLightbox = (imageSrc) => {
        // Determine active filter to limit sliding images to active categories
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        
        if (activeFilter === 'all') {
            activeFilteredPhotos = [...galleryData];
        } else {
            activeFilteredPhotos = galleryData.filter(item => item.category === activeFilter);
        }

        // Match index by source link
        currentPhotoIndex = activeFilteredPhotos.findIndex(item => imageSrc.includes(item.src));
        if (currentPhotoIndex === -1) currentPhotoIndex = 0;

        updateLightboxImg(currentPhotoIndex);
        
        lightboxModal.classList.add('active');
        lightboxModal.focus();
        document.body.style.overflow = 'hidden'; // Keep body static
    };

    const closeLightbox = () => {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = ''; // Unlock scrolling
    };

    const nextLightboxImg = () => {
        currentPhotoIndex = (currentPhotoIndex + 1) % activeFilteredPhotos.length;
        updateLightboxImg(currentPhotoIndex);
    };

    const prevLightboxImg = () => {
        currentPhotoIndex = (currentPhotoIndex - 1 + activeFilteredPhotos.length) % activeFilteredPhotos.length;
        updateLightboxImg(currentPhotoIndex);
    };

    // Attach click events to gallery thumbnails
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('.gallery-thumbnail').getAttribute('src');
            openLightbox(imgSrc);
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', nextLightboxImg);
    lightboxPrev.addEventListener('click', prevLightboxImg);

    // Close on backdrop overlay click (except if clicking UI items)
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.classList.contains('lightbox-stage')) {
            closeLightbox();
        }
    });

    // Keyboard support (arrows and escape)
    window.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        
        if (e.key === 'ArrowRight') {
            nextLightboxImg();
        } else if (e.key === 'ArrowLeft') {
            prevLightboxImg();
        } else if (e.key === 'Escape') {
            closeLightbox();
        }
    });

    // Mobile swipe handlers
    let touchStartX = 0;
    let touchEndX = 0;

    lightboxModal.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxModal.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    const handleSwipe = () => {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            nextLightboxImg(); // Swipe Left -> Next
        }
        if (touchEndX > touchStartX + swipeThreshold) {
            prevLightboxImg(); // Swipe Right -> Prev
        }
    };

    // 9. DIRECT PARENT ENQUIRY FORM LOGIC (VISUAL SUBMISSION feedback)
    const parentEnquiryForm = document.getElementById('parentEnquiryForm');
    const submitFormBtn = document.getElementById('submitFormBtn');
    const formStatus = document.getElementById('formStatus');

    parentEnquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Lock CTA & notify progress
        submitFormBtn.disabled = true;
        const btnText = submitFormBtn.querySelector('span');
        const origText = btnText.textContent;
        btnText.textContent = 'Securing Connection...';

        // Simulate lightweight educational network latency
        setTimeout(() => {
            // Success response
            formStatus.className = 'form-status-msg success';
            formStatus.textContent = '✓ Secure Enquiry Submitted. Elizabeth Joshua will contact you shortly.';
            
            // Reset form details
            parentEnquiryForm.reset();
            
            // Re-enable button
            submitFormBtn.disabled = false;
            btnText.textContent = origText;

            // Clear visual notification after 7 seconds
            setTimeout(() => {
                formStatus.style.opacity = '0';
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.style.opacity = '';
                }, 300);
            }, 7000);
        }, 1800);
    });

/* Swiper carousel replaced by CSS marquee, no JS needed */

    // 10. HIGH-PERFORMANCE AMBIENT CANVAS HERO PARTICLES
    const initCanvasParticles = () => {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '3';
        
        const container = document.getElementById('heroParticles');
        if (!container) return;
        container.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let particles = [];
        const colors = [
            'rgba(251, 191, 36, 0.25)', // Yellow Glow
            'rgba(251, 146, 60, 0.15)',  // Orange Hue
            'rgba(255, 255, 255, 0.15)'  // White Dust
        ];

        const resizeCanvas = () => {
            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 4 + 1;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * -0.5 - 0.1; // Float slowly upwards
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.alpha = Math.random() * 0.7 + 0.3;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Loop particles if off bounds
                if (this.y < 0) {
                    this.y = canvas.height;
                    this.x = Math.random() * canvas.width;
                }
                if (this.x < 0 || this.x > canvas.width) {
                    this.speedX = -this.speedX;
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        const initParticles = () => {
            const count = Math.min(Math.floor(canvas.width / 20), 65); // Cap density on wide screens
            particles = [];
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            animationFrameId = requestAnimationFrame(animate);
        };

        initParticles();
        animate();

        // Regenerate if screen layout switches drastically
        window.addEventListener('resize', () => {
            initParticles();
        });
    };

    initCanvasParticles();

});
