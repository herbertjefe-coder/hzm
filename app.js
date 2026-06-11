/* ==========================================================================
   HZM INTERACTIVE LOGIC & MULTI-LANGUAGE ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Translation Dictionary (Simplified and formal vocabulary)
    const translations = {
        es: {
            "nav.start": "[ Inicio ]",
            "nav.services": "[ Servicios ]",
            "nav.process": "[ Proceso ]",
            "nav.configurator": "[ Cotizador ]",
            "nav.cta": "[ Iniciar Proyecto ]",
            "hero.title1": "Creamos y mejoramos tu",
            "hero.title2": "presencia digital.",
            "services.title": "Servicios",
            "services.subtitle": "Ofrecemos soluciones tecnológicas a la medida de tu empresa.",
            "services.web.title": "Desarrollo Web",
            "services.web.desc": "Páginas web rápidas, modernas y adaptadas a cualquier dispositivo con código de calidad.",
            "services.ia.title": "Automatización e IA",
            "services.ia.desc": "Conectamos herramientas de inteligencia artificial y automatizamos tareas repetitivas en tu negocio.",
            "services.strategy.title": "Estrategia Digital",
            "services.strategy.desc": "Analizamos tu sitio actual y creamos un plan para mejorar tus ventas y visitas en buscadores.",
            "services.branding.title": "Diseño y Branding",
            "services.branding.desc": "Diseñamos logotipos, identidad visual y la experiencia de usuario para tu marca.",
            "process.title": "El Proceso",
            "process.subtitle": "Nuestra metodología de trabajo paso a paso.",
            "process.s1.title": "Análisis",
            "process.s1.desc": "Revisamos tu situación actual, tus necesidades y los objetivos de tu proyecto.",
            "process.s2.title": "Diseño",
            "process.s2.desc": "Creamos la estructura visual, la experiencia de usuario y definimos el estilo de tu marca.",
            "process.s3.title": "Desarrollo",
            "process.s3.desc": "Programamos el sitio o sistema usando tecnología moderna, integrando IA si tu proyecto lo requiere.",
            "process.s4.title": "Entrega",
            "process.s4.desc": "Hacemos pruebas finales, optimizamos la velocidad y publicamos el proyecto para que empiece a funcionar.",
            "configurator.title": "Configurar Proyecto",
            "configurator.subtitle": "Elige los servicios que necesitas y tu presupuesto para estimar tu proyecto.",
            "configurator.services_label": "1. Selecciona los servicios que requieres:",
            "configurator.budget_label": "2. Rango de presupuesto estimado (MXN):",
            "configurator.summary_title": "Resumen de Configuración",
            "configurator.summary_selected_services": "Servicios:",
            "configurator.no_services": "Ninguno seleccionado",
            "configurator.summary_est_budget": "Rango Presupuesto:",
            "configurator.no_budget": "No seleccionado",
            "configurator.form_name": "Nombre Completo",
            "configurator.form_email": "Email de Contacto",
            "configurator.form_submit": "[ Enviar Solicitud ]",
            "configurator.form_name_error": "El nombre es requerido",
            "configurator.form_email_error": "Ingresa un correo electrónico válido",
            "configurator.success_title": "¡Solicitud Enviada!",
            "configurator.success_desc": "Recibimos tus datos. Nos pondremos en contacto contigo en menos de 12 horas para revisar tu proyecto.",
            "configurator.success_reset": "[ Configurar Nuevo Proyecto ]",
            "footer.tagline": "Analizamos, Estrategia, Implementamos.",
            "footer.explore": "Explorar",
            "footer.connect": "Conectar",
            "footer.language": "Idioma / Language",
            "footer.rights": "Todos los derechos reservados."
        },
        en: {
            "nav.start": "[ Start ]",
            "nav.services": "[ Services ]",
            "nav.process": "[ Process ]",
            "nav.configurator": "[ Configurator ]",
            "nav.cta": "[ Start Project ]",
            "hero.title1": "We build and improve your",
            "hero.title2": "digital presence.",
            "services.title": "Services",
            "services.subtitle": "We offer tailored technological solutions for your business.",
            "services.web.title": "Web Development",
            "services.web.desc": "Fast, modern websites adapted to any device with quality code.",
            "services.ia.title": "Automation & AI",
            "services.ia.desc": "We connect artificial intelligence tools and automate repetitive tasks in your business.",
            "services.strategy.title": "Digital Strategy",
            "services.strategy.desc": "We analyze your current site and create a plan to improve your sales and search engine visits.",
            "services.branding.title": "Design & Branding",
            "services.branding.desc": "We design logotypes, visual identity, and the user experience for your brand.",
            "process.title": "Our Process",
            "process.subtitle": "Our step-by-step work methodology.",
            "process.s1.title": "Analysis",
            "process.s1.desc": "We review your current situation, your needs, and your project goals.",
            "process.s2.title": "Design",
            "process.s2.desc": "We create the visual structure, the user experience, and define your brand style.",
            "process.s3.title": "Development",
            "process.s3.desc": "We program the site or system using modern technology, integrating AI if your project requires it.",
            "process.s4.title": "Launch",
            "process.s4.desc": "We perform final testing, optimize speed, and publish the project to get it running.",
            "configurator.title": "Configure Project",
            "configurator.subtitle": "Choose the services you need and your budget to estimate your project.",
            "configurator.services_label": "1. Select services you require:",
            "configurator.budget_label": "2. Estimated budget range (MXN):",
            "configurator.summary_title": "Configuration Summary",
            "configurator.summary_selected_services": "Services:",
            "configurator.no_services": "None selected",
            "configurator.summary_est_budget": "Budget Range:",
            "configurator.no_budget": "Not selected",
            "configurator.form_name": "Full Name",
            "configurator.form_email": "Contact Email",
            "configurator.form_submit": "[ Submit Request ]",
            "configurator.form_name_error": "Name is required",
            "configurator.form_email_error": "Please enter a valid email address",
            "configurator.success_title": "Request Submitted!",
            "configurator.success_desc": "We've received your information. We will contact you in less than 12 hours to review your project.",
            "configurator.success_reset": "[ Configure New Project ]",
            "footer.tagline": "Analyze, Strategy, Implement.",
            "footer.explore": "Explore",
            "footer.connect": "Connect",
            "footer.language": "Language / Idioma",
            "footer.rights": "All rights reserved."
        }
    };

    let currentLang = 'es';

    function setLanguage(lang) {
        if (!translations[lang]) return;
        currentLang = lang;
        
        // Find all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        // Form inputs placeholders
        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        if (nameInput) {
            nameInput.placeholder = lang === 'es' ? 'Nombre completo' : 'Full name';
        }
        if (emailInput) {
            emailInput.placeholder = lang === 'es' ? 'correo@empresa.com' : 'email@company.com';
        }

        // Toggle button states in footer
        const btnEs = document.getElementById('lang-es');
        const btnEn = document.getElementById('lang-en');
        if (lang === 'es') {
            btnEs.classList.add('active');
            btnEn.classList.remove('active');
        } else {
            btnEn.classList.add('active');
            btnEs.classList.remove('active');
        }

        // Re-render project estimator summary labels
        updateConfiguratorSummary();
    }

    // Language selector event listeners
    const btnEs = document.getElementById('lang-es');
    const btnEn = document.getElementById('lang-en');
    if (btnEs) btnEs.addEventListener('click', () => setLanguage('es'));
    if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));


    // 2. Responsive Mobile Menu Drawer Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const menuDrawer = document.querySelector('.mobile-menu-drawer');
    const navLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMenu() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navToggle.classList.toggle('active');
        menuDrawer.classList.toggle('active');
        menuDrawer.setAttribute('aria-hidden', isExpanded);
    }

    if (navToggle && menuDrawer) {
        navToggle.addEventListener('click', toggleMenu);
        
        // Close menu drawer when click a mobile link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (menuDrawer.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }


    // 3. Canvas Geometry & Particles Background
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 150 };

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        }

        class Particle {
            constructor(x, y, vx, vy, radius) {
                this.x = x;
                this.y = y;
                this.vx = vx;
                this.vy = vy;
                this.radius = radius;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
                ctx.fillStyle = '#ffffff';
                ctx.fill();
            }

            update() {
                // Bounce on borders
                if (this.x > canvas.width || this.x < 0) this.vx = -this.vx;
                if (this.y > canvas.height || this.y < 0) this.vy = -this.vy;

                this.x += this.vx;
                this.y += this.vy;

                // Mouse interactivity
                if (mouse.x && mouse.y) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        let forceDirectionX = dx / distance;
                        let forceDirectionY = dy / distance;
                        let force = (mouse.radius - distance) / mouse.radius;
                        
                        // Push slightly away
                        this.x -= forceDirectionX * force * 1.5;
                        this.y -= forceDirectionY * force * 1.5;
                    }
                }

                this.draw();
            }
        }

        function initParticles() {
            particles = [];
            // Calibrate particle density based on screen width
            const count = Math.min(Math.floor((canvas.width * canvas.height) / 18000), 75);
            for (let i = 0; i < count; i++) {
                const radius = Math.random() * 1.5 + 0.5;
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height;
                const vx = (Math.random() - 0.5) * 0.4;
                const vy = (Math.random() - 0.5) * 0.4;
                particles.push(new Particle(x, y, vx, vy, radius));
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Render particles
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
            }

            // Connect nearby particles with subtle lines
            for (let a = 0; a < particles.length; a++) {
                for (let b = a + 1; b < particles.length; b++) {
                    let dx = particles[a].x - particles[b].x;
                    let dy = particles[a].y - particles[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 110) {
                        const alpha = (1 - (distance / 110)) * 0.12;
                        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animateParticles);
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animateParticles();
    }


    // 4. Progressive Process Accordion Step Logic
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach(step => {
        const header = step.querySelector('.step-header');
        header.addEventListener('click', () => {
            if (step.classList.contains('active')) {
                step.classList.remove('active');
            } else {
                processSteps.forEach(s => s.classList.remove('active'));
                step.classList.add('active');
            }
        });
    });


    // 5. Interactive Budget Configurator
    const serviceButtons = document.querySelectorAll('#services-tags-container .tag-btn');
    const budgetButtons = document.querySelectorAll('#budget-tags-container .tag-btn');
    const form = document.getElementById('project-form');
    const successScreen = document.getElementById('success-screen');
    const successResetBtn = document.getElementById('success-reset-btn');

    let selectedServices = [];
    let selectedBudget = null;

    // Services selection toggle
    serviceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const serviceKey = btn.getAttribute('data-service');
            
            if (btn.classList.contains('active')) {
                btn.classList.remove('active');
                selectedServices = selectedServices.filter(item => item.id !== serviceKey);
            } else {
                btn.classList.add('active');
                const labelElement = btn.querySelector('[data-i18n]');
                const labelKey = labelElement ? labelElement.getAttribute('data-i18n') : null;
                selectedServices.push({ id: serviceKey, labelKey });
            }
            updateConfiguratorSummary();
        });
    });

    // Budget range radio toggle
    budgetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const budgetKey = btn.getAttribute('data-budget');
            
            if (btn.classList.contains('active')) {
                btn.classList.remove('active');
                selectedBudget = null;
            } else {
                budgetButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const labelText = btn.querySelector('span:not(.tag-status)').textContent;
                selectedBudget = { id: budgetKey, label: labelText };
            }
            updateConfiguratorSummary();
        });
    });

    function updateConfiguratorSummary() {
        const servicesList = document.getElementById('summary-services-list');
        const budgetValue = document.getElementById('summary-budget-value');

        if (!servicesList || !budgetValue) return;

        // 1. Render Services list
        if (selectedServices.length === 0) {
            servicesList.textContent = translations[currentLang]["configurator.no_services"];
        } else {
            const serviceLabels = selectedServices.map(service => {
                if (service.labelKey && translations[currentLang][service.labelKey]) {
                    return translations[currentLang][service.labelKey];
                }
                return service.id.toUpperCase();
            });
            servicesList.textContent = serviceLabels.join(', ');
        }

        // 2. Render Budget Range
        if (!selectedBudget) {
            budgetValue.textContent = translations[currentLang]["configurator.no_budget"];
        } else {
            budgetValue.textContent = selectedBudget.label;
        }
    }

    // Validate email format
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }

    // Form submission simulation & Real connection hooks
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const nameGroup = nameInput.closest('.form-group');
            const emailGroup = emailInput.closest('.form-group');

            let isValid = true;

            // Name validation
            if (!nameInput.value.trim()) {
                nameGroup.classList.add('has-error');
                isValid = false;
            } else {
                nameGroup.classList.remove('has-error');
            }

            // Email validation
            if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
                emailGroup.classList.add('has-error');
                isValid = false;
            } else {
                emailGroup.classList.remove('has-error');
            }

            if (isValid) {
                const payload = {
                    name: nameInput.value,
                    email: emailInput.value,
                    services: selectedServices.map(s => s.id).join(', '),
                    budget: selectedBudget ? selectedBudget.label : 'No seleccionado'
                };

                /* 
                   ===========================================================
                   ¿CÓMO HACER QUE EL FORMULARIO FUNCIONE DE VERDAD?
                   ===========================================================
                   Opción A: Usar Web3Forms (Recomendado para sitios estáticos, gratis y sin código backend).
                     1. Regístrate en https://web3forms.com y te darán una clave (Access Key).
                     2. Coloca esa clave abajo reemplazando 'TU_ACCESS_KEY_DE_WEB3FORMS'
                     3. El formulario enviará los datos directo a tu correo electrónico.

                   Opción B: Cambiar 'API_URL' por tu propio endpoint (un servidor Node, Python, PHP o un webhook de Discord / Slack).
                */
                const API_URL = 'https://api.web3forms.com/submit'; 
                const ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE'; // <-- REEMPLAZA ESTO CON TU CLAVE DE WEB3FORMS

                if (ACCESS_KEY !== 'YOUR_ACCESS_KEY_HERE') {
                    fetch(API_URL, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            access_key: ACCESS_KEY,
                            subject: 'Nueva Cotización Recibida - HZM Agency',
                            from_name: 'Cotizador Web HZM',
                            ...payload
                        })
                    })
                    .then(res => res.json())
                    .then(data => {
                        console.log("Envío exitoso a la API real:", data);
                    })
                    .catch(err => {
                        console.error("Error enviando los datos reales:", err);
                    });
                } else {
                    console.log("Simulación de envío. Para activarlo, ingresa tu clave en app.js:", payload);
                }

                // Desplegar pantalla visual de éxito
                successScreen.classList.add('active');
                successScreen.setAttribute('aria-hidden', 'false');
                form.style.opacity = '0';
                form.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Success Screen resetting logic
    if (successResetBtn) {
        successResetBtn.addEventListener('click', () => {
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            if (nameInput) nameInput.value = '';
            if (emailInput) emailInput.value = '';

            serviceButtons.forEach(btn => btn.classList.remove('active'));
            budgetButtons.forEach(btn => btn.classList.remove('active'));
            selectedServices = [];
            selectedBudget = null;

            updateConfiguratorSummary();

            successScreen.classList.remove('active');
            successScreen.setAttribute('aria-hidden', 'true');
            form.style.opacity = '1';
            form.removeAttribute('aria-hidden');
        });
    }
});
