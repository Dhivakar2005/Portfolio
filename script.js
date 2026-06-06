document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if(mobileMenuBtn.querySelector('i')) {
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // 2. Sticky Navbar & Active Link
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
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
    const form = document.getElementById('contact-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Sent Successfully <i class="fas fa-check"></i>';
            btn.style.background = '#4caf50';
            btn.style.color = 'white';
            
            setTimeout(() => {
                form.reset();
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.color = '';
            }, 3000);
        });
    }

    // 7. Fetch Medium Blog Posts
    const blogContainer = document.getElementById('blog-container');
    const mediumRssUrl = 'https://medium.com/feed/@dhivs25';
    const rss2jsonApi = `https://api.rss2json.com/v1/api.json?rss_url=${mediumRssUrl}`;

    async function fetchMediumPosts() {
        if (!blogContainer) return;

        try {
            const response = await fetch(rss2jsonApi);
            const data = await response.json();

            if (data.status === 'ok') {
                blogContainer.innerHTML = '';
                // Get only first 3 posts
                const posts = data.items.slice(0, 3);

                posts.forEach((post, index) => {
                    const date = new Date(post.pubDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                    });

                    // Extract first image from content if thumbnail is missing
                    let imageUrl = post.thumbnail;
                    if (!imageUrl || imageUrl.includes('stat?event')) {
                        const div = document.createElement('div');
                        div.innerHTML = post.content;
                        const img = div.querySelector('img');
                        imageUrl = img ? img.src : 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                    }

                    // Clean description (remove HTML tags)
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = post.description;
                    let excerpt = tempDiv.textContent || tempDiv.innerText || "";
                    excerpt = excerpt.substring(0, 70) + '...';

                    const article = document.createElement('article');
                    article.className = `blog-card glass-card fade-up visible`;
                    article.style.transitionDelay = `${index * 0.1}s`;

                    article.innerHTML = `
                        <div class="blog-img">
                            <img src="${imageUrl}" alt="${post.title}" onerror="this.src='https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
                        </div>
                        <div class="blog-content">
                            <div class="blog-meta">
                                <span><i class="far fa-calendar-alt"></i> ${date}</span>
                                <span><i class="far fa-user"></i> ${post.author}</span>
                            </div>
                            <h3 class="blog-title"><a href="${post.link}" target="_blank">${post.title}</a></h3>
                            <p class="blog-excerpt">${excerpt}</p>
                            <a href="${post.link}" target="_blank" class="read-more">Read More <i class="fas fa-arrow-right"></i></a>
                        </div>
                    `;
                    blogContainer.appendChild(article);
                });
            } else {
                throw new Error('Failed to fetch posts');
            }
        } catch (error) {
            console.error('Error fetching Medium posts:', error);
            blogContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">Unable to load posts. <a href="https://medium.com/@dhivs25" target="_blank" style="color: var(--accent-color);">Visit my Medium profile</a></p>';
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

    // fetchGitHubProjects(); // Commented out to keep manual HTML control
});
