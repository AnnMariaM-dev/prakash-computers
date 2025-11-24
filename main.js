document.addEventListener('DOMContentLoaded', () => {
    // --- NAVIGATION ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- AUTHENTICATION ---
    window.Auth = {
        login: (password) => {
            const storedPassword = localStorage.getItem('ownerPassword') || 'admin123';
            if (password === storedPassword) {
                localStorage.setItem('isOwner', 'true');
                window.location.href = 'quotation.html'; // Redirect to dashboard
                return true;
            }
            alert('Invalid Password');
            return false;
        },
        logout: () => {
            localStorage.removeItem('isOwner');
            window.location.href = 'index.html';
        },
        isOwner: () => {
            return localStorage.getItem('isOwner') === 'true';
        },
        init: () => {
            updateAuthUI();
        }
    };

    function updateAuthUI() {
        const isOwner = Auth.isOwner();
        const nav = document.querySelector('.nav-links');

        // 1. Manage "Configuration" Link in Nav
        let configLink = Array.from(nav.children).find(li => li.querySelector('a') && li.querySelector('a').getAttribute('href') === 'configuration.html');

        if (isOwner) {
            if (!configLink) {
                const li = document.createElement('li');
                li.innerHTML = `<a href="configuration.html" class="text-neon">Configuration</a>`;
                const aboutLink = Array.from(nav.children).find(li => li.querySelector('a') && li.querySelector('a').getAttribute('href') === 'about.html');
                if (aboutLink) nav.insertBefore(li, aboutLink);
                else nav.appendChild(li);
            }
        } else {
            if (configLink) configLink.remove();
        }

        // 2. Manage "Owner Login/Logout" in Nav (Remove Login, Keep Logout)
        const existingAuthBtn = document.getElementById('auth-btn');
        if (existingAuthBtn) existingAuthBtn.parentElement.remove();

        if (isOwner) {
            const li = document.createElement('li');
            li.innerHTML = `<a href="#" id="auth-btn" style="color: var(--accent-red);">Logout</a>`;
            li.querySelector('a').addEventListener('click', (e) => {
                e.preventDefault();
                Auth.logout();
            });
            nav.appendChild(li);
        }

        // 3. Manage Footer Admin Link
        const footerList = document.querySelector('.footer-section ul');
        if (footerList) {
            const existingAdminLink = document.getElementById('footer-admin-link');
            if (isOwner) {
                if (existingAdminLink) existingAdminLink.parentElement.remove();
            } else {
                if (!existingAdminLink) {
                    const li = document.createElement('li');
                    li.innerHTML = `<a href="login.html" id="footer-admin-link" style="font-size: 0.8rem; opacity: 0.5;">Admin Login</a>`;
                    footerList.appendChild(li);
                }
            }
        }

        // Toggle visibility of owner-only elements
        document.querySelectorAll('.owner-only').forEach(el => {
            el.style.display = isOwner ? '' : 'none';
        });

        // Toggle visibility of public-only elements
        document.querySelectorAll('.public-only').forEach(el => {
            el.style.display = isOwner ? 'none' : '';
        });
    }

    // --- SHARED CATALOG ---
    window.Catalog = {
        get: () => {
            return JSON.parse(localStorage.getItem('productCatalog')) || [
                { id: 1, desc: 'Gaming Laptop - RTX 3060', config: 'i7 12th Gen, 16GB RAM, 1TB SSD', price: 85000, category: 'Laptops' },
                { id: 2, desc: 'Office Desktop - i5', config: 'i5 12th Gen, 8GB RAM, 512GB SSD', price: 45000, category: 'Desktops' },
                { id: 3, desc: 'Wireless Mouse', config: 'Logitech Silent', price: 1200, category: 'Accessories' },
                { id: 4, desc: 'Mechanical Keyboard', config: 'Red Switches, RGB', price: 3500, category: 'Accessories' },
                { id: 5, desc: '27" Monitor', config: 'IPS, 144Hz, 1ms', price: 18000, category: 'Peripherals' },
                { id: 6, desc: 'CCTV Kit - 4 Camera', config: 'HD Setup + Installation', price: 25000, category: 'Security' }
            ];
        },
        save: (catalog) => {
            localStorage.setItem('productCatalog', JSON.stringify(catalog));
        },
        add: (item) => {
            const catalog = Catalog.get();
            item.id = Date.now();
            catalog.push(item);
            Catalog.save(catalog);
        },
        delete: (id) => {
            const catalog = Catalog.get();
            const newCatalog = catalog.filter(i => i.id != id);
            Catalog.save(newCatalog);
        }
    };

    // --- CATEGORIES ---
    window.Categories = {
        get: () => {
            return JSON.parse(localStorage.getItem('productCategories')) || [
                'Laptops', 'Desktops', 'Accessories', 'Peripherals', 'Security', 'Services'
            ];
        },
        save: (categories) => {
            localStorage.setItem('productCategories', JSON.stringify(categories));
        },
        add: (category) => {
            const categories = Categories.get();
            if (!categories.includes(category)) {
                categories.push(category);
                Categories.save(categories);
                return true;
            }
            return false;
        },
        delete: (category) => {
            const categories = Categories.get();
            const newCategories = categories.filter(c => c !== category);
            Categories.save(newCategories);
        }
    };

    // Initialize Auth
    Auth.init();

    // Simple form validation for demo purposes
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        if (!form.hasAttribute('data-custom-submit')) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Thank you! Your message has been sent. We will contact you shortly.');
                form.reset();
            });
        }
    });
});
