(function () {
    'use strict';

    const STORAGE_KEY = 'learnprogramming-theme';
    const root = document.documentElement;
    const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function storedTheme() {
        try {
            const value = localStorage.getItem(STORAGE_KEY);
            return value === 'dark' || value === 'light' ? value : null;
        } catch (error) {
            return null;
        }
    }

    function preferredTheme() {
        return storedTheme() || (media && media.matches ? 'dark' : 'light');
    }

    function applyTheme(theme) {
        const dark = theme === 'dark';
        root.dataset.theme = dark ? 'dark' : 'light';
        const hljsLink = document.querySelector('link[href*="vendor/hljs/styles/github"]');
        if (hljsLink) {
            const href = hljsLink.getAttribute('href');
            const nextHref = href.replace(/github(?:-dark)?\.min\.css$/, dark ? 'github-dark.min.css' : 'github.min.css');
            if (nextHref !== href) hljsLink.setAttribute('href', nextHref);
        }
        const button = document.querySelector('.theme-toggle');
        if (!button) return;
        button.setAttribute('aria-checked', String(dark));
        button.title = dark ? 'رفتن به تم روشن' : 'رفتن به تم تیره';
    }

    applyTheme(preferredTheme());

    function setupToggle() {
        const bar = document.querySelector('.tabs-bar');
        if (!bar || bar.querySelector('.theme-toggle')) return;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';
        button.setAttribute('role', 'switch');
        button.setAttribute('aria-label', 'تم تیره');
        button.innerHTML = '<span class="theme-toggle-knob" aria-hidden="true">'
            + '<svg class="theme-icon theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
            + '<svg class="theme-icon theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
            + '</span>';
        button.addEventListener('click', () => {
            const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try {
                localStorage.setItem(STORAGE_KEY, next);
            } catch (error) {
                // Theme still switches for the current page when storage is unavailable.
            }
            applyTheme(next);
        });

        const brand = bar.querySelector('.tabs-brand');
        if (brand) bar.insertBefore(button, brand);
        else bar.appendChild(button);
        applyTheme(root.dataset.theme || preferredTheme());
    }

    function setupTabs() {
        const bar = document.querySelector('.tabs-bar');
        const scroller = bar && bar.querySelector('.tabs-scroll');
        if (!bar || !scroller || bar.querySelector('.tabs-scroll-btn')) return;

        function makeButton(direction, label, symbol) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'tabs-scroll-btn';
            button.setAttribute('aria-label', label);
            button.textContent = symbol;
            button.addEventListener('click', () => {
                const step = Math.max(120, Math.round(scroller.clientWidth * 0.6));
                scroller.scrollBy({ left: direction * step, behavior: 'smooth' });
            });
            return button;
        }

        const prev = makeButton(-1, 'اسکرول زبان‌ها به چپ', '←');
        const next = makeButton(1, 'اسکرول زبان‌ها به راست', '→');
        bar.insertBefore(prev, scroller);
        scroller.after(next);

        function update() {
            const max = scroller.scrollWidth - scroller.clientWidth;
            const overflow = max > 1;
            prev.hidden = !overflow;
            next.hidden = !overflow;
            if (!overflow) return;
            prev.disabled = scroller.scrollLeft <= 1;
            next.disabled = scroller.scrollLeft >= max - 1;
        }

        function revealActive() {
            const active = scroller.querySelector('.lang-tab.active');
            if (!active) return;
            const scrollerRect = scroller.getBoundingClientRect();
            const activeRect = active.getBoundingClientRect();
            const delta = (activeRect.left - scrollerRect.left) - (scrollerRect.width - activeRect.width) / 2;
            scroller.scrollLeft += delta;
        }

        scroller.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        window.addEventListener('load', () => {
            revealActive();
            update();
        });
        if (window.ResizeObserver) new ResizeObserver(update).observe(scroller);
        revealActive();
        update();
    }

    function init() {
        setupToggle();
        setupTabs();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    if (media) {
        const onSystemChange = event => {
            if (!storedTheme()) applyTheme(event.matches ? 'dark' : 'light');
        };
        if (media.addEventListener) media.addEventListener('change', onSystemChange);
        else if (media.addListener) media.addListener(onSystemChange);
    }
})();
