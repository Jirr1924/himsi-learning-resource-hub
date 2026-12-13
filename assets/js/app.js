// Logika HIMSI Learning Hub
// Data dimuat lebih dulu dari data.js.

let currentAboutStepIndex = 0;
let selectedCategory = 'all';
let currentActiveSection = 'home';
let navClickLockTimer = null;
let isNavClickLocked = false;

document.addEventListener('DOMContentLoaded', () => {
    renderCourses();
    renderPartners();
    renderAboutStep();
    handleHeroTypingEffect();
    handleNavbarScroll();
    updateActiveSectionOnScroll();
    requestAnimationFrame(() => positionSlidingPill(currentActiveSection));
});

window.addEventListener('resize', () => {
    positionSlidingPill(currentActiveSection);
});

// -------------------------------------------------------------------------
// LOGIKA ACTIVE PILL INDICATOR PADA NAVBAR (SLIDING PILL, SCROLL SPY & CLICK)
// -------------------------------------------------------------------------
function positionSlidingPill(sectionId) {
    const pill = document.getElementById('navSlidingPill');
    const activeLink = document.querySelector(`.nav-link-item[data-nav-target="${sectionId}"]`);
    if (!pill || !activeLink || activeLink.offsetWidth === 0) return;

    pill.style.width = `${activeLink.offsetWidth}px`;
    pill.style.transform = `translateX(${activeLink.offsetLeft}px)`;
}

window.setActiveNavLink = function(sectionId, fromClick = false) {
    currentActiveSection = sectionId;

    if (fromClick) {
        isNavClickLocked = true;
        clearTimeout(navClickLockTimer);
        navClickLockTimer = setTimeout(() => {
            isNavClickLocked = false;
        }, 900);
    }

    const desktopLinks = document.querySelectorAll('.nav-link-item');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link-item');

    desktopLinks.forEach(link => {
        const isActive = link.dataset.navTarget === sectionId;
        if (isActive) {
            link.className = 'nav-link-item relative z-10 px-4 py-2 rounded-full text-[#072116] font-bold transition-colors duration-300 whitespace-nowrap';
        } else {
            link.className = 'nav-link-item relative z-10 px-4 py-2 rounded-full text-white/85 hover:text-amber-300 font-medium transition-colors duration-300 whitespace-nowrap';
        }
    });

    mobileLinks.forEach(link => {
        const isActive = link.dataset.navTarget === sectionId;
        if (isActive) {
            link.className = 'mobile-nav-link-item block px-4 py-2.5 rounded-full text-sm font-bold bg-amber-400 text-[#072116] shadow-sm transition-all';
        } else {
            link.className = 'mobile-nav-link-item block px-4 py-2.5 rounded-full text-sm font-semibold text-white/90 hover:bg-white/10 transition-all';
        }
    });

    positionSlidingPill(sectionId);
};

function updateActiveSectionOnScroll() {
    if (isNavClickLocked) return;

    const sections = ['home', 'courses', 'partners', 'about'];
    const scrollOffset = window.scrollY + (window.innerHeight * 0.35);
    let activeId = 'home';

    for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY;
            if (scrollOffset >= top) {
                activeId = id;
            }
        }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        activeId = 'about';
    }

    window.setActiveNavLink(activeId, false);
}

function handleNavbarScroll() {
    const inner = document.getElementById('navbarInner');
    if (!inner) return;

    if (window.scrollY > 20) {
        inner.classList.remove('bg-[#072116]/85');
        inner.classList.add('bg-[#051810]/90', 'shadow-[0_18px_44px_rgba(2,10,7,0.65),inset_0_1px_0_rgba(255,255,255,0.22)]', 'border-white/25');
    } else {
        inner.classList.remove('bg-[#051810]/90', 'shadow-[0_18px_44px_rgba(2,10,7,0.65),inset_0_1px_0_rgba(255,255,255,0.22)]', 'border-white/25');
        inner.classList.add('bg-[#072116]/85');
    }

    updateActiveSectionOnScroll();
}

window.addEventListener('scroll', handleNavbarScroll);

// -------------------------------------------------------------------------
// 9.6. FUNGSI HERO TYPING EFFECT (Animasi Mengetik Teks Tech Stack)
// -------------------------------------------------------------------------
const techStacks = [
    "React.js & Tailwind CSS",
    "Node.js & Express.js",
    "Python & Data Science",
    "Laravel & PostgreSQL",
    "Flutter & Mobile App",
    "Docker & Cyber Security",
    "Next.js & TypeScript",
    "UI/UX & Figma Design"
];

let stackIndex = 0;
let charIndex = 0;
let isDeleting = false;

function handleHeroTypingEffect() {
    const textElement = document.getElementById('heroTypingText');
    if (!textElement) return;

    const currentText = techStacks[stackIndex];

    if (isDeleting) {
        textElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentText.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stackIndex = (stackIndex + 1) % techStacks.length;
        typingSpeed = 400;
    }

    setTimeout(handleHeroTypingEffect, typingSpeed);
}

// -------------------------------------------------------------------------
// 9.7. FUNGSI RENDER KARTU COURSE
// -------------------------------------------------------------------------
function renderCourses() {
    const grid = document.getElementById('courseGrid');
    const emptyState = document.getElementById('emptyState');
    if (!grid) return;

    const filtered = coursesData.filter(course => {
        return selectedCategory === 'all' || course.category === selectedCategory;
    });

    grid.innerHTML = '';

    if (filtered.length === 0) {
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    } else {
        if (emptyState) emptyState.classList.add('hidden');
    }

    filtered.forEach(course => {
        const card = document.createElement('div');
        card.className = "bg-white rounded-2xl border-2 border-slate-200/80 hover:border-[#0d3b28] hover:ring-4 hover:ring-[#0d3b28]/20 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 overflow-hidden flex flex-col justify-between group cursor-pointer";
        card.onclick = () => openModal(course.id);

        const isFree = course.price.toLowerCase() === 'free';
        const badgeBg = isFree 
            ? 'bg-emerald-600 text-white shadow-emerald-900/20' 
            : 'bg-amber-400 text-slate-900 shadow-amber-900/20';

        card.innerHTML = `
            <div>
                <div class="relative h-44 sm:h-48 lg:h-52 overflow-hidden bg-slate-100">
                    <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute top-3 right-3 z-10">
                        <span class="px-3.5 py-1.5 rounded-full text-base font-black sm:text-sm font-extrabold shadow-md ${badgeBg} tracking-wide border border-white/20 backdrop-blur-sm">
                            ${course.price}
                        </span>
                    </div>
                </div>

                <div class="p-5 sm:p-6 pb-3">
                    <div class="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                        <span class="text-base font-black font-bold text-slate-400 uppercase tracking-widest">
                            ${course.categoryLabel}
                        </span>
                        <span class="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 px-2.5 py-1 rounded-lg flex items-center gap-1.5 shrink-0 shadow-sm">
                            <i class="fa-solid fa-building-columns text-xs"></i>
                            ${course.source || 'SOURCE'}
                        </span>
                    </div>

                    <h3 class="text-sm sm:text-base lg:text-lg font-bold text-slate-900 group-hover:text-[#0d3b28] transition-colors line-clamp-2 leading-snug mb-2 sm:mb-3">
                        ${course.title}
                    </h3>
                    
                    <div class="flex items-center gap-2 mb-1">
                        <div class="flex text-amber-400 text-xs gap-0.5">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star-half-stroke"></i>
                        </div>
                        <span class="text-xs font-bold text-slate-800">${course.rating}</span>
                        <span class="text-xs text-slate-400 font-normal">(${course.reviewsCount})</span>
                    </div>
                </div>
            </div>

            <div class="px-5 sm:px-6 pb-5 pt-0">
                <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] sm:text-xs text-slate-500 font-medium">
                    <span class="flex items-center gap-1.5">
                        <i class="fa-solid fa-user-group text-slate-400"></i> ${course.students} Enrolled
                    </span>
                    <span class="flex items-center gap-1.5">
                        <i class="fa-solid fa-video text-slate-400"></i> ${course.videos}
                    </span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// -------------------------------------------------------------------------
// 9.8. FUNGSI RENDER KARTU EXPERT / PLATFORM (SECTION PARTNERS)
// -------------------------------------------------------------------------
function renderPartners() {
    const grid = document.getElementById('partnersGrid');
    if (!grid) return;

    grid.innerHTML = '';

    partnersData.forEach(partner => {
        const isYT = partner.type === 'youtube';
        const iconClass = isYT ? 'fa-brands fa-youtube text-red-500' : 'fa-solid fa-graduation-cap text-amber-500';
        const badgeBg = isYT ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-800 border-amber-200';
        const btnBg = isYT ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-[#0d3b28] hover:bg-emerald-800 text-white';
        const fallbackAttr = partner.fallbackImage ? `onerror="this.onerror=null;this.src='${partner.fallbackImage}';"` : '';

        const card = document.createElement('div');
        card.className = "flex flex-col items-center justify-between text-center p-5 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/80 hover:border-[#0d3b28] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group h-full w-full max-w-sm mx-auto";
        card.innerHTML = `
            <div class="flex flex-col items-center w-full">
                <div class="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-tr ${isYT ? 'from-red-500 via-amber-400 to-red-600' : 'from-emerald-600 via-amber-400 to-emerald-800'} shadow-md group-hover:scale-105 transition-transform duration-300 mb-3 shrink-0">
                    <div class="w-full h-full rounded-full overflow-hidden bg-slate-900 border-2 border-white relative">
                        <img src="${partner.imageUrl}" ${fallbackAttr} alt="${partner.name}" class="w-full h-full object-cover">
                    </div>
                    <div class="absolute bottom-0 right-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white shadow-md flex items-center justify-center border border-slate-100 text-xs">
                        <i class="${iconClass}"></i>
                    </div>
                </div>

                <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeBg} mb-2.5">
                    ${partner.badge}
                </span>

                <h3 class="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#0d3b28] transition-colors leading-snug">
                    ${partner.name}
                </h3>

                <p class="text-xs font-semibold text-emerald-800 mb-2 mt-0.5">
                    ${partner.channelName}
                </p>

                <p class="text-xs text-slate-500 leading-relaxed font-normal mb-4 whitespace-pre-line">
                    ${partner.description}
                </p>
            </div>

            <a href="${partner.linkUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-4 rounded-xl ${btnBg} text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 shrink-0 hover:shadow-md">
                <span>${isYT ? 'Buka Channel' : 'Kunjungi Platform'}</span>
                <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
            </a>
        `;
        grid.appendChild(card);
    });
}

// -------------------------------------------------------------------------
// 9.9. FUNGSI FILTER KATEGORI COURSE
// -------------------------------------------------------------------------
window.filterCategory = function(category) {
    selectedCategory = category;
    
    const buttons = document.querySelectorAll('#categoryContainer button');
    buttons.forEach(btn => {
        btn.className = "category-btn px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all bg-white text-slate-700 border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/50";
    });

    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.className = "category-btn active px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all bg-[#0d3b28] text-white shadow-md";
    }

    renderCourses();
};

// -------------------------------------------------------------------------
// 9.10. FUNGSI RENDER TIMELINE STEPPER ABOUT US
// -------------------------------------------------------------------------
function renderAboutStep() {
    const currentData = aboutStepsData[currentAboutStepIndex];
    
    const imgEl = document.getElementById('aboutStepImage');
    const captionEl = document.getElementById('aboutStepCaption');
    
    if (imgEl) {
        imgEl.src = currentData.image;
        imgEl.alt = currentData.title;
    }
    if (captionEl) {
        captionEl.textContent = currentData.caption;
    }

    const dotsContainer = document.getElementById('aboutStepDots');
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        aboutStepsData.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.onclick = () => goToAboutStep(idx);
            dot.className = idx === currentAboutStepIndex 
                ? 'w-5 sm:w-6 h-1.5 sm:h-2 bg-amber-400 rounded-full transition-all duration-300' 
                : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/60 hover:bg-white rounded-full transition-all duration-300';
            dotsContainer.appendChild(dot);
        });
    }

    const stepsContainer = document.getElementById('aboutStepsContainer');
    if (stepsContainer) {
        stepsContainer.innerHTML = '';

        const line = document.createElement('div');
        line.className = 'absolute left-4 sm:left-5 top-4 sm:top-5 bottom-4 sm:bottom-5 w-0.5 bg-slate-200 -z-10';
        stepsContainer.appendChild(line);

        aboutStepsData.forEach((item, idx) => {
            const isActive = idx === currentAboutStepIndex;
            const stepItem = document.createElement('div');
            stepItem.className = 'flex items-start gap-4 sm:gap-5 cursor-pointer group';
            stepItem.onclick = () => goToAboutStep(idx);

            if (isActive) {
                stepItem.innerHTML = `
                    <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0d3b28] text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-md ring-4 ring-emerald-100">
                        ${item.step}
                    </div>
                    <div class="flex-1 -mt-1 sm:-mt-2">
                        <span class="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-200 block tracking-tighter leading-none select-none mb-1">
                            ${item.step}
                        </span>
                        <h3 class="text-base sm:text-xl lg:text-2xl font-bold text-slate-900 leading-snug">
                            ${item.title}
                        </h3>
                        <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2 sm:mt-3 font-normal max-w-lg">
                            ${item.description}
                        </p>
                    </div>
                `;
            } else {
                stepItem.innerHTML = `
                    <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-100 text-slate-400 group-hover:bg-emerald-50 group-hover:text-[#0d3b28] font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200 transition-colors">
                        ${item.step}
                    </div>
                    <div class="flex-1 pt-1">
                        <h3 class="text-xs sm:text-base font-semibold text-slate-400 group-hover:text-slate-700 transition-colors">
                            ${item.title}
                        </h3>
                    </div>
                `;
            }

            stepsContainer.appendChild(stepItem);
        });
    }
}

window.prevAboutStep = function() {
    const nextIdx = (currentAboutStepIndex - 1 + aboutStepsData.length) % aboutStepsData.length;
    goToAboutStep(nextIdx, 'left');
};

window.nextAboutStep = function() {
    const nextIdx = (currentAboutStepIndex + 1) % aboutStepsData.length;
    goToAboutStep(nextIdx, 'right');
};

window.goToAboutStep = function(index, direction = null) {
    if (index === currentAboutStepIndex && direction === null) return;

    const sweepLine = document.getElementById('aboutStepSweepLine');
    const targetDir = direction || (index > currentAboutStepIndex ? 'right' : 'left');

    if (sweepLine) {
        sweepLine.classList.remove('animate-sweep-ltr', 'animate-sweep-rtl');
        void sweepLine.offsetWidth;

        if (targetDir === 'right') {
            sweepLine.classList.add('animate-sweep-ltr');
        } else {
            sweepLine.classList.add('animate-sweep-rtl');
        }
    }

    setTimeout(() => {
        currentAboutStepIndex = index;
        renderAboutStep();
    }, 200);
};

// -------------------------------------------------------------------------
// 9.11. FUNGSI KONTROL POP-UP MODAL COURSE & ROADMAP
// -------------------------------------------------------------------------
window.openModal = function(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    const modalContent = document.getElementById('modalContent');
    modalContent.innerHTML = `
        <div class="py-2 text-center">
            <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Lanjut ke Pelajaran?</h3>
            <p class="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">Anda akan diarahkan ke materi pembelajaran lengkap modul ini.</p>
            
            <div class="flex items-center gap-3">
                <button onclick="closeModal()" class="w-1/2 py-3 px-4 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm rounded-2xl transition-colors border border-slate-200 shadow-sm text-center">
                    Batal
                </button>
                <a href="${course.linkUrl}" target="_blank" rel="noopener noreferrer" onclick="closeModal()" class="w-1/2 py-3 px-4 bg-[#0d3b28] hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm rounded-2xl transition-all shadow-md text-center flex items-center justify-center gap-2">
                    <span>Lanjutkan</span>
                    <i class="fa-solid fa-arrow-right text-xs"></i>
                </a>
            </div>
        </div>
    `;

    document.getElementById('courseModal').classList.remove('hidden');
};

window.closeModal = function() {
    document.getElementById('courseModal').classList.add('hidden');
};

window.openRoadmapModal = function(type) {
    const data = roadmapsData[type];
    if (!data) return;

    const container = document.getElementById('roadmapModalContent');
    const cardEl = document.getElementById('roadmapModalCard');
    if (!container) return;

    if (cardEl) {
        cardEl.className = data.compact
            ? "relative w-full max-w-2xl max-h-[90vh] my-auto rounded-[28px] bg-[#0b0e0d] text-white border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col p-5 sm:p-6"
            : "relative w-full max-w-md max-h-[90vh] my-auto rounded-[32px] bg-[#0b0e0d] text-white border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col p-6 sm:p-8";
    }

    let stepsHtml = '';

    if (data.compact) {
        stepsHtml = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">`;
        data.steps.forEach((step) => {
            stepsHtml += `
                <div class="flex items-start gap-3 px-3.5 py-2.5 rounded-2xl bg-[#121614]/95 border border-white/10 hover:border-[#78b393]/50 transition-colors">
                    <div class="w-9 h-9 rounded-full border border-white/25 bg-[#171c19] flex items-center justify-center shrink-0 text-white/90 text-xs mt-0.5">
                        <i class="${step.icon}"></i>
                    </div>
                    <div class="min-w-0 flex-1">
                        <span class="block text-[10px] font-bold text-[#78b393] leading-none mb-1 tracking-wider">${step.num}</span>
                        <span class="block text-xs sm:text-[13px] font-bold text-white leading-snug">${step.label}</span>
                        <span class="block text-[10.5px] text-white/65 leading-snug mt-0.5">${step.sub}</span>
                    </div>
                </div>
            `;
        });
        stepsHtml += `</div>`;
    } else {
        data.steps.forEach((step, idx) => {
            const isLast = idx === data.steps.length - 1;
            stepsHtml += `
                <div class="relative">
                    <div class="flex items-center gap-4 px-4 py-3 rounded-2xl bg-[#121614]/95 border border-white/10 hover:border-[#78b393]/40 transition-colors">
                        <div class="w-11 h-11 rounded-full border border-white/25 bg-[#171c19] flex items-center justify-center shrink-0 text-white/90 text-base">
                            <i class="${step.icon}"></i>
                        </div>
                        <div class="min-w-0">
                            <span class="block text-[11px] font-semibold text-[#78b393] leading-none mb-1">${step.num}</span>
                            <span class="block text-sm sm:text-base font-bold text-white tracking-tight truncate">${step.label}</span>
                        </div>
                    </div>
                    ${!isLast ? `
                    <div class="relative h-4 flex items-center pl-[37px]">
                        <div class="w-[1.5px] h-full bg-[#78b393]/70"></div>
                        <div class="absolute left-[33px] w-2.5 h-2.5 rounded-full bg-[#0b0e0d] border-2 border-[#78b393]"></div>
                    </div>
                    ` : ''}
                </div>
            `;
        });
    }

    container.innerHTML = `
        <div class="text-center ${data.compact ? 'mb-4' : 'mb-6'} pt-1">
            <h3 class="${data.compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'} font-extrabold tracking-tight leading-[1.15] text-white">
                ${data.titleLine1}<br>
                ${data.titleLine2} <span class="text-[#78b393]">${data.year}</span>
            </h3>
            <div class="flex items-center justify-center gap-1.5 mt-2.5">
                <span class="w-7 h-1 rounded-full bg-[#78b393]"></span>
                <span class="w-1 h-1 rounded-full bg-[#78b393]"></span>
            </div>
        </div>

        <div class="flex flex-col">
            ${stepsHtml}
        </div>

        <div class="${data.compact ? 'mt-4 pt-2.5 border-t border-white/10' : 'mt-6 pt-1'} flex items-center justify-center gap-3 text-left">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center text-[#78b393] text-lg shrink-0">
                <i class="fa-regular fa-bookmark"></i>
            </div>
            <p class="text-[11px] sm:text-xs text-white/85 leading-snug">
                Save this roadmap for your<br>
                <span class="text-[#78b393] font-semibold">next study session.</span>
            </p>
        </div>
    `;

    document.getElementById('roadmapModal').classList.remove('hidden');
};

window.closeRoadmapModal = function() {
    document.getElementById('roadmapModal').classList.add('hidden');
};

// -------------------------------------------------------------------------
// 9.12. FUNGSI TOGGLE MENU NAVBAR (MOBILE & CONTACT US DROPDOWN)
// -------------------------------------------------------------------------
window.toggleMobileMenu = function() {
    const menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.toggle('hidden');
};

window.toggleContactMenu = function() {
    const card = document.getElementById('contactCard');
    const chevron = document.getElementById('contactChevron');
    
    if (!card || !chevron) return;

    const isOpen = card.classList.contains('opacity-100');

    if (!isOpen) {
        card.classList.remove('opacity-0', 'scale-90', '-translate-y-4', 'pointer-events-none');
        card.classList.add('opacity-100', 'scale-100', 'translate-y-0', 'pointer-events-auto');
        chevron.classList.add('rotate-180');
    } else {
        card.classList.remove('opacity-100', 'scale-100', 'translate-y-0', 'pointer-events-auto');
        card.classList.add('opacity-0', 'scale-90', '-translate-y-4', 'pointer-events-none');
        chevron.classList.remove('rotate-180');
    }
};

document.addEventListener('click', (e) => {
    const wrapper = document.getElementById('contactDropdownWrapper');
    const card = document.getElementById('contactCard');
    const chevron = document.getElementById('contactChevron');
    
    if (wrapper && !wrapper.contains(e.target) && card && card.classList.contains('opacity-100')) {
        card.classList.remove('opacity-100', 'scale-100', 'translate-y-0', 'pointer-events-auto');
        card.classList.add('opacity-0', 'scale-90', '-translate-y-4', 'pointer-events-none');
        chevron.classList.remove('rotate-180');
    }
});
