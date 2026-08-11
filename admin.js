document.addEventListener('DOMContentLoaded', () => {
    // 1. Password System Setup
    if (!localStorage.getItem('adminPassword')) {
        localStorage.setItem('adminPassword', '12345'); // Default password
    }

    // Check login state
    if (sessionStorage.getItem('isAdminLoggedIn') === 'true') {
        showAdminPanel();
    }

    // Theme Toggle Initialization
    const body = document.body;
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        body.classList.add('dark-mode');
    }

    // Login Form Submit
    const loginForm = document.getElementById('loginForm');
    const adminPasswordInput = document.getElementById('adminPassword');
    const loginError = document.getElementById('loginError');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const correctPass = localStorage.getItem('adminPassword');
            if (adminPasswordInput.value === correctPass) {
                sessionStorage.setItem('isAdminLoggedIn', 'true');
                showAdminPanel();
                showToast('تم تسجيل الدخول بنجاح!', 'success');
            } else {
                loginError.style.display = 'block';
                adminPasswordInput.value = '';
                showToast('كلمة المرور غير صحيحة!', 'error');
            }
        });
    }

    // Toast Notification System
    function showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let icon = '<i class="fa-solid fa-info-circle"></i>';
        if (type === 'success') icon = '<i class="fa-solid fa-circle-check"></i>';
        if (type === 'error') icon = '<i class="fa-solid fa-circle-exclamation"></i>';

        toast.innerHTML = `${icon} <span>${message}</span>`;
        toastContainer.appendChild(toast);

        // Remove after animation finishes (4s total in CSS)
        setTimeout(() => {
            toast.remove();
        }, 4000);
    }

    // Logout Action
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('isAdminLoggedIn');
            window.location.reload();
        });
    }

    function showAdminPanel() {
        const loginArea = document.getElementById('loginArea');
        const adminPanelArea = document.getElementById('adminPanelArea');

        if (loginArea && adminPanelArea) {
            loginArea.style.display = 'none';
            adminPanelArea.style.display = 'block';
            
            // Init features
            initThemeToggle();
            initStats();
            initSettings();
            initPasswordChange();
            initDragAndDrop();
            initPortfolio();
            initTestimonials();
        }
    }

    // 2. Theme Toggle Logic
    function initThemeToggle() {
        const themeToggleBtn = document.getElementById('themeToggleBtn');
        if (!themeToggleBtn) return;

        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDark);
            
            // Update button icon
            const icon = themeToggleBtn.querySelector('i');
            if (isDark) {
                icon.className = 'fa-solid fa-sun';
                showToast('تم تفعيل المظهر الداكن', 'info');
            } else {
                icon.className = 'fa-solid fa-moon';
                showToast('تم تفعيل المظهر الفاتح', 'info');
            }
        });

        // Set initial icon
        const icon = themeToggleBtn.querySelector('i');
        if (body.classList.contains('dark-mode')) {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }

    // 3. Update Dashboard Stats
    function updateStats() {
        const portfolio = JSON.parse(localStorage.getItem('contractorPortfolio')) || [];
        const testimonials = JSON.parse(localStorage.getItem('contractorTestimonials')) || [];

        const statTotalPhotos = document.getElementById('statTotalPhotos');
        const statTotalReviews = document.getElementById('statTotalReviews');
        const statTotalRequests = document.getElementById('statTotalRequests');
        const statTotalViews = document.getElementById('statTotalViews');

        if (statTotalPhotos) statTotalPhotos.textContent = portfolio.length;
        if (statTotalReviews) statTotalReviews.textContent = testimonials.length;

        // Load real visitor and conversion stats from localStorage
        const viewsCount = localStorage.getItem('siteTotalViews') || '0';
        const whatsappCount = parseInt(localStorage.getItem('whatsappClicks')) || 0;
        const quoteCount = parseInt(localStorage.getItem('quoteSubmissions')) || 0;
        const totalConversions = whatsappCount + quoteCount;

        if (statTotalViews) statTotalViews.textContent = viewsCount;
        if (statTotalRequests) statTotalRequests.textContent = totalConversions;
    }

    function initStats() {
        updateStats();
    }

    // 4. Settings Form
    function initSettings() {
        const settingsForm = document.getElementById('settingsForm');
        const setWhatsapp = document.getElementById('settingWhatsapp');
        const setPhone = document.getElementById('settingPhone');
        const setLocation = document.getElementById('settingLocation');

        const settings = JSON.parse(localStorage.getItem('contractorSettings'));
        if (settings && setWhatsapp && setPhone && setLocation) {
            setWhatsapp.value = settings.whatsappNumber;
            setPhone.value = settings.phone;
            setLocation.value = settings.location;
        }

        if (settingsForm) {
            settingsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const updatedSettings = {
                    whatsappNumber: setWhatsapp.value.trim(),
                    phone: setPhone.value.trim(),
                    location: setLocation.value.trim()
                };
                localStorage.setItem('contractorSettings', JSON.stringify(updatedSettings));
                showToast('تم حفظ إعدادات التواصل بنجاح!', 'success');
            });
        }
    }

    // 5. Change Password Form
    function initPasswordChange() {
        const changePasswordForm = document.getElementById('changePasswordForm');
        if (!changePasswordForm) return;

        changePasswordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const oldPass = document.getElementById('oldPassword').value;
            const newPass = document.getElementById('newPassword').value;
            const currentPass = localStorage.getItem('adminPassword');

            if (oldPass !== currentPass) {
                showToast('كلمة المرور الحالية غير صحيحة!', 'error');
                return;
            }

            if (newPass.length < 4) {
                showToast('يجب أن تكون كلمة المرور 4 خانات على الأقل!', 'error');
                return;
            }

            localStorage.setItem('adminPassword', newPass);
            changePasswordForm.reset();
            showToast('تم تحديث كلمة المرور بنجاح!', 'success');
        });
    }

    // 6. Drag & Drop File Upload Handler
    let uploadedBase64 = null;

    function initDragAndDrop() {
        const dragDropArea = document.getElementById('dragDropArea');
        const fileInput = document.getElementById('portImgFile');
        const filePreview = document.getElementById('filePreview');

        if (!dragDropArea || !fileInput) return;

        // Trigger file input click when clicking drag area
        dragDropArea.addEventListener('click', () => fileInput.click());

        // Drag events
        ['dragenter', 'dragover'].forEach(eventName => {
            dragDropArea.addEventListener(eventName, (e) => {
                e.preventDefault();
                dragDropArea.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dragDropArea.addEventListener(eventName, (e) => {
                e.preventDefault();
                dragDropArea.classList.remove('dragover');
            }, false);
        });

        // Drop file event
        dragDropArea.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            if (files.length) {
                fileInput.files = files;
                handleFileSelect(files[0]);
            }
        });

        // Traditional file select event
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length) {
                handleFileSelect(e.target.files[0]);
            }
        });

        function handleFileSelect(file) {
            if (!file.type.startsWith('image/')) {
                showToast('الرجاء اختيار ملف صورة صالح!', 'error');
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                uploadedBase64 = event.target.result;
                filePreview.src = uploadedBase64;
                filePreview.style.display = 'block';
                showToast('تم تحميل ومعاينة الصورة بنجاح', 'success');
            };
            reader.readAsDataURL(file);
        }
    }

    // 7. Portfolio Manager
    function initPortfolio() {
        const portfolioForm = document.getElementById('portfolioForm');
        const adminPortfolioList = document.getElementById('adminPortfolioList');
        const portfolioSearch = document.getElementById('portfolioSearch');
        const portfolioFilterSelect = document.getElementById('portfolioFilterSelect');

        function renderAdminPortfolio(filterText = '', filterCategory = 'all') {
            if (!adminPortfolioList) return;
            const portfolio = JSON.parse(localStorage.getItem('contractorPortfolio')) || [];
            adminPortfolioList.innerHTML = '';

            const categoryNames = {
                painting: 'دهانات ونقاشة',
                decor: 'ديكورات وجبس بورد',
                exterior: 'دهانات خارجية'
            };

            const filteredItems = portfolio.filter(item => {
                const matchesSearch = item.title.toLowerCase().includes(filterText.toLowerCase()) || 
                                      (item.desc && item.desc.toLowerCase().includes(filterText.toLowerCase()));
                const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
                return matchesSearch && matchesCategory;
            });

            if (filteredItems.length === 0) {
                adminPortfolioList.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">لا توجد نتائج مطابقة لبحثك.</td></tr>';
                return;
            }

            filteredItems.forEach(item => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><img src="${item.img}" class="admin-img-preview" alt=""></td>
                    <td><strong>${item.title}</strong></td>
                    <td>${categoryNames[item.category] || item.category}</td>
                    <td><button class="btn btn-danger delete-port-btn" data-id="${item.id}"><i class="fa-solid fa-trash"></i> حذف</button></td>
                `;
                adminPortfolioList.appendChild(tr);
            });

            // Delete action
            document.querySelectorAll('.delete-port-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    if (confirm('هل أنت متأكد من رغبتك في حذف هذا العمل؟')) {
                        const idToDelete = parseInt(e.currentTarget.getAttribute('data-id'));
                        let currentPortfolio = JSON.parse(localStorage.getItem('contractorPortfolio')) || [];
                        currentPortfolio = currentPortfolio.filter(item => item.id !== idToDelete);
                        localStorage.setItem('contractorPortfolio', JSON.stringify(currentPortfolio));
                        renderAdminPortfolio(portfolioSearch.value, portfolioFilterSelect.value);
                        updateStats();
                        showToast('تم حذف العمل بنجاح', 'success');
                    }
                });
            });
        }

        // Live Search & Filter listeners
        if (portfolioSearch) {
            portfolioSearch.addEventListener('input', () => {
                renderAdminPortfolio(portfolioSearch.value, portfolioFilterSelect.value);
            });
        }
        if (portfolioFilterSelect) {
            portfolioFilterSelect.addEventListener('change', () => {
                renderAdminPortfolio(portfolioSearch.value, portfolioFilterSelect.value);
            });
        }

        renderAdminPortfolio();

        if (portfolioForm) {
            portfolioForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const title = document.getElementById('portTitle').value.trim();
                const category = document.getElementById('portCategory').value;
                const desc = document.getElementById('portDesc').value.trim();

                if (!uploadedBase64) {
                    showToast('الرجاء إدخال صورة للعمل!', 'error');
                    return;
                }

                let currentPortfolio = JSON.parse(localStorage.getItem('contractorPortfolio')) || [];
                const newId = currentPortfolio.length > 0 ? Math.max(...currentPortfolio.map(item => item.id)) + 1 : 1;

                const newItem = {
                    id: newId,
                    title: title,
                    category: category,
                    img: uploadedBase64,
                    desc: desc
                };

                currentPortfolio.push(newItem);
                localStorage.setItem('contractorPortfolio', JSON.stringify(currentPortfolio));
                
                // Reset drag drop & preview
                uploadedBase64 = null;
                document.getElementById('filePreview').style.display = 'none';
                portfolioForm.reset();
                
                renderAdminPortfolio(portfolioSearch.value, portfolioFilterSelect.value);
                updateStats();
                showToast('تمت إضافة العمل الجديد بنجاح إلى المعرض!', 'success');
            });
        }
    }

    // 8. Testimonials Manager
    function initTestimonials() {
        const testimonialForm = document.getElementById('testimonialForm');
        const adminTestimonialsList = document.getElementById('adminTestimonialsList');

        function renderAdminTestimonials() {
            if (!adminTestimonialsList) return;
            const testimonials = JSON.parse(localStorage.getItem('contractorTestimonials')) || [];
            adminTestimonialsList.innerHTML = '';

            testimonials.forEach((item, index) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${item.name}</strong></td>
                    <td>${item.rating} نجوم</td>
                    <td><button class="btn btn-danger delete-test-btn" data-index="${index}"><i class="fa-solid fa-trash"></i> حذف</button></td>
                `;
                adminTestimonialsList.appendChild(tr);
            });

            // Delete action
            document.querySelectorAll('.delete-test-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    if (confirm('هل أنت متأكد من حذف هذا التقييم؟')) {
                        const indexToDelete = parseInt(e.currentTarget.getAttribute('data-index'));
                        let currentTestimonials = JSON.parse(localStorage.getItem('contractorTestimonials')) || [];
                        currentTestimonials.splice(indexToDelete, 1);
                        localStorage.setItem('contractorTestimonials', JSON.stringify(currentTestimonials));
                        renderAdminTestimonials();
                        updateStats();
                        showToast('تم حذف رأي العميل بنجاح', 'success');
                    }
                });
            });
        }

        renderAdminTestimonials();

        if (testimonialForm) {
            testimonialForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const name = document.getElementById('testName').value.trim();
                const rating = parseInt(document.getElementById('testRating').value);
                const text = document.getElementById('testText').value.trim();

                let currentTestimonials = JSON.parse(localStorage.getItem('contractorTestimonials')) || [];
                currentTestimonials.push({ name, rating, text });
                localStorage.setItem('contractorTestimonials', JSON.stringify(currentTestimonials));

                testimonialForm.reset();
                renderAdminTestimonials();
                updateStats();
                showToast('تمت إضافة رأي العميل بنجاح!', 'success');
            });
        }
    }
});
