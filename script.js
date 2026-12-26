document.addEventListener('DOMContentLoaded', () => {
    // 00. Force Scroll to Top on Refresh
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // 0. Screen Split Preloader Control (commented out for future use)
    /*
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Trigger preloader fadeout on page load or after a minimum aesthetic delay
        const removePreloader = () => {
            preloader.classList.add('loaded');
            document.body.classList.remove('preloader-active');
            
            // Completely hide it after transition finishes (800ms)
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 800);
        };

        if (document.readyState === 'complete') {
            setTimeout(removePreloader, 1200);
        } else {
            window.addEventListener('load', () => {
                setTimeout(removePreloader, 1200);
            });
        }
    }
    */

    // 1. Mobile Menu Toggle
    const drawerToggle = document.getElementById('drawer-toggle');
    const drawerClose = document.getElementById('drawer-close');
    const navDrawer = document.getElementById('nav-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');

    if (drawerToggle && navDrawer) {
        drawerToggle.addEventListener('click', () => {
            navDrawer.classList.add('active');
            if(drawerOverlay) drawerOverlay.classList.add('active');
        });
    }

    if (drawerClose && navDrawer) {
        drawerClose.addEventListener('click', () => {
            navDrawer.classList.remove('active');
            if(drawerOverlay) drawerOverlay.classList.remove('active');
        });
    }

    if (drawerOverlay && navDrawer) {
        drawerOverlay.addEventListener('click', () => {
            navDrawer.classList.remove('active');
            drawerOverlay.classList.remove('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.drawer-link').forEach(link => {
        link.addEventListener('click', () => {
            if(navDrawer) navDrawer.classList.remove('active');
            if(drawerOverlay) drawerOverlay.classList.remove('active');
        });
    });

    // 2. Sticky Navbar & Active Link
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.drawer-link, .nav-link');
    const backToTopBtn = document.getElementById('back-to-top');
    const aboutSection = document.getElementById('about');

    const updateBackToTop = () => {
        if (!backToTopBtn) return;
        const showThreshold = aboutSection
            ? (aboutSection.getBoundingClientRect().top + window.scrollY - 160)
            : window.innerHeight * 0.75;
        backToTopBtn.classList.toggle('visible', window.scrollY >= showThreshold);
    };
    updateBackToTop();

    window.addEventListener('scroll', () => {
        updateBackToTop();
        // Sticky Navbar
        const heroSection = document.getElementById('home');
        const triggerHeight = heroSection ? heroSection.offsetHeight / 2 : 50;
        
        if (window.scrollY > triggerHeight) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting (using document-relative position so nested sections work accurately)
        const navIds = new Set(Array.from(navItems).map(item => item.getAttribute('href').substring(1)));
        const scrollProbe = window.scrollY + (navbar ? navbar.offsetHeight : 80) + 120;
        let current = 'home';

        sections.forEach(section => {
            const id = section.getAttribute('id');
            if (!id || !navIds.has(id)) return;
            const sectionTop = section.getBoundingClientRect().top + window.scrollY;
            if (scrollProbe >= sectionTop) {
                current = id;
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').substring(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // 3. Typing Effect
    const typingText = document.querySelector('.typing-text');
    const words = ['Full Stack AI Engineer', 'Web Developer', 'Machine Learning Expert'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        if(!typingText) return;
        
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = 100;
        if (isDeleting) {
            typeSpeed /= 2;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at the end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before typing next
        }

        setTimeout(type, typeSpeed);
    }
    
    // Start typing effect
    if(typingText) setTimeout(type, 1000);

    // 4. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Fade up animation
                if (entry.target.classList.contains('fade-up')) {
                    entry.target.classList.add('visible');
                }

                // Section reveal animation
                if (entry.target.classList.contains('section-reveal')) {
                    entry.target.classList.add('active');
                }
                
                // Progress bar animation (Original)
                if (entry.target.classList.contains('skill-category')) {
                    const bars = entry.target.querySelectorAll('.progress');
                    bars.forEach(bar => {
                        bar.style.width = bar.getAttribute('data-width');
                    });
                }

                // Capsule animation (New)
                if (entry.target.classList.contains('skills-right')) {
                    const capsules = entry.target.querySelectorAll('.skill-capsule');
                    capsules.forEach((capsule, index) => {
                        const percent = capsule.getAttribute('data-percent');
                        const bar = capsule.querySelector('.capsule-progress');
                        const text = capsule.querySelector('.percent-text');
                        
                        // Animate Bar
                        if (bar) {
                            setTimeout(() => {
                                bar.style.width = percent + '%';
                            }, index * 100);
                        }

                        // Animate Counter
                        if (text) {
                            let current = 0;
                            const duration = 1500;
                            const increment = percent / (duration / 16);
                            
                            const updateCount = () => {
                                current += increment;
                                if (current < percent) {
                                    text.innerText = Math.ceil(current) + '%';
                                    requestAnimationFrame(updateCount);
                                } else {
                                    text.innerText = percent + '%';
                                }
                            };
                            updateCount();
                        }
                    });
                }

                // Counter animation
                if (entry.target.classList.contains('about-stats') || entry.target.classList.contains('stats-grid-horizontal')) {
                    const localCounters = entry.target.querySelectorAll('.counter');
                    localCounters.forEach(counter => {
                        const target = +counter.getAttribute('data-target');
                        const duration = 2000; // ms
                        const increment = target / (duration / 16); // 60fps
                        
                        let current = 0;
                        const updateCounter = () => {
                            current += increment;
                            if (current < target) {
                                counter.innerText = Math.ceil(current) + "+";
                                requestAnimationFrame(updateCounter);
                            } else {
                                counter.innerText = target + "+";
                            }
                        };
                        updateCounter();
                    });
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
    document.querySelectorAll('.section-reveal').forEach(el => observer.observe(el));
    
    // Observe skill categories for progress bars
    document.querySelectorAll('.skill-category').forEach(el => observer.observe(el));
    
    // Observe skill capsules
    const skillsRight = document.querySelector('.skills-right');
    if (skillsRight) observer.observe(skillsRight);
    
    // Observe stats for counters
    const statsContainer = document.querySelector('.about-stats');
    if (statsContainer) observer.observe(statsContainer);
    
    const statsBar = document.querySelector('.stats-grid-horizontal');
    if (statsBar) observer.observe(statsBar);

    // 5. Update Copyright Year
    const yearEl = document.getElementById('year');
    if(yearEl) yearEl.textContent = new Date().getFullYear();

    // 6. Form Submission (Prevent default for demo)
    // 6. Contact Form Submission (FormSubmit -> dhivs838@gmail.com)
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            const nameVal = (form.querySelector('#name')?.value || '').trim();
            const emailVal = (form.querySelector('#email')?.value || '').trim();
            const subjectVal = (form.querySelector('#subject')?.value || '').trim();
            const messageVal = (form.querySelector('#message')?.value || '').trim();

            btn.disabled = true;
            btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';

            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 10000);
                const res = await fetch('https://formsubmit.co/ajax/6fcce23481dd75b1ebe8502fe2b85965', {
                    method: 'POST',
                    signal: controller.signal,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: nameVal,
                        email: emailVal,
                        subject: subjectVal,
                        message: messageVal,
                        _subject: `Portfolio Inquiry: ${subjectVal || 'New Message'}`,
                        _replyto: emailVal,
                        _captcha: 'false',
                        _template: 'table'
                    })
                });
                clearTimeout(timeoutId);

                const data = await res.json().catch(() => ({}));
                if (res.ok && data.success !== 'false') {
                    btn.innerHTML = 'Sent Successfully <i class="fas fa-check"></i>';
                    btn.style.background = '#4caf50';
                    btn.style.color = 'white';
                    form.reset();
                } else {
                    throw new Error(data.message || 'Submission failed');
                }
            } catch (err) {
                btn.innerHTML = 'Failed to Send &mdash; Try Again';
                btn.style.background = '#d9534f';
                btn.style.color = 'white';
            } finally {
                btn.disabled = false;
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.color = '';
                }, 3500);
            }
        });
    }

    // 6b. Newsletter Form Submission (FormSubmit -> dhivs838@gmail.com)
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button[type="submit"]');
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const originalText = btn.innerHTML;
            const subscriberEmail = (emailInput?.value || '').trim();

            btn.disabled = true;
            btn.innerHTML = 'Subscribing...';

            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 10000);
                const res = await fetch('https://formsubmit.co/ajax/6fcce23481dd75b1ebe8502fe2b85965', {
                    method: 'POST',
                    signal: controller.signal,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        email: subscriberEmail,
                        type: 'Newsletter Subscription',
                        _subject: 'New Newsletter Subscriber',
                        _replyto: subscriberEmail,
                        _captcha: 'false',
                        _template: 'table'
                    })
                });
                clearTimeout(timeoutId);

                const data = await res.json().catch(() => ({}));
                if (res.ok && data.success !== 'false') {
                    btn.innerHTML = 'Subscribed! <i class="fas fa-check"></i>';
                    btn.style.background = '#4caf50';
                    btn.style.color = 'white';
                    newsletterForm.reset();
                } else {
                    throw new Error(data.message || 'Subscription failed');
                }
            } catch (err) {
                btn.innerHTML = 'Failed &mdash; Try Again';
                btn.style.background = '#d9534f';
                btn.style.color = 'white';
            } finally {
                btn.disabled = false;
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.color = '';
                }, 3500);
            }
        });
    }

    // 7. Fetch Medium Blog Posts
    const blogContainer = document.getElementById('blog-container');
    const mediumRssUrl = 'https://medium.com/feed/@dhivs25';
    const rss2jsonApi = `https://api.rss2json.com/v1/api.json?rss_url=${mediumRssUrl}`;

    // Premium Predefined Fallback Posts to pad the list up to 5 items or act as backup
    const fallbackBlogs = [
        {
            title: "Harness Engineering: The Complete Guide",
            pubDate: "2026-05-13 13:18:22",
            link: "https://medium.com/@dhivs25",
            author: "Dhivakar",
            thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800",
            description: "Modern software delivery has evolved far beyond manual deployments and shell scripts. Today’s organizations deploy applications across cloud platforms, Kubernetes clusters, microservices, and global infrastructures requiring automation, intelligence, security, and scalability. This is where Harness Engineering becomes important."
        },
        {
            title: "Feature Engineering in Machine Learning: A Complete Practical Guide",
            pubDate: "2026-05-03 06:20:47",
            link: "https://medium.com/@dhivs25",
            author: "Dhivakar",
            thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800",
            description: "Feature engineering is one of the most important steps in the machine learning pipeline. Even the most advanced algorithms perform poorly when the input data is noisy, inconsistent, or lacks meaningful features. In this blog, we’ll walk through the complete feature engineering pipeline."
        },
        {
            title: "Google’s Gemma 4 Just Changed the Rules of Open-Source AI",
            pubDate: "2026-04-10 17:59:47",
            link: "https://medium.com/@dhivs25",
            author: "Dhivakar",
            thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800",
            description: "Google's Gemma 4 has officially dropped, and it represents a massive leap forward for open-source large language models. It combines a multimodal, multilingual architecture with efficient design principles, enabling deployment across devices ranging from mobile phones to data centers."
        },
        {
            title: "Building Responsive AI Interfaces: A Guide to Glassmorphism and Micro-Animations",
            pubDate: "2026-03-25 10:15:00",
            link: "https://medium.com/@dhivs25",
            author: "Dhivakar",
            thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800",
            description: "Creating user interfaces for AI products requires balancing density of information with aesthetic simplicity. Learn how to implement luxury glassmorphism, fluid interactive hover states, and subtle micro-animations to keep your users engaged."
        },
        {
            title: "Deploying Full-Stack AI Apps: Best Practices for Scale and Latency",
            pubDate: "2026-02-14 08:30:00",
            link: "https://medium.com/@dhivs25",
            author: "Dhivakar",
            thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800",
            description: "When connecting web applications to large language models or vector databases, performance bottlenecks can ruin the user experience. Here are optimization strategies for deploying full-stack AI applications with low latency and high scalability."
        }
    ];

    async function fetchMediumPosts() {
        if (!blogContainer) return;

        let posts = [];
        try {
            const response = await fetch(rss2jsonApi);
            const data = await response.json();

            if (data.status === 'ok' && data.items && data.items.length > 0) {
                // Parse items from API
                posts = data.items.map(item => {
                    // Extract first image from description if thumbnail is missing
                    let imageUrl = item.thumbnail;
                    if (!imageUrl || imageUrl.includes('stat?event')) {
                        const div = document.createElement('div');
                        div.innerHTML = item.content || item.description;
                        const img = div.querySelector('img');
                        imageUrl = img ? img.src : '';
                    }

                    // Clean description (remove HTML tags)
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = item.description || item.content || '';
                    let excerpt = tempDiv.textContent || tempDiv.innerText || '';
                    excerpt = excerpt.trim();

                    return {
                        title: item.title,
                        pubDate: item.pubDate,
                        link: item.link,
                        author: item.author || "Dhivakar",
                        thumbnail: imageUrl,
                        description: excerpt
                    };
                });
            }
        } catch (error) {
            console.error('Error fetching Medium posts, using fallbacks:', error);
        }

        // Pad with fallback posts if we have fewer than 3
        if (posts.length < 3) {
            const needed = 3 - posts.length;
            // Filter out fallback blogs that have titles already in the posts list (avoid duplicates)
            const availableFallbacks = fallbackBlogs.filter(fb => 
                !posts.some(p => p.title.toLowerCase() === fb.title.toLowerCase())
            );
            
            // Add the needed number of fallback posts
            for (let i = 0; i < needed && i < availableFallbacks.length; i++) {
                posts.push(availableFallbacks[i]);
            }
        }

        // Limit to exactly 3 posts
        posts = posts.slice(0, 3);

        renderSplitBlog(posts);
    }

    function renderSplitBlog(posts) {
        if (!blogContainer) return;
        blogContainer.innerHTML = '';

        // Create detail pane (left)
        const detailPane = document.createElement('div');
        detailPane.className = 'blog-detail-pane animating';

        // Create list pane (right)
        const listPane = document.createElement('div');
        listPane.className = 'blog-list-pane';
        
        listPane.innerHTML = `
            <h4 class="blog-list-header">Recent Publications</h4>
            <div class="blog-list-items"></div>
        `;

        blogContainer.appendChild(detailPane);
        blogContainer.appendChild(listPane);

        const listItemsContainer = listPane.querySelector('.blog-list-items');

        // Helper to format date
        const formatDate = (dateStr) => {
            try {
                // Handle different formats: e.g. "2026-05-13 13:18:22" or ISO date
                const dateObj = new Date(dateStr.replace(/-/g, '/')); // replace for Safari compatibility
                return dateObj.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                });
            } catch (e) {
                return dateStr;
            }
        };

        // Render the details of a single post
        const updateDetailPane = (post) => {
            const date = formatDate(post.pubDate);
            const imageUrl = post.thumbnail || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
            
            // Limit excerpt to ~180 characters for neat layout
            let excerpt = post.description || '';
            if (excerpt.length > 220) {
                excerpt = excerpt.substring(0, 220) + '...';
            }

            detailPane.innerHTML = `
                <div class="blog-detail-card">
                    <div class="blog-detail-img">
                        <img src="${imageUrl}" alt="${post.title}" onerror="this.src='https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
                    </div>
                    <div class="blog-detail-content">
                        <div class="blog-meta">
                            <span><i class="far fa-calendar-alt"></i> ${date}</span>
                            <span><i class="far fa-user"></i> ${post.author}</span>
                        </div>
                        <h3 class="blog-detail-title">${post.title}</h3>
                        <p class="blog-detail-excerpt">${excerpt}</p>
                        <a href="${post.link}" target="_blank" class="btn btn-purple blog-read-btn">Read Full Article <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            `;
        };

        // Render list of headings on the right
        posts.forEach((post, index) => {
            const date = formatDate(post.pubDate);
            const item = document.createElement('div');
            item.className = `blog-list-item ${index === 0 ? 'active' : ''}`;
            item.innerHTML = `
                <div class="blog-list-item-num">0${index + 1}</div>
                <div class="blog-list-item-info">
                    <span class="blog-list-item-date">${date}</span>
                    <h4 class="blog-list-item-title">${post.title}</h4>
                </div>
                <i class="fas fa-chevron-right blog-list-item-arrow"></i>
            `;

            // Click listener to change active post
            item.addEventListener('click', () => {
                // Do nothing if already active
                if (item.classList.contains('active')) return;

                // Deactivate current active item
                listPane.querySelector('.blog-list-item.active').classList.remove('active');
                // Activate clicked item
                item.classList.add('active');

                // Trigger smooth detail transition
                detailPane.classList.remove('animating');
                void detailPane.offsetWidth; // Force reflow
                updateDetailPane(post);
                detailPane.classList.add('animating');
            });

            listItemsContainer.appendChild(item);
        });

        // Add 'Read More on Medium' button below list items
        const viewAllBtn = document.createElement('a');
        viewAllBtn.href = "https://medium.com/@dhivs25";
        viewAllBtn.target = "_blank";
        viewAllBtn.className = "blog-view-all-btn";
        viewAllBtn.innerHTML = `Read More <i class="fas fa-external-link-alt"></i>`;
        listPane.appendChild(viewAllBtn);

        // Initialize with first post details
        if (posts.length > 0) {
            updateDetailPane(posts[0]);
        }
    }

    fetchMediumPosts();

    // 8. Fetch GitHub Pinned Repositories
    const projectsContainer = document.getElementById('projects-container');
    const githubUser = 'Dhivakar2005';
    const githubPinnedApi = `https://gh-pinned-repos.egoist.dev/?username=${githubUser}`;

    const projectImages = [
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ];

    async function fetchGitHubProjects() {
        if (!projectsContainer) return;

        try {
            // First attempt: Try fetching Pinned Repositories via community API
            const pinnedResponse = await fetch(`https://gh-pinned-repos.egoist.dev/?username=${githubUser}`);
            const pinnedData = await pinnedResponse.json();

            if (Array.isArray(pinnedData) && pinnedData.length > 0) {
                renderProjects(pinnedData, true);
            } else {
                // Second attempt: Fallback to official API for latest repos if pinned fails
                const response = await fetch(`https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=10`);
                const allRepos = await response.json();
                if (Array.isArray(allRepos)) {
                    const repos = allRepos.filter(repo => !repo.fork).slice(0, 3);
                    renderProjects(repos, false);
                }
            }
        } catch (error) {
            console.error('Error fetching GitHub projects:', error);
            // Robust Fallback: Show premium static projects if API fails
            showFallbackProjects();
        }
    }

    function renderProjects(data, isPinned) {
        projectsContainer.innerHTML = '';
        data.slice(0, 3).forEach((repo, index) => {
            const article = document.createElement('div');
            article.className = `project-card fade-up visible`;
            article.style.transitionDelay = `${index * 0.1}s`;

            const imageUrl = projectImages[index % projectImages.length];
            const name = isPinned ? repo.repo : repo.name;
            const link = isPinned ? repo.link : repo.html_url;
            const desc = isPinned ? repo.description : (repo.description || 'Full stack development project focused on performance and user experience.');
            const shortDesc = desc.length > 60 ? desc.substring(0, 60) + '...' : desc;
            const lang = isPinned ? repo.language : (repo.language || 'Software');

            article.innerHTML = `
                <div class="project-img-wrapper">
                    <img src="${imageUrl}" alt="${name}" class="project-img">
                    <div class="project-overlay">
                        <a href="${link}" target="_blank" class="btn btn-primary small">View Project</a>
                    </div>
                </div>
                <div class="project-info glass-card">
                    <h3 class="project-title">${name.replace(/-/g, ' ')}</h3>
                    <p class="project-desc">${shortDesc}</p>
                    <div class="project-tags">
                        <span>${lang}</span>
                    </div>
                </div>
            `;
            projectsContainer.appendChild(article);
        });
    }

    function showFallbackProjects() {
        projectsContainer.innerHTML = `
            <div class="project-card fade-up visible">
                <div class="project-img-wrapper">
                    <img src="${projectImages[0]}" alt="Project" class="project-img">
                    <div class="project-overlay">
                        <a href="https://github.com/Dhivakar2005" target="_blank" class="btn btn-primary small">View GitHub</a>
                    </div>
                </div>
                <div class="project-info glass-card">
                    <h3 class="project-title">AI & Web Integration</h3>
                    <p class="project-desc">Advanced full-stack applications merging AI with web frameworks.</p>
                    <div class="project-tags"><span>TypeScript</span></div>
                </div>
            </div>
            <div class="project-card fade-up visible" style="transition-delay: 0.1s">
                <div class="project-img-wrapper">
                    <img src="${projectImages[1]}" alt="Project" class="project-img">
                    <div class="project-overlay">
                        <a href="https://github.com/Dhivakar2005" target="_blank" class="btn btn-primary small">View GitHub</a>
                    </div>
                </div>
                <div class="project-info glass-card">
                    <h3 class="project-title">Smart Dashboards</h3>
                    <p class="project-desc">High-performance data visualization for real-time analytics.</p>
                    <div class="project-tags"><span>React</span></div>
                </div>
            </div>
        `;
    }

    // 9. Skills Tab Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // 10. Certificates Slider
    const slider = document.getElementById('certificates-slider');
    const prevBtn = document.getElementById('certificates-prev');
    const nextBtn = document.getElementById('certificates-next');

    if (slider && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            slider.scrollBy({
                left: -324, // width of card (300px) + gap (24px)
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', () => {
            slider.scrollBy({
                left: 324,
                behavior: 'smooth'
            });
        });
    }

    // 11. Hero CSS Radial Mask Reveal Animation
    const initHeroRevealAnimation = () => {
        const SPOTLIGHT_RADIUS = 340;

        // Mock useRef values to store raw, eased (smooth), and trail positions
        const raw = { current: { x: -999, y: -999 } };
        const smooth = { current: { x: -999, y: -999 } };
        const trail1 = { current: { x: -999, y: -999 } };
        const trail2 = { current: { x: -999, y: -999 } };

        // Mock refs for DOM elements
        const mainRevealRef = { current: document.getElementById('reveal-main') };
        const trail1Ref = { current: document.getElementById('reveal-trail-1') };
        const trail2Ref = { current: document.getElementById('reveal-trail-2') };

        const hero = document.getElementById('home');
        if (!hero || !mainRevealRef.current) return;

        let isTouchTracking = false;
        let animationFrameId = null;

        // Helper to check for coarse-pointer devices and get main radius
        const getMainRadius = () => {
            if (window.matchMedia('(pointer: coarse)').matches) {
                const vw = window.innerWidth * 0.58;
                return Math.min(vw, 240);
            }
            return SPOTLIGHT_RADIUS;
        };

        // Pointer move event handler
        const handlePointerMove = (e) => {
            const rect = hero.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (e.pointerType === 'touch') {
                if (isTouchTracking) {
                    raw.current.x = x;
                    raw.current.y = y;
                }
            } else {
                // Mouse/trackpad/pen: continuously update the raw position
                raw.current.x = x;
                raw.current.y = y;
            }
        };

        // Pointer down event handler (touch-only activation)
        const handlePointerDown = (e) => {
            if (e.pointerType === 'touch') {
                isTouchTracking = true;
                const rect = hero.getBoundingClientRect();
                const touchX = e.clientX - rect.left;
                const touchY = e.clientY - rect.top;

                // Update the reveal immediately to the touch location
                raw.current.x = touchX;
                raw.current.y = touchY;
                smooth.current.x = touchX;
                smooth.current.y = touchY;
                trail1.current.x = touchX;
                trail1.current.y = touchY;
                trail2.current.x = touchX;
                trail2.current.y = touchY;

                if (hero.setPointerCapture) {
                    hero.setPointerCapture(e.pointerId);
                }
            }
        };

        // Pointer up/cancel event handler
        const handlePointerEnd = (e) => {
            if (e.pointerType === 'touch') {
                isTouchTracking = false;
                if (hero.releasePointerCapture) {
                    try {
                        hero.releasePointerCapture(e.pointerId);
                    } catch (err) {}
                }
            }
        };

        // Attach event listeners
        hero.addEventListener('pointerdown', handlePointerDown);
        hero.addEventListener('pointermove', handlePointerMove);
        hero.addEventListener('pointerup', handlePointerEnd);
        hero.addEventListener('pointercancel', handlePointerEnd);

        // One single requestAnimationFrame loop
        const animate = () => {
            // Interpolate smooth toward raw position
            smooth.current.x += (raw.current.x - smooth.current.x) * 0.11;
            smooth.current.y += (raw.current.y - smooth.current.y) * 0.11;

            // First trail follows smooth position
            trail1.current.x += (smooth.current.x - trail1.current.x) * 0.075;
            trail1.current.y += (smooth.current.y - trail1.current.y) * 0.075;

            // Second trail follows first trail
            trail2.current.x += (trail1.current.x - trail2.current.x) * 0.055;
            trail2.current.y += (trail1.current.y - trail2.current.y) * 0.055;

            // Calculate current radii
            const mainRadius = getMainRadius();
            const r1 = mainRadius * 0.78;
            const r2 = mainRadius * 0.58;

            // Directly update CSS properties on DOM elements inside the requestAnimationFrame loop
            if (mainRevealRef.current) {
                mainRevealRef.current.style.setProperty('--x', `${smooth.current.x}px`);
                mainRevealRef.current.style.setProperty('--y', `${smooth.current.y}px`);
                mainRevealRef.current.style.setProperty('--radius', `${mainRadius}px`);
            }
            if (trail1Ref.current) {
                trail1Ref.current.style.setProperty('--x', `${trail1.current.x}px`);
                trail1Ref.current.style.setProperty('--y', `${trail1.current.y}px`);
                trail1Ref.current.style.setProperty('--radius', `${r1}px`);
            }
            if (trail2Ref.current) {
                trail2Ref.current.style.setProperty('--x', `${trail2.current.x}px`);
                trail2Ref.current.style.setProperty('--y', `${trail2.current.y}px`);
                trail2Ref.current.style.setProperty('--radius', `${r2}px`);
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        // Start animation loop on mount (load/init)
        animate();

        // Cleanup on unmount/unload
        const cleanup = () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
            hero.removeEventListener('pointerdown', handlePointerDown);
            hero.removeEventListener('pointermove', handlePointerMove);
            hero.removeEventListener('pointerup', handlePointerEnd);
            hero.removeEventListener('pointercancel', handlePointerEnd);
        };

        window.addEventListener('pagehide', cleanup);
    };

    // Initialize Hero Reveal Animation after assets loaded
    window.addEventListener('load', () => {
        initHeroRevealAnimation();
    });

    // 12. Project Details Popup Modal
    const projectModal = document.getElementById('project-modal');
    if (projectModal) {
        const modalImg = document.getElementById('project-modal-img');
        const modalTitle = document.getElementById('project-modal-title');
        const modalDesc = document.getElementById('project-modal-desc');
        const modalTags = document.getElementById('project-modal-tags');
        const modalLink = document.getElementById('project-modal-link');
        const modalLive = document.getElementById('project-modal-live');
        const modalClose = document.getElementById('project-modal-close');
        const modalBackdrop = projectModal.querySelector('.project-modal-backdrop');

        const openProjectModal = (card) => {
            const title = card.dataset.title || '';
            const desc = card.dataset.desc || '';
            const img = card.dataset.img || '';
            const link = (card.dataset.link || '').trim();
            const live = (card.dataset.live || '').trim();
            const tags = (card.dataset.tags || '').split(',').map((t) => t.trim()).filter(Boolean);

            modalTitle.textContent = title;
            modalDesc.textContent = desc;
            modalImg.src = img;
            modalImg.alt = title;
            if (modalLink) {
                if (link) {
                    modalLink.href = link;
                    modalLink.hidden = false;
                } else {
                    modalLink.removeAttribute('href');
                    modalLink.hidden = true;
                }
            }
            if (modalLive) {
                if (live) {
                    modalLive.href = live;
                    modalLive.hidden = false;
                } else {
                    modalLive.removeAttribute('href');
                    modalLive.hidden = true;
                }
            }
            modalTags.innerHTML = tags.map((tag) => `<span class="tag">${tag}</span>`).join('');

            projectModal.classList.add('active');
            projectModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const closeProjectModal = () => {
            projectModal.classList.remove('active');
            projectModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        document.querySelectorAll('.project-card[data-title]').forEach((card) => {
            card.addEventListener('click', () => openProjectModal(card));
        });

        if (modalClose) modalClose.addEventListener('click', closeProjectModal);
        if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && projectModal.classList.contains('active')) {
                closeProjectModal();
            }
        });
    }

    // 13. Achievements Popup Modal
    const achievementsModal = document.getElementById('achievements-modal');
    const achievementsBtn = document.getElementById('achievements-btn');
    if (achievementsModal && achievementsBtn) {
        const achClose = document.getElementById('achievements-modal-close');
        const achBackdrop = achievementsModal.querySelector('.project-modal-backdrop');

        const openAchievements = () => {
            achievementsModal.classList.add('active');
            achievementsModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const closeAchievements = () => {
            achievementsModal.classList.remove('active');
            achievementsModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        achievementsBtn.addEventListener('click', openAchievements);
        if (achClose) achClose.addEventListener('click', closeAchievements);
        if (achBackdrop) achBackdrop.addEventListener('click', closeAchievements);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && achievementsModal.classList.contains('active')) {
                closeAchievements();
            }
        });
    }

    // fetchGitHubProjects(); // Commented out to keep manual HTML control
});
