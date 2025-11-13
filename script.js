// ====================================
// RainesDev.ai - Interactive Features
// ====================================

document.addEventListener('DOMContentLoaded', () => {
    initWaitlistForm();
    initScrollAnimations();
    initSmoothScroll();
    initNavButtons();
    initCapabilitiesTabs();
    initAutoTabSwitching();
});

// ====================================
// Waitlist Form Handler
// ====================================

function initWaitlistForm() {
    const form = document.getElementById('waitlistForm');
    const successMessage = document.getElementById('successMessage');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const emailInput = document.getElementById('email');
            const email = emailInput.value.trim();

            if (!isValidEmail(email)) {
                showError('Please enter a valid email address');
                return;
            }

            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Joining...';
            submitBtn.disabled = true;

            try {
                // TODO: Replace with actual API endpoint
                await submitToWaitlist(email);

                // Show success message
                form.style.display = 'none';
                successMessage.classList.add('show');

                // Track conversion (if analytics is set up)
                trackEvent('waitlist_signup', { email });

            } catch (error) {
                console.error('Waitlist submission error:', error);
                showError('Something went wrong. Please try again.');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Submit email to waitlist (placeholder - replace with real API)
async function submitToWaitlist(email) {
    // Simulate API call
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Email submitted to waitlist:', email);
            // Store in localStorage for demo purposes
            const waitlist = JSON.parse(localStorage.getItem('waitlist') || '[]');
            waitlist.push({ email, timestamp: new Date().toISOString() });
            localStorage.setItem('waitlist', JSON.stringify(waitlist));
            resolve();
        }, 1500);
    });

    // UNCOMMENT THIS FOR REAL API INTEGRATION:
    /*
    const response = await fetch('YOUR_API_ENDPOINT', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
    });

    if (!response.ok) {
        throw new Error('Failed to submit email');
    }

    return response.json();
    */
}

// Show error message
function showError(message) {
    // Create or update error message element
    let errorEl = document.querySelector('.form-error');

    if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'form-error';
        errorEl.style.cssText = `
            color: #FF6F61;
            font-size: 14px;
            margin-top: 8px;
            text-align: center;
        `;
        const formGroup = document.querySelector('.form-group');
        formGroup.parentNode.insertBefore(errorEl, formGroup.nextSibling);
    }

    errorEl.textContent = message;

    // Remove error after 5 seconds
    setTimeout(() => {
        errorEl.remove();
    }, 5000);
}

// ====================================
// Smooth Scroll for Navigation
// ====================================

function initSmoothScroll() {
    const buttons = document.querySelectorAll('a[href^="#"]');

    buttons.forEach((button) => {
        button.addEventListener('click', (e) => {
            const href = button.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth',
                });
            }
        });
    });
}

// ====================================
// Navigation Button Handlers
// ====================================

function initNavButtons() {
    const navButton = document.querySelector('.navbar .btn-primary');
    const agentButtons = document.querySelectorAll('.btn-agent-compact');
    const heroCTA = document.querySelectorAll('.hero-cta button');

    // Nav button scrolls to waitlist
    if (navButton) {
        navButton.addEventListener('click', () => {
            scrollToWaitlist();
        });
    }

    // Agent buttons track interest
    agentButtons.forEach((btn) => {
        if (!btn.classList.contains('disabled')) {
            btn.addEventListener('click', () => {
                const card = btn.closest('.agent-card-compact');
                const agentName = card.dataset.agent;
                trackEvent('agent_interest', { agent: agentName });
                scrollToWaitlist();
            });
        }
    });

    // Hero CTA buttons
    heroCTA.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (btn.textContent.includes('Get Started')) {
                scrollToWaitlist();
            } else {
                // Learn more - scroll to agents section
                const agentsSection = document.querySelector('#agents');
                if (agentsSection) {
                    const offsetTop = agentsSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth',
                    });
                }
            }
        });
    });
}

function scrollToWaitlist() {
    const waitlistSection = document.querySelector('.waitlist-section');
    if (waitlistSection) {
        const offsetTop = waitlistSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth',
        });
    }
}

// ====================================
// Analytics Tracking (Optional)
// ====================================

function trackEvent(eventName, properties = {}) {
    // For Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }

    // For other analytics platforms
    if (typeof analytics !== 'undefined') {
        analytics.track(eventName, properties);
    }

    // Console log for debugging
    console.log('Event tracked:', eventName, properties);
}

// ====================================
// Scroll Animations (Intersection Observer)
// ====================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Observe all cards
    const elements = document.querySelectorAll('.agent-card-compact, .benefit-card, .use-case-card');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
        observer.observe(el);
    });
}

// ====================================
// Utility: Debounce Function
// ====================================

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

// ====================================
// Capabilities Tab Switching
// ====================================

let autoSwitchInterval = null;

function initCapabilitiesTabs() {
    const tabs = document.querySelectorAll('.agent-tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Stop auto-switching when user manually clicks
            stopAutoSwitch();

            const tabName = tab.dataset.tab;
            switchToTab(tabName);
        });
    });
}

function switchToTab(tabName) {
    // Update active tab
    document.querySelectorAll('.agent-tab').forEach(t => {
        t.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update active panel
    document.querySelectorAll('.capability-panel').forEach(p => {
        p.classList.remove('active');
    });
    document.querySelector(`[data-panel="${tabName}"]`).classList.add('active');
}

// ====================================
// Auto Tab Switching
// ====================================

function initAutoTabSwitching() {
    const tabs = ['sophia', 'ava', 'maya'];
    let currentIndex = 0;

    // Auto-switch every 8 seconds
    autoSwitchInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % tabs.length;
        switchToTab(tabs[currentIndex]);
    }, 8000);

    // Stop auto-switching when user scrolls to capabilities section and interacts
    const capabilitiesSection = document.querySelector('.capabilities-section');
    if (capabilitiesSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    // Restart auto-switch when section is not visible
                    if (!autoSwitchInterval) {
                        initAutoTabSwitching();
                    }
                }
            });
        }, { threshold: 0.5 });

        observer.observe(capabilitiesSection);
    }
}

function stopAutoSwitch() {
    if (autoSwitchInterval) {
        clearInterval(autoSwitchInterval);
        autoSwitchInterval = null;
    }
}

// ====================================
// Easter Egg: Console Message
// ====================================

console.log('%c👋 Welcome to RainesDev.ai', 'font-size: 20px; font-weight: bold; color: #51FF00;');
console.log('%cInterested in joining our team or learning more about our AI agents?', 'font-size: 14px; color: #9CA3AF;');
console.log('%cReach out to us!', 'font-size: 14px; color: #51FF00;');
