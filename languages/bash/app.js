(function () {
    'use strict';

    const lessons = window.COURSE_LESSONS;
    const groups = window.COURSE_GROUPS;
    const progress = window.CourseProgress;
    const courseId = progress.languageFromPath();
    const navEl = document.getElementById('lessonNav');
    const viewEl = document.getElementById('lessonView');
    const searchInput = document.getElementById('lessonSearch');
    const mainEl = document.getElementById('mainContent');
    const sidebar = document.getElementById('courseSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const openBtn = document.getElementById('openSidebar');

    function normalizeText(value) {
        return String(value || '')
            .replace(/\u200c/g, '')
            .replace(/ي/g, 'ی')
            .replace(/ك/g, 'ک')
            .toLowerCase();
    }

    function lessonSearchText(lesson) {
        const parts = [
            lesson.title,
            lesson.summary,
            lesson.num,
            ...(lesson.points || []),
            ...(lesson.steps || []),
            lesson.code && lesson.code.caption,
            lesson.extra && lesson.extra.caption
        ];
        if (lesson.table) {
            parts.push(...lesson.table.headers, ...lesson.table.rows.flat());
        }
        return normalizeText(parts.join(' '));
    }

    const searchIndex = new Map(lessons.map(lesson => [lesson.id, lessonSearchText(lesson)]));

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function codeBlock(block) {
        if (!block) return '';
        const lang = (block.lang || 'bash').toLowerCase();
        const hasBash = !!(window.hljs && window.hljs.getLanguage && window.hljs.getLanguage('bash'));
        const known = !!(window.hljs && window.hljs.getLanguage && window.hljs.getLanguage(lang));
        const hljsLang = lang === 'bash' ? (hasBash ? 'bash' : 'plaintext') : (known ? lang : 'plaintext');
        return `
            <div class="code-card">
                <div class="code-head">
                    <span>${escapeHtml(block.caption || 'مثال')}</span>
                    <span class="code-lang">${escapeHtml(block.lang || 'bash')}</span>
                    <button type="button" class="copy-btn">کپی کد</button>
                </div>
                <pre dir="ltr"><code class="language-${escapeHtml(hljsLang)}">${escapeHtml(block.source)}</code></pre>
            </div>`;
    }

    function highlightCode() {
        if (!window.hljs) return;
        viewEl.querySelectorAll('pre code').forEach(el => {
            window.hljs.highlightElement(el);
        });
    }

    function renderTable(table) {
        if (!table) return '';
        const head = table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('');
        const rows = table.rows.map(row =>
            `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`
        ).join('');
        return `
            <div class="table-wrap">
                <table class="lesson-table">
                    <thead><tr>${head}</tr></thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>`;
    }

    function renderNav(query) {
        const q = normalizeText((query || '').trim());
        let html = '';
        groups.forEach(group => {
            const items = lessons.filter(lesson => lesson.group === group && (
                !q ||
                searchIndex.get(lesson.id).includes(q)
            ));
            if (items.length === 0) return;
            html += `<div class="nav-group-title">${escapeHtml(group)}</div>`;
            items.forEach(lesson => {
                const indent = lesson.parent ? ' nav-sub' : '';
                const readClass = progress.isRead(courseId, lesson.id) ? ' is-read' : '';
                html += `
                    <a href="#${escapeHtml(lesson.id)}" class="nav-item${indent}${readClass}" data-lesson-id="${escapeHtml(lesson.id)}">
                        <span class="nav-num">${escapeHtml(lesson.num)}</span>
                        <span>${escapeHtml(lesson.title)}</span>
                    </a>`;
            });
        });
        if (!html) {
            html = '<p class="nav-empty">درسی با این عبارت پیدا نشد.</p>';
        }
        navEl.innerHTML = html;
        syncActiveNav(currentLesson());
    }

    function syncActiveNav(lesson) {
        navEl.querySelectorAll('.nav-item').forEach(a => {
            a.classList.toggle('active', a.dataset.lessonId === lesson.id);
        });
    }

    function currentLesson() {
        let id;
        try {
            id = decodeURIComponent(location.hash.slice(1));
        } catch (error) {
            return lessons[0];
        }
        return lessons.find(l => l.id === id) || lessons[0];
    }

    function renderLesson() {
        const lesson = currentLesson();
        if (!lesson) {
            viewEl.innerHTML = '<p class="empty-state">درسی موجود نیست.</p>';
            return;
        }
        const index = lessons.indexOf(lesson);
        const prev = lessons[index - 1];
        const next = lessons[index + 1];

        const points = lesson.points && lesson.points.length
            ? `<ul class="lesson-points">${lesson.points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>`
            : '';
        const tip = lesson.tip
            ? `<div class="lesson-tip"><strong>نکته:</strong> ${escapeHtml(lesson.tip)}</div>`
            : '';
        const steps = lesson.steps && lesson.steps.length
            ? `<ol class="lesson-steps">${lesson.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol>`
            : '';

        viewEl.innerHTML = `
            <div class="lesson-breadcrumb">${escapeHtml(lesson.group)} / درس ${escapeHtml(lesson.num)}</div>
            <div class="lesson-head">
                <h1 class="lesson-title">${escapeHtml(lesson.num)}. ${escapeHtml(lesson.title)}</h1>
                <button type="button" class="read-toggle${progress.isRead(courseId, lesson.id) ? ' is-read' : ''}" data-read-toggle aria-pressed="${progress.isRead(courseId, lesson.id)}">${progress.buttonLabel(progress.isRead(courseId, lesson.id))}</button>
            </div>
            <p class="lesson-summary">${escapeHtml(lesson.summary || '')}</p>
            ${steps}
            ${points}
            ${renderTable(lesson.table)}
            ${codeBlock(lesson.code)}
            ${codeBlock(lesson.extra)}
            ${tip}
            <div class="lesson-pager">
                ${prev
                    ? `<a class="pager-link" href="#${escapeHtml(prev.id)}"><span>درس قبلی</span><strong>${escapeHtml(prev.title)}</strong></a>`
                    : '<span></span>'}
                ${next
                    ? `<a class="pager-link pager-next" href="#${escapeHtml(next.id)}"><span>درس بعدی</span><strong>${escapeHtml(next.title)}</strong></a>`
                    : '<span></span>'}
            </div>`;

        highlightCode();

        syncActiveNav(lesson);
        const active = navEl.querySelector('.nav-item.active');
        if (active && window.matchMedia('(min-width: 901px)').matches) {
            active.scrollIntoView({ block: 'nearest' });
        }
        mainEl.scrollTo({ top: 0 });
        window.scrollTo({ top: 0 });
        closeSidebar();
    }

    const mobileQuery = window.matchMedia('(max-width: 900px)');

    function syncSidebarInert() {
        sidebar.toggleAttribute('inert', mobileQuery.matches && !sidebar.classList.contains('open'));
    }

    function openSidebar() {
        sidebar.classList.add('open');
        backdrop.classList.add('show');
        openBtn.setAttribute('aria-expanded', 'true');
        syncSidebarInert();
        document.getElementById('closeSidebar').focus();
    }

    function closeSidebar() {
        const wasOpen = sidebar.classList.contains('open');
        sidebar.classList.remove('open');
        backdrop.classList.remove('show');
        openBtn.setAttribute('aria-expanded', 'false');
        syncSidebarInert();
        if (wasOpen) openBtn.focus();
    }

    navEl.addEventListener('click', () => {
        closeSidebar();
    });

    viewEl.addEventListener('click', event => {
        const toggleBtn = event.target.closest('[data-read-toggle]');
        if (toggleBtn) {
            const lesson = currentLesson();
            const isRead = progress.toggle(courseId, lesson.id);
            toggleBtn.classList.toggle('is-read', isRead);
            toggleBtn.setAttribute('aria-pressed', String(isRead));
            toggleBtn.textContent = progress.buttonLabel(isRead);
            const navItem = navEl.querySelector(`.nav-item[data-lesson-id="${lesson.id}"]`);
            if (navItem) navItem.classList.toggle('is-read', isRead);
            progress.updateSidebar(courseId, lessons);
            return;
        }
        const btn = event.target.closest('.copy-btn');
        if (!btn) return;
        const code = btn.closest('.code-card').querySelector('code');
        if (!navigator.clipboard) {
            btn.textContent = 'ناموفق';
            return;
        }
        navigator.clipboard.writeText(code.textContent).then(() => {
            btn.textContent = '✅ کپی شد!';
            setTimeout(() => { btn.textContent = 'کپی کد'; }, 1500);
        }).catch(() => {
            btn.textContent = 'ناموفق';
        });
    });

    searchInput.addEventListener('input', () => renderNav(searchInput.value));
    openBtn.addEventListener('click', openSidebar);
    document.getElementById('closeSidebar').addEventListener('click', closeSidebar);
    backdrop.addEventListener('click', closeSidebar);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeSidebar();
    });

    window.addEventListener('hashchange', renderLesson);
    mobileQuery.addEventListener('change', syncSidebarInert);

    syncSidebarInert();
    progress.updateSidebar(courseId, lessons);
    renderNav('');
    renderLesson();
})();
