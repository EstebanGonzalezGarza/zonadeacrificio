/* ================================================================
   ZONA DE SACRIFÃCIO - Main JavaScript
   Interactive Features, Animations & Functionality
   ================================================================ */

// ================================================================
// STATE MANAGEMENT
// ================================================================
const state = {
    currentCarouselIndex: 0,
    carouselAutoplay: true,
    carouselInterval: null,
    galleryIndex: 0,
    galleryInterval: null,
    currentLanguage: localStorage.getItem('zonaDeSacrificioLanguage') || 'pt',
    audioPlaying: false,
    scrollProgress: 0,
};

// ================================================================
// DOM ELEMENTS
// ================================================================
let elements = {
    navbar: document.getElementById('navbar'),
    hamburger: document.getElementById('hamburger'),
    navMenu: document.getElementById('navMenu'),
    carousel: document.getElementById('carousel'),
    carouselItems: document.querySelectorAll('.carousel-item'),
    carouselIndicators: document.querySelectorAll('.indicator'),
    prevBtn: document.getElementById('prevCarousel'),
    nextBtn: document.getElementById('nextCarousel'),
    galleryTrack: document.getElementById('galleryTrack'),
    prevGallery: document.getElementById('prevGallery'),
    nextGallery: document.getElementById('nextGallery'),
    videoGrid: document.getElementById('videoGrid'),
    audioBtn: document.getElementById('audioBtn'),
    backgroundAudio: document.getElementById('backgroundAudio'),
    audioControl: document.getElementById('audioControl'),
    testimonialForm: document.getElementById('testimonialForm'),
    formMessage: document.getElementById('formMessage'),
    backToTopBtn: document.getElementById('backToTop'),
    langBtns: document.querySelectorAll('.lang-btn'),
    scrollProgress: document.querySelector('.scroll-progress'),
};

function refreshElements() {
    elements = {
        ...elements,
        carousel: document.getElementById('carousel'),
        carouselItems: document.querySelectorAll('.carousel-item'),
        carouselIndicators: document.querySelectorAll('.indicator'),
        galleryTrack: document.getElementById('galleryTrack'),
        prevGallery: document.getElementById('prevGallery'),
        nextGallery: document.getElementById('nextGallery'),
        videoGrid: document.getElementById('videoGrid'),
    };
}

// ================================================================
// INITIALIZATION
// ================================================================
document.addEventListener('DOMContentLoaded', async () => {
    await initializeMediaPipeline();
    initializeAudioPlayer();
    initializeLanguageSystem();
    initializeNavigation();
    initializeFormHandling();
    initializeScrollEffects();
    initializeParticleCursor();
    initializeParticleEffect();
    initializeAccessibility();
});

// ================================================================
// DYNAMIC MEDIA PIPELINE
// ================================================================
async function initializeMediaPipeline() {
    const images = await fetchMediaList('img/', ['.jpg', '.jpeg', '.png', '.webp', '.avif']);
    const videos = await fetchMediaList('vid/', ['.mp4', '.webm', '.mov']);

    if (!images.length) {
        showMediaWarning();
    }

    const heroImages = images.filter((src) => {
        const name = src.split('/').pop() || '';
        return name.toLowerCase().startsWith('hero');
    });
    const galleryImages = images.filter((src) => {
        const name = src.split('/').pop() || '';
        return /galeria|geleria/i.test(name);
    });

    injectHeroCarousel(heroImages.length ? heroImages : images);
    injectSynopsisImage(images);
    injectCastImage(images);
    injectGalleryCarousel(galleryImages.length ? galleryImages : images);
    injectVideoGallery(videos, images);
    setBodyBackground(galleryImages.length ? galleryImages : images);

    refreshElements();
    initializeCarousel();
    initializeGalleryCarousel();
}

function setBodyBackground(images) {
    if (!images.length) return;
    let index = 0;
    const pick = () => {
        const src = images[index % images.length];
        document.body.style.setProperty('--bg-image', `url('${src}')`);
        index += 1;
    };
    pick();
    if (window.__bgCycleTimer) {
        clearInterval(window.__bgCycleTimer);
    }
    window.__bgCycleTimer = setInterval(pick, 9000);
}

function showMediaWarning() {
    const hero = document.querySelector('.hero-title');
    if (!hero) return;
    const note = document.createElement('p');
    note.className = 'media-warning';
    note.textContent = location.protocol === 'file:'
        ? 'MÃ­dia nÃ£o carregou. Abra o projeto com servidor local (ex: python -m http.server) para permitir leitura de /img/manifest.json.'
        : 'MÃ­dia nÃ£o carregou. Verifique /img/manifest.json e /vid/manifest.json.';
    hero.appendChild(note);
}

async function fetchMediaList(folder, extensions) {
    const normalized = folder.endsWith('/') ? folder : `${folder}/`;
    const manifestCandidates = [
        `${normalized}manifest.json`,
        `./${normalized}manifest.json`,
    ];

    for (const manifestUrl of manifestCandidates) {
        const manifest = await tryFetchJson(manifestUrl);
        if (Array.isArray(manifest) && manifest.length) {
            return manifest.map((name) => `${normalized}${name}`);
        }
    }

    const listingHtml = await tryFetchText(normalized);
    if (!listingHtml) {
        return [];
    }

    const matches = Array.from(listingHtml.matchAll(/href="([^"]+)"/g))
        .map((match) => match[1])
        .filter((href) => href && !href.startsWith('?') && !href.startsWith('/'))
        .map((href) => decodeURIComponent(href));

    const media = matches
        .filter((href) => extensions.some((ext) => href.toLowerCase().endsWith(ext)))
        .map((href) => `${normalized}${href}`);

    return Array.from(new Set(media));
}

async function tryFetchJson(url) {
    try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) return null;
        return await res.json();
    } catch (error) {
        return null;
    }
}

async function tryFetchText(url) {
    try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) return null;
        return await res.text();
    } catch (error) {
        return null;
    }
}

function injectHeroCarousel(images) {
    if (!elements.carousel) return;
    elements.carousel.innerHTML = '';

    if (!images.length) {
        elements.carousel.innerHTML = '<div class="carousel-item active"><div class="carousel-overlay"></div></div>';
        return;
    }

    images.forEach((src, index) => {
        const item = document.createElement('div');
        item.className = `carousel-item${index === 0 ? ' active' : ''}`;

        const img = document.createElement('img');
        img.src = src;
        img.alt = `Scene ${index + 1}`;
        img.loading = index === 0 ? 'eager' : 'lazy';
        img.className = 'painterly-media';
        img.dataset.parallax = '0.2';

        const overlay = document.createElement('div');
        overlay.className = 'carousel-overlay';

        item.appendChild(img);
        item.appendChild(overlay);
        elements.carousel.appendChild(item);
    });

    const indicators = document.getElementById('carouselIndicators');
    if (indicators) {
        indicators.innerHTML = '';
        images.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `indicator${index === 0 ? ' active' : ''}`;
            dot.dataset.slide = index.toString();
            dot.setAttribute('aria-label', `Slide ${index + 1}`);
            indicators.appendChild(dot);
        });
    }
}

function injectSynopsisImage(images) {
    const slot = document.querySelector('[data-media-slot="synopsis"]');
    if (!slot) return;
    slot.innerHTML = '';

    if (!images.length) return;
    const preferred = images.find((src) => /sinopsis/i.test(src));
    const img = document.createElement('img');
    img.src = preferred || images[0];
    img.alt = 'Synopsis visual';
    img.loading = 'lazy';
    img.className = 'painterly-media';
    img.dataset.parallax = '0.15';
    slot.appendChild(img);
}

function injectCastImage(images) {
    const slot = document.querySelector('[data-media-slot="cast-featured"]');
    if (!slot) return;
    slot.innerHTML = '';

    const elencoImage = images.find((src) => /elenco\.png$/i.test(src)) || images.find((src) => /elenco/i.test(src));
    const fallback = images.length > 1 ? images[1] : images[0];
    const selected = elencoImage || 'img/Elenco.png' || fallback;
    if (!selected) return;
    const img = document.createElement('img');
    img.src = selected;
    img.alt = 'Cast portrait';
    img.loading = 'lazy';
    img.className = 'painterly-media';
    img.dataset.parallax = '0.12';
    slot.appendChild(img);
    slot.style.backgroundImage = `url('${selected}')`;
    slot.style.backgroundSize = 'cover';
    slot.style.backgroundPosition = 'center';
}

function injectGalleryCarousel(images) {
    if (!elements.galleryTrack) return;
    elements.galleryTrack.innerHTML = '';

    if (!images.length) return;
    images.forEach((src, index) => {
        const slide = document.createElement('div');
        slide.className = 'gallery-slide';

        const img = document.createElement('img');
        img.src = src;
        img.alt = `Gallery ${index + 1}`;
        img.loading = index === 0 ? 'eager' : 'lazy';
        img.className = 'painterly-media';
        img.dataset.parallax = '0.12';

        slide.appendChild(img);
        elements.galleryTrack.appendChild(slide);
    });
}

function injectVideoGallery(videos, images) {
    if (!elements.videoGrid) return;
    elements.videoGrid.innerHTML = '';

    if (!videos.length) {
        const empty = document.createElement('p');
        empty.textContent = 'Adicione vÃ­deos em /vid para preencher esta galeria.';
        empty.className = 'video-empty';
        elements.videoGrid.appendChild(empty);
        return;
    }

    videos.forEach((src, index) => {
        const item = document.createElement('div');
        item.className = 'video-item';

        const thumb = document.createElement('div');
        thumb.className = 'video-thumbnail';

        const video = document.createElement('video');
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.className = 'painterly-media';
        if (images.length) {
            video.poster = images[index % images.length];
        }

        item.addEventListener('mouseenter', () => {
            video.play().catch(() => {});
        });
        item.addEventListener('mouseleave', () => {
            video.pause();
        });

        const overlay = document.createElement('div');
        overlay.className = 'play-overlay';
        overlay.innerHTML = '<svg viewBox="0 0 24 24" width="48" height="48"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';

        thumb.appendChild(video);
        thumb.appendChild(overlay);
        item.appendChild(thumb);
        elements.videoGrid.appendChild(item);
    });
}

// ================================================================
// CAROUSEL - HERO SECTION
// ================================================================
function initializeCarousel() {
    if (!elements.carouselItems.length) {
        return;
    }

    // Show first slide immediately
    showCarouselSlide(0);

    // Auto-play carousel
    startCarouselAutoplay();
    
    // Manual controls
    if (elements.prevBtn) {
        elements.prevBtn.addEventListener('click', () => {
            stopCarouselAutoplay();
            previousCarouselSlide();
            startCarouselAutoplay();
        });
    }
    
    if (elements.nextBtn) {
        elements.nextBtn.addEventListener('click', () => {
            stopCarouselAutoplay();
            nextCarouselSlide();
            startCarouselAutoplay();
        });
    }
    
    // Indicator clicks
    elements.carouselIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopCarouselAutoplay();
            showCarouselSlide(index);
            startCarouselAutoplay();
        });
    });
    
    // Pause on hover
    if (elements.carousel) {
        elements.carousel.addEventListener('mouseenter', () => {
            stopCarouselAutoplay();
        });
        
        elements.carousel.addEventListener('mouseleave', () => {
            startCarouselAutoplay();
        });
        
        // Touch support for mobile
        let touchStartX = 0;
        elements.carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
        });
        
        elements.carousel.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            if (touchStartX - touchEndX > 50) {
                stopCarouselAutoplay();
                nextCarouselSlide();
                startCarouselAutoplay();
            } else if (touchEndX - touchStartX > 50) {
                stopCarouselAutoplay();
                previousCarouselSlide();
                startCarouselAutoplay();
            }
        });
    }
}

function startCarouselAutoplay() {
    if (!elements.carouselItems.length) return;
    if (!state.carouselAutoplay) {
        state.carouselAutoplay = true;
    }
    
    if (state.carouselInterval) {
        clearInterval(state.carouselInterval);
    }
    
    state.carouselInterval = setInterval(() => {
        if (state.carouselAutoplay) {
            nextCarouselSlide();
        }
    }, 4000); // 4 seconds per slide
}

function stopCarouselAutoplay() {
    if (state.carouselInterval) {
        clearInterval(state.carouselInterval);
        state.carouselInterval = null;
    }
}

function showCarouselSlide(index) {
    if (!elements.carouselItems.length) return;
    // Ensure index is within bounds
    state.currentCarouselIndex = (index % elements.carouselItems.length + elements.carouselItems.length) % elements.carouselItems.length;

    // Update all carousel items
    elements.carouselItems.forEach((item, i) => {
        if (i === state.currentCarouselIndex) {
            item.classList.add('active');
            item.style.opacity = '1';
            item.style.zIndex = '1';
        } else {
            item.classList.remove('active');
            item.style.opacity = '0';
            item.style.zIndex = '0';
        }
    });
    
    // Update indicators
    elements.carouselIndicators.forEach((indicator, i) => {
        if (i === state.currentCarouselIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

function nextCarouselSlide() {
    state.currentCarouselIndex = (state.currentCarouselIndex + 1) % elements.carouselItems.length;
    showCarouselSlide(state.currentCarouselIndex);
}

function previousCarouselSlide() {
    state.currentCarouselIndex = (state.currentCarouselIndex - 1 + elements.carouselItems.length) % elements.carouselItems.length;
    showCarouselSlide(state.currentCarouselIndex);
}

function initializeGalleryCarousel() {
    if (!elements.galleryTrack) return;
    const slides = elements.galleryTrack.querySelectorAll('.gallery-slide');
    if (!slides.length) return;

    const updateTrack = () => {
        elements.galleryTrack.style.transform = `translateX(-${state.galleryIndex * 100}vw)`;
    };

    const goNext = () => {
        state.galleryIndex = (state.galleryIndex + 1) % slides.length;
        updateTrack();
    };

    const goPrev = () => {
        state.galleryIndex = (state.galleryIndex - 1 + slides.length) % slides.length;
        updateTrack();
    };

    if (elements.prevGallery) {
        elements.prevGallery.addEventListener('click', () => {
            goPrev();
            restartGalleryAutoplay(goNext);
        });
    }

    if (elements.nextGallery) {
        elements.nextGallery.addEventListener('click', () => {
            goNext();
            restartGalleryAutoplay(goNext);
        });
    }

    state.galleryInterval = setInterval(goNext, 3800);
    updateTrack();
}

function restartGalleryAutoplay(nextFn) {
    if (state.galleryInterval) {
        clearInterval(state.galleryInterval);
    }
    state.galleryInterval = setInterval(nextFn, 3800);
}

// ================================================================
// AUDIO PLAYER
// ================================================================
function initializeAudioPlayer() {
    elements.audioBtn.addEventListener('click', () => {
        if (state.audioPlaying) {
            elements.backgroundAudio.pause();
            state.audioPlaying = false;
            elements.audioBtn.innerHTML = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
        } else {
            // Try to play - might fail due to autoplay policies
            const playPromise = elements.backgroundAudio.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    state.audioPlaying = true;
                    elements.audioBtn.innerHTML = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>';
                }).catch(error => {
                    console.log('Audio playback failed:', error);
                });
            }
        }
    });
    
    // Handle audio end
    elements.backgroundAudio.addEventListener('ended', () => {
        state.audioPlaying = false;
        elements.audioBtn.innerHTML = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
    });
    
    // Sync playing state
    elements.backgroundAudio.addEventListener('play', () => {
        state.audioPlaying = true;
        elements.audioBtn.innerHTML = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>';
    });
    
    elements.backgroundAudio.addEventListener('pause', () => {
        state.audioPlaying = false;
        elements.audioBtn.innerHTML = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
    });

    // First user interaction unlocks audio
    const unlockAudio = () => {
        if (state.audioPlaying) return;
        const playPromise = elements.backgroundAudio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                state.audioPlaying = true;
                elements.audioBtn.innerHTML = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>';
            }).catch(() => {});
        }
        document.removeEventListener('click', unlockAudio);
        document.removeEventListener('touchstart', unlockAudio);
    };
    document.addEventListener('click', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);
}

// ================================================================
// LANGUAGE SYSTEM
// ================================================================
function initializeLanguageSystem() {
    // Set initial language
    setLanguage(state.currentLanguage);
    
    // Language button listeners
    elements.langBtns.forEach(btn => {
        if (btn.dataset.lang === state.currentLanguage) {
            btn.classList.add('active');
        }
        
        btn.addEventListener('click', () => {
            setLanguage(btn.dataset.lang);
            
            // Update active state
            elements.langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });

        btn.addEventListener('mouseenter', () => {
            playHoverTone();
        });
    });
}

let hoverAudioContext = null;
function playHoverTone() {
    try {
        if (!hoverAudioContext) {
            hoverAudioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        const osc = hoverAudioContext.createOscillator();
        const gain = hoverAudioContext.createGain();
        osc.type = 'sine';
        osc.frequency.value = 740;
        gain.gain.value = 0.05;
        osc.connect(gain);
        gain.connect(hoverAudioContext.destination);
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.0001, hoverAudioContext.currentTime + 0.12);
        osc.stop(hoverAudioContext.currentTime + 0.14);
    } catch (error) {
        // ignore audio errors
    }
}


function setLanguage(lang) {
    state.currentLanguage = lang;
    localStorage.setItem('zonaDeSacrificioLanguage', lang);
    
    // Update all elements with i18n data attributes
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        const translation = getTranslation(key, lang);
        
        // Check if it's a form label or other input
        if (key === 'hero.title') {
            element.innerHTML = translation;
            const plainText = element.textContent.replace(/\s+/g, ' ').trim();
            if (plainText) {
                element.setAttribute('data-text', plainText);
            }
        } else if (element.tagName === 'LABEL' || element.tagName === 'BUTTON') {
            element.textContent = translation;
        } else if (element.tagName === 'INPUT' && element.type === 'submit') {
            element.value = translation;
        } else {
            element.textContent = translation;
        }
    });

    prepareHeroTitleAnimation();
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

function prepareHeroTitleAnimation() {
    const title = document.querySelector('.hero-title h1');
    if (!title) return;

    const segments = Array.from(title.querySelectorAll('.liquid-text'));
    if (!segments.length) return;

    let delay = 0.8;
    const step = 0.32;
    const segmentGap = 0.7;

    segments.forEach((segment) => {
        const original = segment.dataset.originalText || segment.textContent;
        segment.dataset.originalText = original;
        segment.innerHTML = '';

        Array.from(original).forEach((char) => {
            const span = document.createElement('span');
            span.className = char === ' ' ? 'char space' : 'char';
            span.style.animationDelay = `${delay}s`;
            span.textContent = char === ' ' ? '\u00A0' : char;
            segment.appendChild(span);
            delay += step;
        });

        delay += segmentGap;
    });
}

function getTranslation(key, lang) {
    // This function will be populated by translations.js
    if (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) {
        return translations[lang][key];
    }
    return key; // Fallback to key if translation not found
}

// ================================================================
// NAVIGATION
// ================================================================
function initializeNavigation() {
    // Hamburger menu toggle
    elements.hamburger.addEventListener('click', () => {
        elements.hamburger.classList.toggle('active');
        elements.navMenu.classList.toggle('active');
    });
    
    // Close menu when clicked on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            elements.hamburger.classList.remove('active');
            elements.navMenu.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-container')) {
            elements.hamburger.classList.remove('active');
            elements.navMenu.classList.remove('active');
        }
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            elements.navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.12)';
        } else {
            elements.navbar.style.borderBottomColor = 'rgb(51, 51, 51)';
        }
    });

    // Reveal navbar only on top hover
    let revealTimeout;
    document.addEventListener('mousemove', (e) => {
        if (e.clientY < 80) {
            elements.navbar.classList.add('reveal');
            if (revealTimeout) {
                clearTimeout(revealTimeout);
            }
            revealTimeout = setTimeout(() => {
                elements.navbar.classList.remove('reveal');
            }, 1400);
        }
    });
}

// ================================================================
// FORM HANDLING
// ================================================================
function initializeFormHandling() {
    elements.testimonialForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            message: document.getElementById('message').value.trim(),
            timestamp: new Date().toISOString(),
            language: state.currentLanguage,
        };
        
        // Validation
        if (!formData.name || !formData.email || !formData.message) {
            showFormMessage('error', 'Por favor, preencha todos os campos');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showFormMessage('error', 'Por favor, insira um email vÃ¡lido');
            return;
        }
        
        try {
            // Save to localStorage (as example - in production, send to backend)
            const testimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
            testimonials.push(formData);
            localStorage.setItem('testimonials', JSON.stringify(testimonials));
            
            // Clear form
            elements.testimonialForm.reset();
            
            // Show success message
            showFormMessage('success', 'Depoimento enviado com sucesso! Obrigado por compartilhar sua histÃ³ria.');
            
            // Clear message after 5 seconds
            setTimeout(() => {
                elements.formMessage.classList.remove('success', 'error');
                elements.formMessage.style.display = 'none';
            }, 5000);
            
        } catch (error) {
            console.error('Error submitting form:', error);
            showFormMessage('error', 'Erro ao enviar depoimento. Tente novamente.');
        }
    });
}

function showFormMessage(type, message) {
    elements.formMessage.textContent = message;
    elements.formMessage.className = `form-message ${type}`;
    elements.formMessage.style.display = 'block';
}

// ================================================================
// SCROLL EFFECTS
// ================================================================
function initializeScrollEffects() {
    // Scroll progress indicator
    window.addEventListener('scroll', updateScrollProgress);

    // Apply parallax tags broadly
    document.querySelectorAll('section, .section-title, .tech-card, .cast-card, .video-item, .gallery-slide').forEach(element => {
        if (!element.dataset.parallax) {
            element.dataset.parallax = '0.05';
        }
    });

    // Parallax effect on images
    window.addEventListener('scroll', () => {
        document.querySelectorAll('[data-parallax]').forEach(element => {
            const scrollPosition = window.scrollY;
            const elementOffset = element.getBoundingClientRect().top + window.scrollY;
            const distance = elementOffset - scrollPosition;
            const intensity = Number(element.dataset.parallax || 0.2);
            
            if (Math.abs(distance) < window.innerHeight * 2) {
                element.style.setProperty('--parallax-y', `${distance * intensity * 0.2}px`);
            }
        });
    });
    
    // Scroll reveal animations
    observerForReveal();
    
    // Back to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            elements.backToTopBtn.style.opacity = '1';
            elements.backToTopBtn.style.pointerEvents = 'auto';
        } else {
            elements.backToTopBtn.style.opacity = '0';
            elements.backToTopBtn.style.pointerEvents = 'none';
        }
    });
    
    elements.backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    state.scrollProgress = scrolled;
    elements.scrollProgress.style.width = scrolled + '%';
}

function observerForReveal() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, options);
    
    // Observe all sections and main elements for reveal animation
    document.querySelectorAll('section, .tech-card, .cast-card, .video-item').forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });
}

// ================================================================
// SPOTLIGHT CURSOR EFFECT
// ================================================================
function initializeParticleCursor() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const isTouch = window.matchMedia('(hover: none)').matches || 'ontouchstart' in window;
    const maxParticles = isTouch ? 24 : 40;
    const particles = [];
    const container = document.createElement('div');
    container.className = 'cursor-particles';
    document.body.appendChild(container);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let lastHover = null;

    const createParticle = (x, y) => {
        const particle = document.createElement('span');
        particle.className = 'cursor-particle';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.dataset.life = '1';
        container.appendChild(particle);
        particles.push(particle);
    };

    const spawnBurst = (x, y, count) => {
        for (let i = 0; i < count; i += 1) {
            createParticle(x + (Math.random() - 0.5) * 24, y + (Math.random() - 0.5) * 24);
        }
        if (particles.length > maxParticles) {
            particles.splice(0, particles.length - maxParticles).forEach((node) => node.remove());
        }
    };

    const update = () => {
        currentX += (targetX - currentX) * 0.2;
        currentY += (targetY - currentY) * 0.2;

        if (!isTouch) {
            createParticle(currentX, currentY);
        }

        for (let i = particles.length - 1; i >= 0; i -= 1) {
            const particle = particles[i];
            const life = Number(particle.dataset.life) - 0.03;
            particle.dataset.life = life.toString();
            particle.style.opacity = Math.max(0, life).toString();
            if (life <= 0) {
                particle.remove();
                particles.splice(i, 1);
            }
        }

        requestAnimationFrame(update);
    };
    requestAnimationFrame(update);

    if (!isTouch) {
        document.addEventListener('mousemove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;

            const hovered = document.elementFromPoint(e.clientX, e.clientY);
            const media = hovered ? hovered.closest('img, video, .media-slot img, .media-slot video, .painterly-media') : null;
            if (media !== lastHover) {
                if (lastHover) lastHover.classList.remove('hover-zoom-tint');
                if (media) {
                    const isRotateTarget = media.closest('.synopsis-image, .cast-image-container');
                    if (!isRotateTarget) {
                        media.classList.add('hover-zoom-tint');
                    }
                }
                lastHover = media;
            }
        });

        document.addEventListener('mouseleave', () => {
            if (lastHover) {
                lastHover.classList.remove('hover-zoom-tint');
                lastHover = null;
            }
        });
        return;
    }

    const handleTouch = (touch) => {
        targetX = touch.clientX;
        targetY = touch.clientY;
        spawnBurst(targetX, targetY, 6);
    };

    document.addEventListener('touchstart', (e) => {
        if (e.touches[0]) handleTouch(e.touches[0]);
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
        if (e.touches[0]) handleTouch(e.touches[0]);
    }, { passive: true });
}

// ================================================================
// PARTICLE EFFECT
// ================================================================
function initializeParticleEffect() {
    const container = document.querySelector('.particle-container');
    const particleCount = 10;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `floatParticle ${5 + Math.random() * 10}s infinite linear`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(particle);
    }
    
    // Add animation keyframes if not already present
    if (!document.querySelector('style[data-particles]')) {
        const style = document.createElement('style');
        style.setAttribute('data-particles', 'true');
        style.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translateY(0px) translateX(0px);
                    opacity: 0;
                }
                10% {
                    opacity: 0.3;
                }
                90% {
                    opacity: 0.3;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ================================================================
// LAZY LOADING
// ================================================================
function initializeAccessibility() {
    // Lazy load images
    const lazyImages = document.querySelectorAll('img[data-srcset], img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.srcset) {
                        img.srcset = img.dataset.srcset;
                    }
                    img.loading = 'lazy'; // Fallback
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            if (img.dataset.srcset) {
                img.srcset = img.dataset.srcset;
            }
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            elements.hamburger.classList.remove('active');
            elements.navMenu.classList.remove('active');
        }
    });
    
    // Focus management
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
}

// ================================================================
// UTILITY FUNCTIONS
// ================================================================

/**
 * Smooth scroll to element
 */
function smoothScroll(element) {
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Debounce function for performance
 */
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

/**
 * Throttle function for performance
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ================================================================
// EVENT LISTENERS - Performance Optimized
// ================================================================

// Horizontal scroll indicator (for parallax effect)
window.addEventListener('scroll', throttle(updateScrollProgress, 50));

// Resize handling
window.addEventListener('resize', debounce(() => {
    // Recalculate any responsive measurements
    console.log('Window resized');
}, 250));

// ================================================================
// PAGE UNLOAD
// ================================================================
window.addEventListener('beforeunload', () => {
    // Save state
    localStorage.setItem('zonaSiteState', JSON.stringify(state));
});

// ================================================================
// CONSOLE MESSAGE
// ================================================================
console.log('%cZONA DE SACRIFÃCIO', 'font-size: 20px; color: #e6e6e6; font-weight: 600;');
console.log('%cUma denÃºncia crÃ­tica sobre a devastaÃ§Ã£o ambiental', 'font-size: 14px; color: #cccccc;');
console.log('%cBuilt with HTML5, CSS3 & Vanilla JavaScript', 'font-size: 12px; color: #888888;');

