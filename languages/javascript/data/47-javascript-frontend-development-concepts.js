(function () {
    const add = jsGroup("47. JavaScript Frontend Development Concepts");

    add(1611,
        "Frontend Development Fundamentals",
        "این درس به موضوع «Frontend Development Fundamentals» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Frontend Development Fundamentals: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Frontend Development Fundamentals: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const layers = ['HTML: structure', 'CSS: presentation', 'JavaScript: behavior'];\nlayers.forEach(layer => console.log(layer));\n// JavaScript lesson 1611: Frontend Development Fundamentals",
        "خروجی نمونه:\nHTML: structure\nCSS: presentation\nJavaScript: behavior\nنکته: خروجی مثال درس «Frontend Development Fundamentals» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1612,
        "HTML Integration",
        "این درس به موضوع «HTML Integration» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["HTML Integration: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "HTML Integration: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "<main id=\"app\">\n  <h1>Hello Frontend</h1>\n  <button id=\"btn\">Click</button>\n</main>\n<script src=\"app.js\" defer></script>\n<!-- JavaScript lesson 1612: HTML Integration -->",
        "خروجی نمونه:\nThe page is ready for JavaScript behavior\nنکته: خروجی مثال درس «HTML Integration» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "html");

    add(1613,
        "CSS Integration",
        "این درس به موضوع «CSS Integration» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["CSS Integration: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "CSS Integration: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const el = document.querySelector('#box');\nel.classList.add('active');\nconsole.log(getComputedStyle(el).display);\n// JavaScript lesson 1613: CSS Integration",
        "خروجی نمونه:\nblock\nنکته: برای تغییر ظاهر، کلاس CSS را جابه‌جا کنید نه استایل درون‌خطی را.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1614,
        "DOM-Based Applications",
        "این درس به موضوع «DOM-Based Applications» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["DOM-Based Applications: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "DOM-Based Applications: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const state = { count: 0 };\nfunction render() {\n  document.querySelector('#count').textContent = state.count;\n}\ndocument.querySelector('#inc').addEventListener('click', () => {\n  state.count++;\n  render();\n});\n// JavaScript lesson 1614: DOM-Based Applications",
        "خروجی نمونه:\nCounter updates when the button is clicked\nنکته: خروجی مثال درس «DOM-Based Applications» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1615,
        "Single Page Applications",
        "این درس به موضوع «Single Page Applications» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Single Page Applications: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Single Page Applications: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const routes = {\n  '/': 'Home',\n  '/about': 'About',\n  '/contact': 'Contact'\n};\nfunction router(path) {\n  document.querySelector('#app').textContent = routes[path] || 'Not found';\n}\nrouter('/about');\nconsole.log(routes['/about']);\n// JavaScript lesson 1615: Single Page Applications",
        "خروجی نمونه:\nAbout\nنکته: در SPA ناوبری بدون بارگذاری کامل صفحه و با مدیریت تاریخ مرورگر انجام می‌شود.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1616,
        "Client-Side Routing",
        "این درس به موضوع «Client-Side Routing» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Client-Side Routing: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Client-Side Routing: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const routes = ['/', '/products', '/cart'];\nfunction navigate(path) {\n  history.pushState({ path }, '', path);\n  console.log('Rendered:', path);\n}\nwindow.addEventListener('popstate', () => console.log('Rendered:', location.pathname));\nnavigate('/products');\n// JavaScript lesson 1616: Client-Side Routing",
        "خروجی نمونه:\nRendered: /products\nنکته: خروجی مثال درس «Client-Side Routing» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1617,
        "State Management Concepts",
        "این درس به موضوع «State Management Concepts» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["State Management Concepts: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "State Management Concepts: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const createStore = (initial) => {\n  let state = initial;\n  const listeners = new Set();\n  return {\n    getState: () => state,\n    setState: next => { state = { ...state, ...next }; listeners.forEach(fn => fn(state)); },\n    subscribe: fn => listeners.add(fn)\n  };\n};\nconst store = createStore({ count: 0 });\nstore.subscribe(s => console.log('State:', s));\nstore.setState({ count: 1 });\n// JavaScript lesson 1617: State Management Concepts",
        "خروجی نمونه:\nState: { count: 1 }\nنکته: خروجی مثال درس «State Management Concepts» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1618,
        "Component-Based Architecture",
        "این درس به موضوع «Component-Based Architecture» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Component-Based Architecture: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Component-Based Architecture: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "function createButton({ label, onClick }) {\n  const button = document.createElement('button');\n  button.textContent = label;\n  button.addEventListener('click', onClick);\n  return button;\n}\nconst button = createButton({ label: 'Save', onClick: () => console.log('Saved') });\nconsole.log(button.textContent);\n// JavaScript lesson 1618: Component-Based Architecture",
        "خروجی نمونه:\nSave\nنکته: خروجی مثال درس «Component-Based Architecture» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1619,
        "Virtual DOM Concepts",
        "این درس به موضوع «Virtual DOM Concepts» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Virtual DOM Concepts: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Virtual DOM Concepts: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const vnode = (type, props, children) => ({ type, props, children });\nconst tree = vnode('div', { id: 'app' }, [vnode('h1', {}, ['Hello'])]);\nconsole.log(tree.type, tree.children[0].children[0]);\n// JavaScript lesson 1619: Virtual DOM Concepts",
        "خروجی نمونه:\ndiv Hello\nنکته: خروجی مثال درس «Virtual DOM Concepts» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1620,
        "Frontend Data Flow",
        "این درس به موضوع «Frontend Data Flow» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Frontend Data Flow: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Frontend Data Flow: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const state = { items: ['a', 'b'] };\nfunction render(items) { console.log('Render:', items.join(', ')); }\nrender(state.items);\nstate.items = [...state.items, 'c'];\nrender(state.items);\n// JavaScript lesson 1620: Frontend Data Flow",
        "خروجی نمونه:\nRender: a, b\nRender: a, b, c\nنکته: خروجی مثال درس «Frontend Data Flow» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1621,
        "API Integration",
        "این درس به موضوع «API Integration» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["API Integration: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "API Integration: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "async function loadProducts() {\n  const response = await fetch('/api/products');\n  if (!response.ok) throw new Error('HTTP ' + response.status);\n  const products = await response.json();\n  return products;\n}\nconsole.log(typeof loadProducts);\n// JavaScript lesson 1621: API Integration",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «API Integration» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1622,
        "Form Management",
        "این درس به موضوع «Form Management» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Form Management: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Form Management: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const form = document.querySelector('#signup');\nconst data = Object.fromEntries(new FormData(form));\nconsole.log(data);\nform.reset();\n// JavaScript lesson 1622: Form Management",
        "خروجی نمونه:\n{ name: 'Sara', email: 'sara@example.com' }\nنکته: خروجی مثال درس «Form Management» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1623,
        "Frontend Validation",
        "این درس به موضوع «Frontend Validation» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Frontend Validation: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Frontend Validation: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "function validateEmail(value) {\n  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);\n}\nconsole.log(validateEmail('sara@example.com'), validateEmail('bad'));\n// JavaScript lesson 1623: Frontend Validation",
        "خروجی نمونه:\ntrue false\nنکته: خروجی مثال درس «Frontend Validation» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1624,
        "Accessibility with JavaScript",
        "این درس به موضوع «Accessibility with JavaScript» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Accessibility with JavaScript: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Accessibility with JavaScript: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const status = document.querySelector('#status');\nstatus.setAttribute('role', 'status');\nstatus.setAttribute('aria-live', 'polite');\nstatus.textContent = 'Saved successfully';\n// JavaScript lesson 1624: Accessibility with JavaScript",
        "خروجی نمونه:\nScreen readers announce: Saved successfully\nنکته: خروجی مثال درس «Accessibility with JavaScript» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1625,
        "Responsive Web Applications",
        "این درس به موضوع «Responsive Web Applications» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Responsive Web Applications: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Responsive Web Applications: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const media = window.matchMedia('(max-width: 768px)');\nfunction handleChange(event) {\n  console.log(event.matches ? 'Mobile layout' : 'Desktop layout');\n}\nmedia.addEventListener('change', handleChange);\n// JavaScript lesson 1625: Responsive Web Applications",
        "خروجی نمونه:\nMobile layout\nنکته: خروجی مثال درس «Responsive Web Applications» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1626,
        "Browser Compatibility",
        "این درس به موضوع «Browser Compatibility» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Browser Compatibility: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Browser Compatibility: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const checks = {\n  fetch: typeof fetch === 'function',\n  promiseAllSettled: typeof Promise.allSettled === 'function',\n  optionalChaining: (() => { try { eval('a?.b'); return true; } catch { return false; } })()\n};\nconsole.log(checks);\n// JavaScript lesson 1626: Browser Compatibility",
        "خروجی نمونه:\n{ fetch: true, promiseAllSettled: true, optionalChaining: true }\nنکته: خروجی مثال درس «Browser Compatibility» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1627,
        "Frontend Performance",
        "این درس به موضوع «Frontend Performance» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Frontend Performance: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Frontend Performance: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const images = document.querySelectorAll('img');\nimages.forEach(img => {\n  img.loading = 'lazy';\n  img.decoding = 'async';\n});\nconsole.log('Lazy loading configured for', images.length, 'images');\n// JavaScript lesson 1627: Frontend Performance",
        "خروجی نمونه:\nLazy loading configured for 3 images\nنکته: خروجی مثال درس «Frontend Performance» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1628,
        "Frontend Security",
        "این درس به موضوع «Frontend Security» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Frontend Security: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Frontend Security: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const input = '<img src=x onerror=alert(1)>';\nconst output = document.querySelector('#output');\noutput.textContent = input;\nconsole.log(output.innerHTML);\n// JavaScript lesson 1628: Frontend Security",
        "خروجی نمونه:\n&lt;img src=x onerror=alert(1)&gt;\nنکته: خروجی مثال درس «Frontend Security» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1629,
        "Progressive Web Applications",
        "این درس به موضوع «Progressive Web Applications» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Progressive Web Applications: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Progressive Web Applications: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "const pwa = {\n  https: location.protocol === 'https:',\n  serviceWorker: 'serviceWorker' in navigator,\n  manifest: Boolean(document.querySelector('link[rel=\"manifest\"]'))\n};\nconsole.log(pwa);\n// JavaScript lesson 1629: Progressive Web Applications",
        "خروجی نمونه:\n{ https: true, serviceWorker: true, manifest: true }\nنکته: خروجی مثال درس «Progressive Web Applications» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "javascript");

    add(1630,
        "Frontend Deployment",
        "این درس به موضوع «Frontend Deployment» در بخش مفاهیم فرانت‌اند می‌پردازد. ادغام HTML/CSS، SPA، مسیریابی کلاینت، مدیریت state، کامپوننت، دسترس‌پذیری و کارایی و امنیت فرانت‌اند را می‌آموزید.",
        ["Frontend Deployment: مفهوم فرانت‌اند موردنظر را روی یک صفحه کوچک پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Frontend Deployment: به دسترس‌پذیری، وضعیت بارگذاری/خطا و کارایی رندر توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: حالت یک کامپوننت را تغییر دهید و DOM را به‌روزرسانی کنید."],
        "npm run build\n# Deploy the dist folder to a static host\nnpx vercel deploy dist\n# JavaScript lesson 1630: Frontend Deployment",
        "خروجی نمونه:\nBuild complete\nDeployed frontend\nنکته: خروجی مثال درس «Frontend Deployment» را با مفهوم آن مقایسه کنید.",
        "ساختار معنایی، دسترس‌پذیری و مرزبندی state را از ابتدا در طراحی لحاظ کنید.",
        "bash");

})();
