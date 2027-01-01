(function () {
    const root = typeof window !== 'undefined' ? window : globalThis;
    root.kotlinGroup = function (group) {
        return function add(n, title, summary, points, code, output, tip, lang) {
            const lesson = {
                id: 'kotlin-' + String(n).padStart(3, '0'),
                num: String(n),
                title: title,
                group: group,
                summary: summary,
                points: points,
                code: { caption: 'مثال', lang: lang || 'kotlin', source: code }
            };
            if (output) {
                lesson.extra = { caption: 'خروجی', lang: 'text', source: output };
            }
            if (tip) {
                lesson.tip = tip;
            }
            root.COURSE_LESSONS.push(lesson);
        };
    };
})();
