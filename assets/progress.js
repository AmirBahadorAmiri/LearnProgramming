(function () {
    'use strict';

    const STORAGE_PREFIX = 'learnprogramming:progress:';
    const cache = new Map();

    const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

    function formatNumber(value) {
        return String(value).replace(/\d/g, digit => FA_DIGITS[Number(digit)]);
    }

    function formatPercent(value) {
        return formatNumber(String(value).replace('.', '٫')) + '٪';
    }

    function parsePersianNumber(text) {
        const english = String(text || '')
            .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
            .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
        const match = english.match(/\d+/);
        return match ? Number(match[0]) : 0;
    }

    function languageFromPath() {
        const match = location.pathname.match(/\/languages\/([^/]+)\//);
        return match ? match[1] : '';
    }

    function load(language) {
        if (!language) return new Set();
        if (cache.has(language)) return cache.get(language);
        let ids = [];
        try {
            const raw = window.localStorage.getItem(STORAGE_PREFIX + language);
            const parsed = raw ? JSON.parse(raw) : [];
            if (Array.isArray(parsed)) {
                ids = parsed.filter(item => typeof item === 'string');
            }
        } catch (error) {
            ids = [];
        }
        const set = new Set(ids);
        cache.set(language, set);
        return set;
    }

    function save(language, set) {
        if (!language) return;
        cache.set(language, set);
        try {
            window.localStorage.setItem(STORAGE_PREFIX + language, JSON.stringify(Array.from(set)));
        } catch (error) {
            // Storage can be unavailable (private mode / file://); in-memory state still works.
        }
    }

    function isRead(language, lessonId) {
        return load(language).has(lessonId);
    }

    function toggle(language, lessonId) {
        const set = load(language);
        const next = new Set(set);
        const nowRead = !next.has(lessonId);
        if (nowRead) next.add(lessonId);
        else next.delete(lessonId);
        save(language, next);
        return nowRead;
    }

    function statsFor(language, lessons, totalOverride) {
        const ids = load(language);
        let read = 0;
        let total = totalOverride || 0;
        if (Array.isArray(lessons)) {
            total = lessons.length;
            lessons.forEach(lesson => {
                if (ids.has(lesson.id)) read += 1;
            });
        } else {
            read = Math.min(ids.size, total);
        }
        const percent = total > 0 ? Number(((read / total) * 100).toFixed(1)) : 0;
        return { read, total, percent };
    }

    function progressColor(percent) {
        const clamped = Math.max(0, Math.min(100, percent));
        const hue = Math.round((clamped / 100) * 120);
        return `hsl(${hue}, 72%, 46%)`;
    }

    function applyProgress(container, stats) {
        const color = progressColor(stats.percent);
        container.style.setProperty('--progress-color', color);
        const percentEl = container.querySelector('.progress-percent');
        if (percentEl) percentEl.textContent = formatPercent(stats.percent);
        const fillEl = container.querySelector('.progress-fill');
        if (fillEl) {
            fillEl.style.width = `${stats.percent}%`;
            fillEl.style.minWidth = stats.read > 0 ? '4px' : '0';
        }
        const trackEl = container.querySelector('.progress-track');
        if (trackEl) {
            trackEl.setAttribute('aria-valuenow', String(stats.percent));
            trackEl.setAttribute(
                'aria-valuetext',
                `${formatPercent(stats.percent)} — ${formatNumber(stats.read)} از ${formatNumber(stats.total)} درس`
            );
        }
        const countEl = container.querySelector('.progress-count');
        if (countEl) {
            countEl.textContent = `${formatNumber(stats.read)} از ${formatNumber(stats.total)} درس خوانده شده`;
        }
    }

    function updateSidebar(language, lessons) {
        const sidebar = document.getElementById('courseSidebar');
        const navEl = document.getElementById('lessonNav');
        if (!sidebar || !navEl) return;
        let card = document.getElementById('courseProgress');
        if (!card) {
            card = document.createElement('div');
            card.id = 'courseProgress';
            card.className = 'progress-card';
            card.setAttribute('aria-live', 'polite');
            card.innerHTML = `
                <div class="progress-head">
                    <span>پیشرفت دوره</span>
                    <strong class="progress-percent"></strong>
                </div>
                <div class="progress-track" role="progressbar" aria-label="پیشرفت دوره" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-fill"></div>
                </div>
                <div class="progress-count"></div>`;
            sidebar.insertBefore(card, navEl);
        }
        applyProgress(card, statsFor(language, lessons));
    }

    function buttonLabel(read) {
        return read ? '✓ خوانده شد — لغو علامت' : 'علامت‌گذاری به‌عنوان خوانده‌شده';
    }

    function updateHome() {
        document.querySelectorAll('.language-card').forEach(card => {
            const href = card.getAttribute('href') || '';
            const linkMatch = href.match(/languages\/([^/]+)\//);
            if (!linkMatch) return;
            const language = linkMatch[1];
            const meta = card.querySelector('.language-meta');
            const total = parsePersianNumber(meta ? meta.textContent : '');
            if (!total) return;
            let block = card.querySelector('.card-progress');
            if (!block) {
                block = document.createElement('div');
                block.className = 'card-progress';
                block.dir = 'rtl';
                block.innerHTML = `
                    <div class="progress-head">
                        <span>پیشرفت</span>
                        <strong class="progress-percent"></strong>
                    </div>
                    <div class="progress-track" role="progressbar" aria-label="پیشرفت دوره" aria-valuemin="0" aria-valuemax="100">
                        <div class="progress-fill"></div>
                    </div>
                    <div class="progress-count"></div>`;
                if (meta) card.insertBefore(block, meta);
                else card.appendChild(block);
            }
            applyProgress(block, statsFor(language, null, total));
        });
    }

    window.CourseProgress = {
        languageFromPath,
        isRead,
        toggle,
        buttonLabel,
        updateSidebar
    };

    if (document.querySelector('.language-grid')) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', updateHome);
        } else {
            updateHome();
        }
    }
})();
