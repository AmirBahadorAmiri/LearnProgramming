(function () {
    const root = typeof window !== 'undefined' ? window : globalThis;
    root.typescriptGroup = function (group) {
        return function add(n, title, summary, points, code, output, tip) {
            const lesson = {
                id: 'typescript-' + String(n).padStart(3, '0'),
                num: String(n),
                title: title,
                group: group,
                summary: summary,
                points: points,
                code: { caption: 'کد', lang: 'typescript', source: code }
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
