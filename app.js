document.addEventListener('DOMContentLoaded', () => {
    // 1. Data Initialization & Storage
    const defaultSettings = {
        whatsappNumber: '966500000000',
        phone: '0500000000',
        location: 'المملكة العربية السعودية، الرياض وكافة ضواحيها'
    };

    const defaultTestimonials = [
        { name: 'أبو فهد - الرياض', rating: 5, text: 'عمل متقن وتنسيق رائع للألوان. التزام تام بالمواعيد ونظافة تامة بعد الانتهاء من العمل. أنصح بالتعامل معه وبشدة!' },
        { name: 'م/ خالد العتيبي', rating: 5, text: 'تعاملنا مع المؤسسة لتشطيب فيلا كاملة جبس بورد ودهانات داخلية وخارجية، الشغل احترافي للغاية وبسعر منافس.' },
        { name: 'أبو محمد - الدرعية', rating: 5, text: 'أفضل مقاول نقاشة تعاملت معه، دقة في التفاصيل وأخلاق عالية في التعامل والالتزام التام بالوقت.' },
        { name: 'شركة ركاز للمقاولات', rating: 5, text: 'شريك رائع لتنفيذ الدهانات والتشطيبات لمشاريعنا. جودة وضمان حقيقي وسرعة إنجاز.' }
    ];

    const defaultPortfolio = [
        { id: 1, title: 'تشطيب صالة بألوان مودرن', category: 'painting', img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600', desc: 'دهانات ناعمة وتنسيق عصري للألوان' },
        { id: 2, title: 'جبس بورد أسقف كلاسيك مع إضاءة', category: 'decor', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600', desc: 'ديكور أسقف مميز متناسق مع الإضاءة المخفية' },
        { id: 3, title: 'واجهة فيلا دهان بروفايل خارجي', category: 'exterior', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=600', desc: 'دهانات خارجية مقاومة للعوامل الجوية والرطوبة' },
        { id: 4, title: 'ديكور بديل الرخام وبديل الخشب', category: 'decor', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600', desc: 'تصميم جدار شاشة مميز بالخامات الحديثة' },
        { id: 5, title: 'دهانات غرف نوم بألوان هادئة', category: 'painting', img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=600', desc: 'دهان قطيفة ناعم بتفاصيل دافئة' },
        { id: 6, title: 'واجهة عمارة تشطيب رشات أمريكية', category: 'exterior', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600', desc: 'تشطيبات خارجية فاخرة لفلل وعمارات' }
    ];

    // Load data from LocalStorage or write defaults
    if (!localStorage.getItem('contractorSettings')) {
        localStorage.setItem('contractorSettings', JSON.stringify(defaultSettings));
    }
    if (!localStorage.getItem('contractorTestimonials')) {
        localStorage.setItem('contractorTestimonials', JSON.stringify(defaultTestimonials));
    }
    if (!localStorage.getItem('contractorPortfolio')) {
        localStorage.setItem('contractorPortfolio', JSON.stringify(defaultPortfolio));
    }

    const settings = JSON.parse(localStorage.getItem('contractorSettings'));
    const testimonials = JSON.parse(localStorage.getItem('contractorTestimonials'));
    const portfolio = JSON.parse(localStorage.getItem('contractorPortfolio'));

    // Visitor & conversion tracking
    if (!localStorage.getItem('siteTotalViews')) localStorage.setItem('siteTotalViews', '0');
    if (!localStorage.getItem('whatsappClicks')) localStorage.setItem('whatsappClicks', '0');
    if (!localStorage.getItem('quoteSubmissions')) localStorage.setItem('quoteSubmissions', '0');

    // Increment views
    let currentViews = parseInt(localStorage.getItem('siteTotalViews')) || 0;
    localStorage.setItem('siteTotalViews', (currentViews + 1).toString());

    // Track click conversion events
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.whatsapp-link, .floating-whatsapp');
        if (target) {
            let currentClicks = parseInt(localStorage.getItem('whatsappClicks')) || 0;
            localStorage.setItem('whatsappClicks', (currentClicks + 1).toString());
        }
    });

    // Update WhatsApp links, phone calls and location
    document.querySelectorAll('.whatsapp-link').forEach(link => {
        link.href = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent('مرحباً، أود الاستفسار عن خدمات الدهانات والديكور وعرض السعر.')}`;
    });
    document.querySelectorAll('.phone-link').forEach(link => {
        link.href = `tel:${settings.phone}`;
        link.textContent = settings.phone;
    });
    const footerLocation = document.getElementById('footerLocation');
    if (footerLocation) {
        footerLocation.textContent = settings.location;
    }

    // 2. Mobile Navbar Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on link click
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3. Render Portfolio
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    function renderPortfolio(items) {
        if (!portfolioGrid) return;
        portfolioGrid.innerHTML = '';
        if (items.length === 0) {
            portfolioGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">لا توجد أعمال لعرضها حالياً.</p>';
            return;
        }

        items.forEach(item => {
            const itemHTML = `
                <div class="portfolio-item" data-category="${item.category}">
                    <div class="portfolio-img-wrapper">
                        <img src="${item.img}" alt="${item.title}" loading="lazy">
                        <div class="portfolio-overlay">
                            <h4>${item.title}</h4>
                            <p>${item.desc || ''}</p>
                            <button class="btn btn-primary view-btn" data-img="${item.img}"><i class="fa-solid fa-maximize"></i> تكبير الصورة</button>
                        </div>
                    </div>
                </div>
            `;
            portfolioGrid.insertAdjacentHTML('beforeend', itemHTML);
        });

        // Add Lightbox Event to new buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const imgUrl = e.currentTarget.getAttribute('data-img');
                openLightbox(imgUrl);
            });
        });
    }

    renderPortfolio(portfolio);

    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');

            const filterValue = e.currentTarget.getAttribute('data-filter');
            if (filterValue === 'all') {
                renderPortfolio(portfolio);
            } else {
                const filtered = portfolio.filter(item => item.category === filterValue);
                renderPortfolio(filtered);
            }
        });
    });

    // 4. Lightbox logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    function openLightbox(url) {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = url;
        lightbox.style.display = 'flex';
    }

    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });

        // Close when clicking outside image
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
            }
        });
    }

    // 5. Before/After Comparison Slider
    const container = document.getElementById('comparisonContainer');
    const afterImg = document.getElementById('afterImg');
    const sliderBar = document.getElementById('sliderBar');

    if (container && afterImg && sliderBar) {
        let isDragging = false;

        const setPosition = (x) => {
            const rect = container.getBoundingClientRect();
            let position = ((x - rect.left) / rect.width) * 100;
            if (position < 0) position = 0;
            if (position > 100) position = 100;

            afterImg.style.width = `${position}%`;
            sliderBar.style.left = `${position}%`;
        };

        const startDragging = () => { isDragging = true; };
        const stopDragging = () => { isDragging = false; };

        // Mouse Events
        sliderBar.addEventListener('mousedown', startDragging);
        window.addEventListener('mouseup', stopDragging);
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            setPosition(e.clientX);
        });

        // Touch Events (Mobile)
        sliderBar.addEventListener('touchstart', startDragging);
        window.addEventListener('touchend', stopDragging);
        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            setPosition(e.touches[0].clientX);
        });

        // Also allow clicking anywhere on container to move it
        container.addEventListener('click', (e) => {
            if (e.target !== sliderBar && !sliderBar.contains(e.target)) {
                setPosition(e.clientX);
            }
        });
    }

    // 6. Testimonials Slider
    const testimonialsSlider = document.getElementById('testimonialsSlider');
    const sliderDotsContainer = document.getElementById('sliderDots');
    let currentSlide = 0;
    let slideInterval;

    function renderTestimonials() {
        if (!testimonialsSlider || !sliderDotsContainer) return;
        const currentTestimonials = JSON.parse(localStorage.getItem('contractorTestimonials')) || [];
        testimonialsSlider.innerHTML = '';
        sliderDotsContainer.innerHTML = '';

        currentTestimonials.forEach((t, index) => {
            // Render slide
            let starsHTML = '';
            for (let i = 0; i < t.rating; i++) {
                starsHTML += '<i class="fa-solid fa-star"></i>';
            }
            const slideHTML = `
                <div class="testimonial-slide">
                    <div class="testimonial-rating">${starsHTML}</div>
                    <p class="testimonial-text">"${t.text}"</p>
                    <h4 class="testimonial-author">${t.name}</h4>
                </div>
            `;
            testimonialsSlider.insertAdjacentHTML('beforeend', slideHTML);

            // Render dot
            const dotHTML = `<span class="slider-dot ${index === 0 ? 'active' : ''}" data-index="${index}"></span>`;
            sliderDotsContainer.insertAdjacentHTML('beforeend', dotHTML);
        });

        // Dot navigation click event
        document.querySelectorAll('.slider-dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                clearInterval(slideInterval);
                const index = parseInt(e.currentTarget.getAttribute('data-index'));
                goToSlide(index);
                startAutoSlide();
            });
        });
    }

    function goToSlide(index) {
        if (!testimonialsSlider) return;
        const currentTestimonials = JSON.parse(localStorage.getItem('contractorTestimonials')) || [];
        currentSlide = index;
        testimonialsSlider.style.transform = `translateX(${currentSlide * 100}%)`; // RTL means slide right to show next
        // Update dots
        document.querySelectorAll('.slider-dot').forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        const currentTestimonials = JSON.parse(localStorage.getItem('contractorTestimonials')) || [];
        let next = currentSlide + 1;
        if (next >= currentTestimonials.length) next = 0;
        goToSlide(next);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    if (testimonialsSlider && sliderDotsContainer) {
        renderTestimonials();
        startAutoSlide();
    }

    // 6.5 Client Feedback Modal and Submission
    const openFeedbackBtn = document.getElementById('openFeedbackBtn');
    const feedbackModal = document.getElementById('feedbackModal');
    const closeFeedbackBtn = document.getElementById('closeFeedbackBtn');
    const clientFeedbackForm = document.getElementById('clientFeedbackForm');

    if (openFeedbackBtn && feedbackModal && closeFeedbackBtn) {
        openFeedbackBtn.addEventListener('click', () => {
            feedbackModal.style.display = 'flex';
        });

        closeFeedbackBtn.addEventListener('click', () => {
            feedbackModal.style.display = 'none';
        });

        feedbackModal.addEventListener('click', (e) => {
            if (e.target === feedbackModal) {
                feedbackModal.style.display = 'none';
            }
        });
    }

    if (clientFeedbackForm) {
        clientFeedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('fbName').value.trim();
            const rating = parseInt(document.getElementById('fbRating').value);
            const text = document.getElementById('fbText').value.trim();

            // 1. Save to LocalStorage immediately so it updates on client side for demo
            let currentTestimonials = JSON.parse(localStorage.getItem('contractorTestimonials')) || [];
            currentTestimonials.push({ name, rating, text });
            localStorage.setItem('contractorTestimonials', JSON.stringify(currentTestimonials));

            // Rerender testimonials on page
            if (typeof renderTestimonials === 'function') {
                renderTestimonials();
            }

            // Close modal
            feedbackModal.style.display = 'none';
            clientFeedbackForm.reset();

            alert('تمت إضافة تقييمك بنجاح للموقع وتوجيهك لإرساله للإدارة عبر واتساب للموافقة عليه ونشره بشكل دائم!');

            // 2. Open WhatsApp to send to Admin for official validation
            const adminMessage = `مرحباً، أود إضافة رأيي وتقييمي للموقع:
- *الاسم:* ${name}
- *التقييم:* ${'★'.repeat(rating)}${'☆'.repeat(5-rating)}
- *الرأي:* ${text}`;

            const encodedMsg = encodeURIComponent(adminMessage);
            const waUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodedMsg}`;
            window.open(waUrl, '_blank');
        });
    }

    // 7. Quote Form - WhatsApp redirection
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('clientName').value.trim();
            const phone = document.getElementById('clientPhone').value.trim();
            const service = document.getElementById('serviceType').value;
            const notes = document.getElementById('clientNotes').value.trim();

            // Increment conversions in localStorage
            let currentSubs = parseInt(localStorage.getItem('quoteSubmissions')) || 0;
            localStorage.setItem('quoteSubmissions', (currentSubs + 1).toString());

            const arabicMessage = `مرحباً، أود الحصول على عرض سعر مجاني للخدمة التالية:
- *الاسم:* ${name}
- *رقم الجوال:* ${phone}
- *الخدمة المطلوبة:* ${service}
${notes ? `- *تفاصيل إضافية:* ${notes}` : ''}`;

            const encodedMessage = encodeURIComponent(arabicMessage);
            const waUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodedMessage}`;

            // Open WhatsApp
            window.open(waUrl, '_blank');
        });
    }
});
