document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       MOBILE NAVIGATION
       ========================================================================== */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const isOpen = navMenu.classList.contains('open');
            navToggle.innerHTML = isOpen 
                ? '<i class="fa-solid fa-xmark"></i>' 
                : '<i class="fa-solid fa-bars-staggered"></i>';
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                navToggle.innerHTML = '<i class="fa-solid fa-bars-staggered"></i>';
            });
        });
    }

    // Scroll active link highlight
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 120; // offset header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        // Header glass styling on scroll
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    /* ==========================================================================
       PORTFOLIO / GALLERY FILTERING
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                // Apply a quick scale down before filtering for smoother transition
                item.style.transform = 'scale(0.8)';
                item.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.transform = 'scale(1)';
                            item.style.opacity = '1';
                        }, 50);
                    } else {
                        item.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    /* ==========================================================================
       TESTIMONIAL SLIDER
       ========================================================================== */
    const slider = document.getElementById('testimonialSlider');
    if (slider) {
        const slides = slider.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('#sliderDots .dot');
        const prevBtn = document.getElementById('sliderPrev');
        const nextBtn = document.getElementById('sliderNext');
        let currentSlide = 0;
        let slideInterval;

        const showSlide = (index) => {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            currentSlide = (index + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        };

        const nextSlide = () => {
            showSlide(currentSlide + 1);
        };

        const prevSlide = () => {
            showSlide(currentSlide - 1);
        };

        // Event listeners
        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            resetTimer();
        });
        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            resetTimer();
        });

        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const targetIndex = parseInt(e.target.getAttribute('data-index'));
                showSlide(targetIndex);
                resetTimer();
            });
        });

        // Auto slide timer
        const startTimer = () => {
            slideInterval = setInterval(nextSlide, 6000);
        };

        const resetTimer = () => {
            clearInterval(slideInterval);
            startTimer();
        };

        startTimer();
    }

    /* ==========================================================================
       INTERACTIVE BOOKING WIZARD
       ========================================================================== */
    const bookingForm = document.getElementById('interactiveBookingForm');
    const formSteps = document.querySelectorAll('.form-step');
    const stepIndicators = document.querySelectorAll('.step-indicator');
    const progressBar = document.querySelector('.step-progress-bar');
    const bookingSuccess = document.getElementById('bookingSuccessMessage');
    
    // Quick service selection from services cards
    const bookServiceBtns = document.querySelectorAll('.book-service-btn');
    bookServiceBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const serviceName = btn.getAttribute('data-service');
            const radioInput = document.querySelector(`input[name="selectedService"][value="${serviceName}"]`);
            if (radioInput) {
                radioInput.checked = true;
            }
            // Reset wizard to step 1
            goToStep(1);
        });
    });

    let activeStep = 1;

    const updateWizardProgress = () => {
        // Update indicators
        stepIndicators.forEach((indicator, index) => {
            const stepNum = index + 1;
            indicator.classList.remove('active', 'complete');
            
            if (stepNum === activeStep) {
                indicator.classList.add('active');
            } else if (stepNum < activeStep) {
                indicator.classList.add('complete');
                indicator.innerHTML = '<i class="fa-solid fa-check"></i>';
            } else {
                indicator.innerHTML = stepNum;
            }
        });

        // Update progress bar width
        const totalSteps = formSteps.length;
        const progressWidth = ((activeStep - 1) / (totalSteps - 1)) * 100;
        if (progressBar) {
            progressBar.style.width = `${progressWidth}%`;
        }
    };

    const goToStep = (stepNumber) => {
        formSteps.forEach(step => step.classList.remove('active'));
        const targetStep = document.querySelector(`.form-step[data-step="${stepNumber}"]`);
        if (targetStep) {
            targetStep.classList.add('active');
            activeStep = stepNumber;
            updateWizardProgress();
        }
    };

    // Form inputs validation per step
    const validateStep = (stepNumber) => {
        const currentStepEl = document.querySelector(`.form-step[data-step="${stepNumber}"]`);
        if (!currentStepEl) return true;

        const inputs = currentStepEl.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            // Basic validity check
            if (!input.checkValidity()) {
                input.reportValidity();
                isValid = false;
            }
        });

        return isValid;
    };

    // Navigation buttons inside form
    const nextButtons = document.querySelectorAll('.next-step-btn');
    const prevButtons = document.querySelectorAll('.prev-step-btn');

    nextButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(activeStep)) {
                goToStep(activeStep + 1);
            }
        });
    });

    prevButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            goToStep(activeStep - 1);
        });
    });

    // Form submission
    if (bookingForm && bookingSuccess) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (!validateStep(activeStep)) return;

            // Fetch form data
            const formData = new FormData(bookingForm);
            const data = {
                service: formData.get('selectedService'),
                date: formData.get('bookingDate'),
                time: formData.get('bookingTime'),
                name: formData.get('clientName'),
                phone: formData.get('clientPhone'),
                email: formData.get('clientEmail'),
                notes: formData.get('bookingNotes') || 'None'
            };

            // Format date for better readability (e.g. June 17, 2026)
            const formattedDate = new Date(data.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // Populate success message summary
            document.getElementById('summaryClientName').textContent = data.name;
            document.getElementById('summaryService').textContent = data.service;
            document.getElementById('summaryDate').textContent = formattedDate;
            document.getElementById('summaryTime').textContent = data.time;
            document.getElementById('summaryPhone').textContent = data.phone;

            // Show success, hide form and progress bar
            bookingForm.style.display = 'none';
            document.querySelector('.booking-steps-progress').style.display = 'none';
            bookingSuccess.style.display = 'flex';
        });

        // Reset Booking Form button
        const resetBtn = document.getElementById('resetBookingFormBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                bookingForm.reset();
                bookingForm.style.display = 'block';
                document.querySelector('.booking-steps-progress').style.display = 'flex';
                bookingSuccess.style.display = 'none';
                goToStep(1);
            });
        }
    }

    // Set minimum date picker values to today
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    /* ==========================================================================
       SCROLL-TO-REVEAL ANIMATIONS
       ========================================================================== */
    const animatedElements = document.querySelectorAll('.service-card, .gallery-item, .stat-card, .feature-item, .contact-link-item');
    
    // Set initial state for animated items in JS if they don't have it
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        animatedElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;

            if (elTop < triggerBottom) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once initially in case elements are already visible
});
