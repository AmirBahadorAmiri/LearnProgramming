(function () {
    const root = typeof window !== 'undefined' ? window : globalThis;
    root.csharpGroup = function (group) {
        return function add(n, title, summary, points, code, output, tip, lang) {
            const lesson = {
                id: 'csharp-' + String(n).padStart(4, '0'),
                num: String(n),
                title: title,
                group: group,
                summary: summary,
                points: points,
                code: { caption: 'نمونه کد', lang: lang || 'csharp', source: code }
            };
            if (output) {
                lesson.extra = { caption: 'خروجی نمونه', lang: 'text', source: output };
            }
            if (tip) {
                lesson.tip = tip;
            }
            root.COURSE_LESSONS.push(lesson);
        };
    };
})();
