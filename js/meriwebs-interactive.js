/* ==========================================================================
   MERIWEBS — Interactive JavaScript (Vanilla ES6)
   Powers: Mini Live Builder Widget, Template Filters, Pricing Toggle, Stats, Toast
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initInteractiveBuilder();
    initTemplateFilters();
    initPricingToggle();
    initStatsCounters();
    initContactForm();
});

/* --------------------------------------------------------------------------
   1. LIVE MINI BUILDER WIDGET
   -------------------------------------------------------------------------- */
function initInteractiveBuilder() {
    const previewFrame = document.getElementById('builderPreviewFrame');
    const previewInner = document.getElementById('previewInner');
    const previewPill = document.getElementById('previewPill');
    const previewHeading = document.getElementById('previewHeading');
    const previewText = document.getElementById('previewText');
    const previewBtn = document.getElementById('previewBtn');
    const aiPromptInput = document.getElementById('aiPromptInput');
    const btnRunAiDemo = document.getElementById('btnRunAiDemo');

    if (!previewFrame || !previewInner) return;

    // Viewport switching (Desktop, Tablet, Mobile)
    const viewportBtns = document.querySelectorAll('.btn-viewport');
    viewportBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewportBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const vp = btn.getAttribute('data-viewport');
            previewFrame.className = `builder-preview-frame viewport-${vp}`;
        });
    });

    // Theme preset switching (Cyber, Glass, Neon, Minimal)
    const presetBtns = document.querySelectorAll('.btn-preset');
    const presetConfig = {
        cyber: {
            pill: 'MERIWEBS TEMPLATE ALPHA',
            heading: 'Design Without Boundaries',
            text: 'Launch beautiful websites with clean HTML5 code, supercharged SEO, and instant global CDN delivery.',
            btnText: 'Explore Interactive Demo'
        },
        glass: {
            pill: 'GLASSMORPHISM 2.0',
            heading: 'Modern Frost Aesthetic',
            text: 'Elevate your SaaS or agency brand with dynamic blur backdrops, glowing borders, and curated dark palettes.',
            btnText: 'View Glass Showcase'
        },
        neon: {
            pill: 'CYBERPUNK NEON GLOW',
            heading: 'Electric Visual Impact',
            text: 'Stand out from generic templates with high-contrast neon gradients, micro-animations, and bold typography.',
            btnText: 'Launch Electric Theme'
        },
        minimal: {
            pill: 'MINIMALIST MONOCHROME',
            heading: 'Pure Content & Clarity',
            text: 'Focus on what matters most with ultra-clean spacing, crisp Swiss typography, and zero visual clutter.',
            btnText: 'Preview Minimal Layout'
        }
    };

    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            presetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const preset = btn.getAttribute('data-preset');

            // Apply preset classes and text
            previewInner.className = `preview-inner preset-${preset}`;
            if (presetConfig[preset]) {
                previewPill.textContent = presetConfig[preset].pill;
                previewHeading.textContent = presetConfig[preset].heading;
                previewText.textContent = presetConfig[preset].text;
                previewBtn.textContent = presetConfig[preset].btnText;
            }
        });
    });

    // AI Typewriter Demo
    if (btnRunAiDemo && aiPromptInput) {
        const prompts = [
            "Generate an AI-powered SaaS hero section for a developer tool...",
            "Create a luxury e-commerce product landing page with dark mode...",
            "Design a creative agency portfolio with glassmorphism cards..."
        ];
        const outputs = [
            {
                pill: "AI GENERATED: SAAS PULSE",
                heading: "Deploy Full-Stack Apps in 3 Seconds",
                text: "Automate CI/CD pipelines, edge caching, and serverless databases with our AI-orchestrated cloud engine.",
                btn: "Start Free Developer Trial"
            },
            {
                pill: "AI GENERATED: LUXESTORE",
                heading: "Handcrafted Elegance for Modern Living",
                text: "Discover our limited-edition titanium timepieces, engineered for precision and styled for distinction.",
                btn: "Shop Exclusive Collection"
            },
            {
                pill: "AI GENERATED: APEX STUDIO",
                heading: "We Craft Iconic Digital Experiences",
                text: "An award-winning brand studio transforming bold ideas into memorable interactive websites.",
                btn: "Request Agency Proposal"
            }
        ];

        let idx = 0;
        btnRunAiDemo.addEventListener('click', () => {
            idx = (idx + 1) % outputs.length;
            const output = outputs[idx];
            aiPromptInput.value = prompts[idx];

            // Subtle bounce animation on canvas
            previewFrame.style.transform = 'scale(0.96)';
            previewFrame.style.opacity = '0.5';

            setTimeout(() => {
                previewPill.textContent = output.pill;
                previewHeading.textContent = output.heading;
                previewText.textContent = output.text;
                previewBtn.textContent = output.btn;
                previewFrame.style.transform = 'scale(1)';
                previewFrame.style.opacity = '1';
            }, 250);
        });
    }
}

/* --------------------------------------------------------------------------
   2. TEMPLATE CATEGORY FILTERING
   -------------------------------------------------------------------------- */
function initTemplateFilters() {
    const filterBtns = document.querySelectorAll('.btn-template-filter');
    const cards = document.querySelectorAll('.template-card-item');

    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });
}

/* --------------------------------------------------------------------------
   3. MONTHLY / ANNUAL PRICING TOGGLE
   -------------------------------------------------------------------------- */
function initPricingToggle() {
    const toggle = document.getElementById('billingToggle');
    const labelMonthly = document.getElementById('labelMonthly');
    const labelAnnual = document.getElementById('labelAnnual');
    const priceElements = document.querySelectorAll('.pricing-price');

    if (!toggle) return;

    toggle.addEventListener('change', () => {
        const isAnnual = toggle.checked;

        if (isAnnual) {
            labelAnnual.classList.add('active');
            labelMonthly.classList.remove('active');
        } else {
            labelMonthly.classList.add('active');
            labelAnnual.classList.remove('active');
        }

        priceElements.forEach(priceEl => {
            const monthlyVal = priceEl.getAttribute('data-monthly');
            const annualVal = priceEl.getAttribute('data-annual');
            const val = isAnnual ? annualVal : monthlyVal;

            priceEl.style.transform = 'scale(1.15)';
            priceEl.style.color = '#38BDF8';
            setTimeout(() => {
                priceEl.textContent = `$${val}`;
                priceEl.style.transform = 'scale(1)';
                priceEl.style.color = '#fff';
            }, 150);
        });
    });

    labelMonthly?.addEventListener('click', () => {
        toggle.checked = false;
        toggle.dispatchEvent(new Event('change'));
    });

    labelAnnual?.addEventListener('click', () => {
        toggle.checked = true;
        toggle.dispatchEvent(new Event('change'));
    });
}

/* --------------------------------------------------------------------------
   4. ANIMATED STATS COUNTERS
   -------------------------------------------------------------------------- */
function initStatsCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    let animated = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                statNumbers.forEach(el => {
                    const target = parseInt(el.getAttribute('data-target'), 10);
                    let current = 0;
                    const increment = Math.ceil(target / 40);
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        el.textContent = current.toLocaleString();
                    }, 30);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

/* --------------------------------------------------------------------------
   5. CONTACT FORM TOAST NOTIFICATION
   -------------------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const toast = document.getElementById('mwToast');
    const toastMessageText = document.getElementById('toastMessageText');

    if (!form || !toast) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const nameVal = nameInput ? nameInput.value.trim() : 'Creator';

        if (toastMessageText) {
            toastMessageText.textContent = `Thanks ${nameVal}! Your Meriwebs Pro trial has been activated. Check ${emailInput?.value} for confirmation.`;
        }

        // Show Toast
        toast.classList.add('show');
        form.reset();

        setTimeout(() => {
            toast.classList.remove('show');
        }, 6000);
    });
}
