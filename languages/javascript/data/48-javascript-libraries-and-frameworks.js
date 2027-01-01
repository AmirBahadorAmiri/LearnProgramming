(function () {
    const add = jsGroup("48. JavaScript Libraries and Frameworks");

    add(1631,
        "JavaScript Libraries vs Frameworks",
        "این درس به موضوع «JavaScript Libraries vs Frameworks» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["JavaScript Libraries vs Frameworks: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Libraries vs Frameworks: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const comparison = {\n  library: 'You call it (e.g. lodash)',\n  framework: 'It calls your code (e.g. Angular)'\n};\nconsole.log(comparison.library);\nconsole.log(comparison.framework);\n// JavaScript lesson 1631: JavaScript Libraries vs Frameworks",
        "خروجی نمونه:\nYou call it (e.g. lodash)\nIt calls your code (e.g. Angular)\nنکته: خروجی مثال درس «JavaScript Libraries vs Frameworks» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1632,
        "React Introduction",
        "این درس به موضوع «React Introduction» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["React Introduction: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "React Introduction: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const reactInfo = { library: 'React', paradigm: 'component-based UI', feature: 'JSX + hooks' };\nconsole.log(reactInfo.paradigm, reactInfo.feature);\n// JavaScript lesson 1632: React Introduction",
        "خروجی نمونه:\ncomponent-based UI JSX + hooks\nنکته: خروجی مثال درس «React Introduction» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1633,
        "React Components",
        "این درس به موضوع «React Components» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["React Components: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "React Components: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "function Welcome({ name }) {\n  return '<h1>Hello, ' + name + '</h1>';\n}\nconsole.log(Welcome({ name: 'Sara' }));\nconsole.log(typeof Welcome);\n// JavaScript lesson 1633: React Components",
        "خروجی نمونه:\n<h1>Hello, Sara</h1>\nfunction\nنکته: خروجی مثال درس «React Components» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1634,
        "React Props",
        "این درس به موضوع «React Props» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["React Props: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "React Props: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "function UserCard({ name, role = 'user' }) {\n  return name + ' (' + role + ')';\n}\nconsole.log(UserCard({ name: 'Ali', role: 'admin' }));\nconsole.log(UserCard({ name: 'Sara' }));\n// JavaScript lesson 1634: React Props",
        "خروجی نمونه:\nAli (admin)\nSara (user)\nنکته: خروجی مثال درس «React Props» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1635,
        "React State",
        "این درس به موضوع «React State» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["React State: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "React State: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "let count = 0;\nfunction useState(initial) {\n  let value = initial;\n  return [() => value, next => { value = next; }];\n}\nconst [getCount, setCount] = useState(0);\nconsole.log(getCount());\nsetCount(1);\nconsole.log(getCount());\n// JavaScript lesson 1635: React State",
        "خروجی نمونه:\n0\n1\nنکته: خروجی مثال درس «React State» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1636,
        "React Hooks",
        "این درس به موضوع «React Hooks» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["React Hooks: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "React Hooks: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const hooks = ['useState', 'useEffect', 'useMemo', 'useCallback', 'useRef'];\nhooks.forEach(hook => console.log(hook));\n// JavaScript lesson 1636: React Hooks",
        "خروجی نمونه:\nuseState\nuseEffect\nuseMemo\nuseCallback\nuseRef\nنکته: خروجی مثال درس «React Hooks» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1637,
        "React Context",
        "این درس به موضوع «React Context» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["React Context: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "React Context: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const ThemeContext = { _value: 'light', get value() { return this._value; }, set(v) { this._value = v; } };\nfunction useTheme() { return ThemeContext; }\nconsole.log(useTheme().value);\nThemeContext.set('dark');\nconsole.log(useTheme().value);\n// JavaScript lesson 1637: React Context",
        "خروجی نمونه:\nlight\ndark\nنکته: خروجی مثال درس «React Context» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1638,
        "React Router",
        "این درس به موضوع «React Router» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["React Router: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "React Router: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const router = {\n  routes: { '/': 'Home', '/users/:id': 'UserDetail' },\n  match(path) {\n    if (path.startsWith('/users/')) return { page: 'UserDetail', id: path.split('/')[2] };\n    return { page: this.routes[path] || 'NotFound' };\n  }\n};\nconsole.log(router.match('/users/7'));\n// JavaScript lesson 1638: React Router",
        "خروجی نمونه:\n{ page: 'UserDetail', id: '7' }\nنکته: خروجی مثال درس «React Router» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1639,
        "React Application Architecture",
        "این درس به موضوع «React Application Architecture» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["React Application Architecture: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "React Application Architecture: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const structure = ['src/components', 'src/hooks', 'src/services', 'src/pages', 'src/App.jsx'];\nstructure.forEach(p => console.log(p));\n// JavaScript lesson 1639: React Application Architecture",
        "خروجی نمونه:\nsrc/components\nsrc/hooks\nsrc/services\nsrc/pages\nsrc/App.jsx\nنکته: خروجی مثال درس «React Application Architecture» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1640,
        "Vue.js Introduction",
        "این درس به موضوع «Vue.js Introduction» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Vue.js Introduction: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Vue.js Introduction: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const vue = { framework: 'Vue', reactivity: 'Proxy-based', template: '{{ message }}' };\nconsole.log(vue.framework, vue.reactivity);\n// JavaScript lesson 1640: Vue.js Introduction",
        "خروجی نمونه:\nVue Proxy-based\nنکته: خروجی مثال درس «Vue.js Introduction» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1641,
        "Vue Components",
        "این درس به موضوع «Vue Components» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Vue Components: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Vue Components: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const ButtonComponent = {\n  props: ['label'],\n  template: '<button>{{ label }}</button>'\n};\nconsole.log(ButtonComponent.props[0], ButtonComponent.template);\n// JavaScript lesson 1641: Vue Components",
        "خروجی نمونه:\nlabel <button>{{ label }}</button>\nنکته: خروجی مثال درس «Vue Components» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1642,
        "Vue Directives",
        "این درس به موضوع «Vue Directives» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Vue Directives: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Vue Directives: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const directives = {\n  'v-if': 'conditional rendering',\n  'v-for': 'list rendering',\n  'v-model': 'two-way binding',\n  'v-bind': 'attribute binding'\n};\nObject.entries(directives).forEach(([name, use]) => console.log(name + ': ' + use));\n// JavaScript lesson 1642: Vue Directives",
        "خروجی نمونه:\nv-if: conditional rendering\nv-for: list rendering\nv-model: two-way binding\nv-bind: attribute binding\nنکته: خروجی مثال درس «Vue Directives» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1643,
        "Vue Reactivity",
        "این درس به موضوع «Vue Reactivity» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Vue Reactivity: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Vue Reactivity: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const state = new Proxy({ count: 0 }, {\n  set(target, prop, value) {\n    target[prop] = value;\n    console.log('Reactive update:', prop, value);\n    return true;\n  }\n});\nstate.count = 1;\n// JavaScript lesson 1643: Vue Reactivity",
        "خروجی نمونه:\nReactive update: count 1\nنکته: خروجی مثال درس «Vue Reactivity» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1644,
        "Vue Composition API",
        "این درس به موضوع «Vue Composition API» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Vue Composition API: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Vue Composition API: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "function useCounter() {\n  let count = 0;\n  return {\n    get count() { return count; },\n    increment() { count++; return count; }\n  };\n}\nconst counter = useCounter();\nconsole.log(counter.increment(), counter.count);\n// JavaScript lesson 1644: Vue Composition API",
        "خروجی نمونه:\n1 1\nنکته: خروجی مثال درس «Vue Composition API» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1645,
        "Vue Router",
        "این درس به موضوع «Vue Router» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Vue Router: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Vue Router: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const routes = [\n  { path: '/', component: 'Home' },\n  { path: '/about', component: 'About' }\n];\nconst route = routes.find(r => r.path === '/about');\nconsole.log(route.component);\n// JavaScript lesson 1645: Vue Router",
        "خروجی نمونه:\nAbout\nنکته: خروجی مثال درس «Vue Router» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1646,
        "Angular Introduction",
        "این درس به موضوع «Angular Introduction» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Angular Introduction: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Angular Introduction: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const angular = { framework: 'Angular', language: 'TypeScript', features: ['DI', 'RxJS', 'routing'] };\nconsole.log(angular.framework, angular.language);\n// JavaScript lesson 1646: Angular Introduction",
        "خروجی نمونه:\nAngular TypeScript\nنکته: خروجی مثال درس «Angular Introduction» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1647,
        "Angular Components",
        "این درس به موضوع «Angular Components» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Angular Components: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Angular Components: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const component = {\n  selector: 'app-header',\n  template: '<header>{{ title }}</header>',\n  title: 'Dashboard'\n};\nconsole.log(component.selector);\n// JavaScript lesson 1647: Angular Components",
        "خروجی نمونه:\napp-header\nنکته: خروجی مثال درس «Angular Components» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1648,
        "Angular Services",
        "این درس به موضوع «Angular Services» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Angular Services: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Angular Services: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "class LoggerService {\n  log(message) { console.log('[LOG]', message); }\n}\nconst logger = new LoggerService();\nlogger.log('Angular service called');\n// JavaScript lesson 1648: Angular Services",
        "خروجی نمونه:\n[LOG] Angular service called\nنکته: خروجی مثال درس «Angular Services» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1649,
        "Angular Dependency Injection",
        "این درس به موضوع «Angular Dependency Injection» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Angular Dependency Injection: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Angular Dependency Injection: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "class ApiService {\n  getData() { return ['item1']; }\n}\nclass UserComponent {\n  constructor(api) { this.api = api; }\n  load() { return this.api.getData(); }\n}\nconst component = new UserComponent(new ApiService());\nconsole.log(component.load());\n// JavaScript lesson 1649: Angular Dependency Injection",
        "خروجی نمونه:\n[ 'item1' ]\nنکته: خروجی مثال درس «Angular Dependency Injection» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1650,
        "Angular Routing",
        "این درس به موضوع «Angular Routing» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Angular Routing: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Angular Routing: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const routes = [\n  { path: '', redirectTo: '/home' },\n  { path: 'home', component: 'HomeComponent' }\n];\nconsole.log(routes.map(r => r.path));\n// JavaScript lesson 1650: Angular Routing",
        "خروجی نمونه:\n[ '', 'home' ]\nنکته: خروجی مثال درس «Angular Routing» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1651,
        "Svelte Introduction",
        "این درس به موضوع «Svelte Introduction» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Svelte Introduction: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Svelte Introduction: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const svelte = { compiler: true, output: 'small vanilla JavaScript', reactivity: 'assignments' };\nconsole.log(svelte.compiler, svelte.output);\n// JavaScript lesson 1651: Svelte Introduction",
        "خروجی نمونه:\ntrue small vanilla JavaScript\nنکته: خروجی مثال درس «Svelte Introduction» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1652,
        "Svelte Components",
        "این درس به موضوع «Svelte Components» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Svelte Components: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Svelte Components: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const profile = {\n  script: 'let name = \"Sara\";',\n  markup: '<h1>Hello {name}</h1>'\n};\nconsole.log(profile.markup);\n// JavaScript lesson 1652: Svelte Components",
        "خروجی نمونه:\n<h1>Hello {name}</h1>\nنکته: خروجی مثال درس «Svelte Components» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1653,
        "Svelte Reactivity",
        "این درس به موضوع «Svelte Reactivity» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Svelte Reactivity: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Svelte Reactivity: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "let count = 0;\nfunction update() {\n  count += 1;\n  console.log('Updated count:', count);\n}\nupdate();\nupdate();\n// JavaScript lesson 1653: Svelte Reactivity",
        "خروجی نمونه:\nUpdated count: 1\nUpdated count: 2\nنکته: خروجی مثال درس «Svelte Reactivity» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1654,
        "Next.js Overview",
        "این درس به موضوع «Next.js Overview» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Next.js Overview: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Next.js Overview: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const nextInfo = { framework: 'Next.js', rendering: ['SSR', 'SSG', 'ISR', 'client'], base: 'React' };\nconsole.log(nextInfo.base, nextInfo.rendering.join(', '));\n// JavaScript lesson 1654: Next.js Overview",
        "خروجی نمونه:\nReact SSR, SSG, ISR, client\nنکته: خروجی مثال درس «Next.js Overview» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1655,
        "Nuxt Overview",
        "این درس به موضوع «Nuxt Overview» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Nuxt Overview: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Nuxt Overview: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const nuxtInfo = { framework: 'Nuxt', base: 'Vue', feature: 'file-based routing' };\nconsole.log(nuxtInfo.base, nuxtInfo.feature);\n// JavaScript lesson 1655: Nuxt Overview",
        "خروجی نمونه:\nVue file-based routing\nنکته: خروجی مثال درس «Nuxt Overview» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1656,
        "Framework Comparison",
        "این درس به موضوع «Framework Comparison» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Framework Comparison: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Framework Comparison: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const frameworks = [\n  { name: 'React', style: 'library', language: 'JSX' },\n  { name: 'Vue', style: 'progressive framework', language: 'SFC' },\n  { name: 'Angular', style: 'full framework', language: 'TypeScript' }\n];\nframeworks.forEach(f => console.log(f.name + ': ' + f.style));\n// JavaScript lesson 1656: Framework Comparison",
        "خروجی نمونه:\nReact: library\nVue: progressive framework\nAngular: full framework\nنکته: خروجی مثال درس «Framework Comparison» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

    add(1657,
        "Choosing a JavaScript Framework",
        "این درس به موضوع «Choosing a JavaScript Framework» در بخش کتابخانه‌ها و فریم‌ورک‌ها می‌پردازد. تفاوت کتابخانه و فریم‌ورک و مبانی React، Vue، Angular، Svelte و Next/Nuxt را می‌آموزید.",
        ["Choosing a JavaScript Framework: مفهوم فریم‌ورک موردنظر را در یک کامپوننت یا مثال کوچک نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Choosing a JavaScript Framework: مدل واکنش‌پذیری و چرخه عمر را بشناسید و از props/state درست استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک کامپوننت ساده با state و رویداد بسازید."],
        "const factors = ['team size', 'project size', 'ecosystem', 'performance needs', 'learning curve'];\nfactors.forEach(f => console.log('Consider:', f));\n// JavaScript lesson 1657: Choosing a JavaScript Framework",
        "خروجی نمونه:\nConsider: team size\nConsider: project size\nConsider: ecosystem\nConsider: performance needs\nConsider: learning curve\nنکته: خروجی مثال درس «Choosing a JavaScript Framework» را با مفهوم آن مقایسه کنید.",
        "فریم‌ورک را بر اساس اندازه تیم، نیاز پروژه و اکوسیستم انتخاب کنید نه مد روز.",
        "javascript");

})();
