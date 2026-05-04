document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. Mobile Menu Toggle ---
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- 3. Initial Hero Animations ---
    setTimeout(() => {
        document.querySelectorAll('.fade-up').forEach(el => {
            el.classList.add('visible');
        });
    }, 100);

    // --- 4. Scroll Reveal Animations (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- 5. Assets Data & Rendering ---
    const assetsData = [
        {
            id: 1,
            title: "Cinematic LUTS Pack Vol. 1",
            category: "presets",
            price: "Free",
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            badge: "Trending"
        },
        {
            id: 2,
            title: "Neon Glow Overlays",
            category: "overlays",
            price: "Free",
            image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            badge: "New"
        },
        {
            id: 3,
            title: "Viral TikTok Text Presets",
            category: "templates",
            price: "$9.99",
            image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            badge: ""
        },
        {
            id: 4,
            title: "Film Burn Transitions",
            category: "overlays",
            price: "Free",
            image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            badge: ""
        },
        {
            id: 5,
            title: "YouTube Intro Templates",
            category: "templates",
            price: "$14.99",
            image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            badge: "Popular"
        },
        {
            id: 6,
            title: "Moody Color Grades",
            category: "presets",
            price: "Free",
            image: "https://images.unsplash.com/photo-1518131672697-613becd4fab5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
            badge: ""
        }
    ];

    const assetsGrid = document.getElementById('assets-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderAssets(filter = 'all') {
        assetsGrid.innerHTML = '';
        
        const filteredAssets = filter === 'all' 
            ? assetsData 
            : assetsData.filter(asset => asset.category === filter);

        filteredAssets.forEach((asset, index) => {
            const delay = index * 0.1;
            const assetHtml = `
                <div class="asset-card reveal" style="transition-delay: ${delay}s">
                    <div class="asset-thumb">
                        <img src="${asset.image}" alt="${asset.title}" loading="lazy">
                        ${asset.badge ? `<span class="asset-badge">${asset.badge}</span>` : ''}
                    </div>
                    <div class="asset-info">
                        <span class="asset-category">${asset.category}</span>
                        <h3 class="asset-title">${asset.title}</h3>
                        <div class="asset-footer">
                            <span class="asset-price">${asset.price}</span>
                            <button class="btn-download">Get Asset</button>
                        </div>
                    </div>
                </div>
            `;
            assetsGrid.insertAdjacentHTML('beforeend', assetHtml);
        });

        // Re-observe new elements
        setTimeout(() => {
            document.querySelectorAll('.asset-card').forEach(el => {
                revealObserver.observe(el);
            });
        }, 50);
    }

    // Initial render
    renderAssets();

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');
            // Render
            const filterValue = btn.getAttribute('data-filter');
            renderAssets(filterValue);
        });
    });

    // --- 6. Counters Animation ---
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // ms
                    const increment = target / (duration / 16); // 60fps
                    
                    let current = 0;
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current).toLocaleString() + "+";
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target.toLocaleString() + "+";
                        }
                    };
                    updateCounter();
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('stats');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }

    // --- 7. Newsletter Form ---
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Subscribed! 🎉';
            btn.style.background = '#00FFFF';
            btn.style.color = '#0B0B0F';
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.style.color = '';
                newsletterForm.reset();
            }, 3000);
        });
    }
});
