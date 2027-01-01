(function () {
    const add = jsGroup("50. JavaScript Practical Projects");

    add(1696,
        "Hello World Application",
        "این درس به موضوع «Hello World Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Hello World Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Hello World Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "document.querySelector('#app').textContent = 'Hello, World!';\nconsole.log('Hello, World!');\n// JavaScript lesson 1696: Hello World Application",
        "خروجی نمونه:\nHello, World!\nنکته: خروجی مثال درس «Hello World Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1697,
        "Simple Calculator",
        "این درس به موضوع «Simple Calculator» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Simple Calculator: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Simple Calculator: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function calculate(a, operator, b) {\n  const ops = { '+': (x, y) => x + y, '-': (x, y) => x - y, '*': (x, y) => x * y, '/': (x, y) => y === 0 ? 'Cannot divide by zero' : x / y };\n  return ops[operator] ? ops[operator](a, b) : 'Unknown operator';\n}\nconsole.log(calculate(6, '*', 7));\n// JavaScript lesson 1697: Simple Calculator",
        "خروجی نمونه:\n42\nنکته: خروجی مثال درس «Simple Calculator» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1698,
        "Number Guessing Game",
        "این درس به موضوع «Number Guessing Game» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Number Guessing Game: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Number Guessing Game: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const secret = 7;\nlet attempts = 0;\nfunction guess(value) {\n  attempts++;\n  if (value === secret) return 'Correct in ' + attempts + ' attempts';\n  return value < secret ? 'Higher' : 'Lower';\n}\nconsole.log(guess(3), guess(9), guess(7));\n// JavaScript lesson 1698: Number Guessing Game",
        "خروجی نمونه:\nHigher Lower Correct in 3 attempts\nنکته: خروجی مثال درس «Number Guessing Game» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1699,
        "Random Number Generator",
        "این درس به موضوع «Random Number Generator» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Random Number Generator: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Random Number Generator: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function randomInt(min, max) {\n  return Math.floor(Math.random() * (max - min + 1)) + min;\n}\nconst n = randomInt(1, 10);\nconsole.log(n >= 1 && n <= 10);\n// JavaScript lesson 1699: Random Number Generator",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Random Number Generator» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1700,
        "Digital Clock",
        "این درس به موضوع «Digital Clock» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Digital Clock: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Digital Clock: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function formatTime(date) {\n  return date.toTimeString().slice(0, 8);\n}\nconsole.log(formatTime(new Date('2026-03-15T10:30:45Z')).length);\n// JavaScript lesson 1700: Digital Clock",
        "خروجی نمونه:\n8\nنکته: خروجی مثال درس «Digital Clock» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1701,
        "Stopwatch Application",
        "این درس به موضوع «Stopwatch Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Stopwatch Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Stopwatch Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "let elapsed = 0;\nlet running = false;\nlet timer = null;\nfunction start() {\n  if (running) return;\n  running = true;\n  timer = setInterval(() => { elapsed += 10; }, 10);\n}\nfunction stop() { running = false; clearInterval(timer); }\nfunction reset() { elapsed = 0; }\nconsole.log(typeof start, typeof stop, typeof reset);\n// JavaScript lesson 1701: Stopwatch Application",
        "خروجی نمونه:\nfunction function function\nنکته: خروجی مثال درس «Stopwatch Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1702,
        "Countdown Timer",
        "این درس به موضوع «Countdown Timer» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Countdown Timer: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Countdown Timer: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function countdown(seconds, onTick) {\n  let remaining = seconds;\n  const id = setInterval(() => {\n    onTick(remaining);\n    if (remaining-- === 0) clearInterval(id);\n  }, 1000);\n}\nconsole.log('Countdown ready');\n// JavaScript lesson 1702: Countdown Timer",
        "خروجی نمونه:\nCountdown ready\nنکته: خروجی مثال درس «Countdown Timer» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1703,
        "To-Do List",
        "این درس به موضوع «To-Do List» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["To-Do List: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "To-Do List: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function createTodoApp() {\n  const todos = [];\n  return {\n    add(title) { todos.push({ id: todos.length + 1, title, done: false }); return todos.at(-1); },\n    toggle(id) { const t = todos.find(x => x.id === id); if (t) t.done = !t.done; },\n    list() { return todos; }\n  };\n}\nconst app = createTodoApp();\napp.add('Learn JS');\napp.add('Build a project');\napp.toggle(1);\nconsole.log(app.list());\n// JavaScript lesson 1703: To-Do List",
        "خروجی نمونه:\n[ { id: 1, title: 'Learn JS', done: true }, { id: 2, title: 'Build a project', done: false } ]\nنکته: خروجی مثال درس «To-Do List» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1704,
        "Notes Application",
        "این درس به موضوع «Notes Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Notes Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Notes Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "class NoteStore {\n  constructor() { this.notes = []; }\n  add(text) { const note = { id: Date.now(), text }; this.notes.push(note); return note; }\n  remove(id) { this.notes = this.notes.filter(n => n.id !== id); }\n}\nconst store = new NoteStore();\nstore.add('First note');\nconsole.log(store.notes.length);\n// JavaScript lesson 1704: Notes Application",
        "خروجی نمونه:\n1\nنکته: خروجی مثال درس «Notes Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1705,
        "Weather Application",
        "این درس به موضوع «Weather Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Weather Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Weather Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "async function getWeather(city) {\n  const url = 'https://api.example.com/weather?city=' + encodeURIComponent(city);\n  const response = await fetch(url);\n  if (!response.ok) throw new Error('Weather request failed');\n  return response.json();\n}\nconsole.log(typeof getWeather);\n// JavaScript lesson 1705: Weather Application",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Weather Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1706,
        "Currency Converter",
        "این درس به موضوع «Currency Converter» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Currency Converter: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Currency Converter: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const rates = { USD: 1, EUR: 0.92, IRR: 42000 };\nfunction convert(amount, from, to) {\n  return (amount / rates[from]) * rates[to];\n}\nconsole.log(convert(100, 'USD', 'EUR'));\n// JavaScript lesson 1706: Currency Converter",
        "خروجی نمونه:\n92\nنکته: خروجی مثال درس «Currency Converter» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1707,
        "Unit Converter",
        "این درس به موضوع «Unit Converter» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Unit Converter: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Unit Converter: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const units = { km: 1000, m: 1, cm: 0.01 };\nfunction convertLength(value, from, to) {\n  return value * units[from] / units[to];\n}\nconsole.log(convertLength(2, 'km', 'm'));\n// JavaScript lesson 1707: Unit Converter",
        "خروجی نمونه:\n2000\nنکته: خروجی مثال درس «Unit Converter» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1708,
        "Password Generator",
        "این درس به موضوع «Password Generator» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Password Generator: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Password Generator: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function generatePassword(length = 12) {\n  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';\n  const bytes = crypto.getRandomValues(new Uint8Array(length));\n  return [...bytes].map(b => chars[b % chars.length]).join('');\n}\nconsole.log(generatePassword(12).length);\n// JavaScript lesson 1708: Password Generator",
        "خروجی نمونه:\n12\nنکته: خروجی مثال درس «Password Generator» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1709,
        "Form Validation Application",
        "این درس به موضوع «Form Validation Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Form Validation Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Form Validation Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function validate(form) {\n  const errors = {};\n  if (!form.email?.includes('@')) errors.email = 'Invalid email';\n  if ((form.password || '').length < 8) errors.password = 'Password must be at least 8 characters';\n  return { valid: Object.keys(errors).length === 0, errors };\n}\nconsole.log(validate({ email: 'sara@example.com', password: '12345678' }));\nconsole.log(validate({ email: 'bad', password: '123' }));\n// JavaScript lesson 1709: Form Validation Application",
        "خروجی نمونه:\n{ valid: true, errors: {} }\n{ valid: false, errors: { email: 'Invalid email', password: 'Password must be at least 8 characters' } }\nنکته: خروجی مثال درس «Form Validation Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1710,
        "Quiz Application",
        "این درس به موضوع «Quiz Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Quiz Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Quiz Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const questions = [\n  { q: '2 + 2 = ?', options: [3, 4, 5], answer: 4 },\n  { q: 'JS stands for?', options: ['JavaScript', 'Java'], answer: 'JavaScript' }\n];\nfunction score(answers) {\n  return questions.reduce((total, q, i) => total + (answers[i] === q.answer ? 1 : 0), 0);\n}\nconsole.log(score([4, 'JavaScript']));\n// JavaScript lesson 1710: Quiz Application",
        "خروجی نمونه:\n2\nنکته: خروجی مثال درس «Quiz Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1711,
        "Expense Tracker",
        "این درس به موضوع «Expense Tracker» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Expense Tracker: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Expense Tracker: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const expenses = [];\nfunction addExpense(title, amount) {\n  expenses.push({ id: expenses.length + 1, title, amount });\n}\nfunction total() { return expenses.reduce((sum, e) => sum + e.amount, 0); }\naddExpense('Coffee', 5);\naddExpense('Book', 20);\nconsole.log(total());\n// JavaScript lesson 1711: Expense Tracker",
        "خروجی نمونه:\n25\nنکته: خروجی مثال درس «Expense Tracker» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1712,
        "Personal Budget Manager",
        "این درس به موضوع «Personal Budget Manager» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Personal Budget Manager: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Personal Budget Manager: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const budget = { income: 1000, expenses: [200, 350] };\nconst remaining = budget.income - budget.expenses.reduce((a, b) => a + b, 0);\nconsole.log('Remaining:', remaining);\n// JavaScript lesson 1712: Personal Budget Manager",
        "خروجی نمونه:\nRemaining: 450\nنکته: خروجی مثال درس «Personal Budget Manager» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1713,
        "Contact Management Application",
        "این درس به موضوع «Contact Management Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Contact Management Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Contact Management Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const contacts = [];\nfunction addContact(name, email) { contacts.push({ name, email }); }\nfunction search(query) { return contacts.filter(c => c.name.toLowerCase().includes(query.toLowerCase())); }\naddContact('Sara', 'sara@example.com');\naddContact('Ali', 'ali@example.com');\nconsole.log(search('sa'));\n// JavaScript lesson 1713: Contact Management Application",
        "خروجی نمونه:\n[ { name: 'Sara', email: 'sara@example.com' } ]\nنکته: خروجی مثال درس «Contact Management Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1714,
        "Image Gallery",
        "این درس به موضوع «Image Gallery» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Image Gallery: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Image Gallery: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const images = [\n  { src: '1.jpg', alt: 'Photo 1' },\n  { src: '2.jpg', alt: 'Photo 2' }\n];\nconst gallery = document.querySelector('#gallery');\nconst fragment = document.createDocumentFragment();\nimages.forEach(img => {\n  const el = document.createElement('img');\n  el.src = img.src; el.alt = img.alt; el.loading = 'lazy';\n  fragment.appendChild(el);\n});\ngallery?.appendChild(fragment);\nconsole.log('Rendered images:', images.length);\n// JavaScript lesson 1714: Image Gallery",
        "خروجی نمونه:\nRendered images: 2\nنکته: خروجی مثال درس «Image Gallery» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1715,
        "Image Slider",
        "این درس به موضوع «Image Slider» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Image Slider: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Image Slider: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const slides = ['slide1.jpg', 'slide2.jpg', 'slide3.jpg'];\nlet index = 0;\nfunction next() { index = (index + 1) % slides.length; return slides[index]; }\nfunction prev() { index = (index - 1 + slides.length) % slides.length; return slides[index]; }\nconsole.log(next(), prev());\n// JavaScript lesson 1715: Image Slider",
        "خروجی نمونه:\nslide2.jpg slide1.jpg\nنکته: خروجی مثال درس «Image Slider» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1716,
        "Modal Popup",
        "این درس به موضوع «Modal Popup» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Modal Popup: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Modal Popup: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const dialog = document.querySelector('#modal');\nfunction openModal() { dialog.showModal(); }\nfunction closeModal() { dialog.close(); }\ndialog?.addEventListener('close', () => console.log('Modal closed'));\n// JavaScript lesson 1716: Modal Popup",
        "خروجی نمونه:\nModal opens and closes with dialog API\nنکته: خروجی مثال درس «Modal Popup» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1717,
        "Tab Navigation",
        "این درس به موضوع «Tab Navigation» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Tab Navigation: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Tab Navigation: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const tabs = ['Overview', 'Details', 'Reviews'];\nfunction selectTab(tab) {\n  tabs.forEach(t => console.log(t === tab ? '[active] ' + t : t));\n}\nselectTab('Details');\n// JavaScript lesson 1717: Tab Navigation",
        "خروجی نمونه:\nOverview\n[active] Details\nReviews\nنکته: خروجی مثال درس «Tab Navigation» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1718,
        "Accordion Component",
        "این درس به موضوع «Accordion Component» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Accordion Component: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Accordion Component: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const items = ['Question 1', 'Question 2'];\nlet openIndex = 0;\nfunction toggle(index) { openIndex = openIndex === index ? -1 : index; return openIndex; }\nconsole.log(toggle(0), toggle(1));\n// JavaScript lesson 1718: Accordion Component",
        "خروجی نمونه:\n-1 1\nنکته: خروجی مثال درس «Accordion Component» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1719,
        "Search and Filter Application",
        "این درس به موضوع «Search and Filter Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Search and Filter Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Search and Filter Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const items = ['JavaScript', 'Java', 'Python', 'TypeScript'];\nfunction search(query, category) {\n  return items.filter(item => item.toLowerCase().includes(query.toLowerCase()));\n}\nconsole.log(search('java'));\n// JavaScript lesson 1719: Search and Filter Application",
        "خروجی نمونه:\n[ 'JavaScript', 'Java' ]\nنکته: خروجی مثال درس «Search and Filter Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1720,
        "Pagination Component",
        "این درس به موضوع «Pagination Component» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Pagination Component: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Pagination Component: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function paginate(items, page, pageSize) {\n  const start = (page - 1) * pageSize;\n  return { items: items.slice(start, start + pageSize), totalPages: Math.ceil(items.length / pageSize) };\n}\nconsole.log(paginate([1, 2, 3, 4, 5], 2, 2));\n// JavaScript lesson 1720: Pagination Component",
        "خروجی نمونه:\n{ items: [ 3, 4 ], totalPages: 3 }\nنکته: خروجی مثال درس «Pagination Component» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1721,
        "Infinite Scroll Application",
        "این درس به موضوع «Infinite Scroll Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Infinite Scroll Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Infinite Scroll Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "let page = 1;\nlet loading = false;\nasync function loadMore() {\n  if (loading) return;\n  loading = true;\n  const response = await fetch('/api/items?page=' + page);\n  const items = await response.json();\n  console.log('Loaded page', page, 'count', items.length);\n  page++;\n  loading = false;\n}\nconsole.log(typeof loadMore);\n// JavaScript lesson 1721: Infinite Scroll Application",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Infinite Scroll Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1722,
        "Drag and Drop Application",
        "این درس به موضوع «Drag and Drop Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Drag and Drop Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Drag and Drop Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const item = document.querySelector('#item');\nconst zone = document.querySelector('#zone');\nitem?.addEventListener('dragstart', event => event.dataTransfer.setData('text/plain', item.id));\nzone?.addEventListener('dragover', event => event.preventDefault());\nzone?.addEventListener('drop', event => {\n  event.preventDefault();\n  const id = event.dataTransfer.getData('text/plain');\n  console.log('Dropped:', id);\n});\n// JavaScript lesson 1722: Drag and Drop Application",
        "خروجی نمونه:\nDropped: item\nنکته: خروجی مثال درس «Drag and Drop Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1723,
        "File Upload Application",
        "این درس به موضوع «File Upload Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["File Upload Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "File Upload Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const input = document.querySelector('#file');\ninput?.addEventListener('change', async () => {\n  const file = input.files[0];\n  if (!file) return;\n  const formData = new FormData();\n  formData.append('file', file);\n  const response = await fetch('/api/upload', { method: 'POST', body: formData });\n  console.log('Upload status:', response.status);\n});\n// JavaScript lesson 1723: File Upload Application",
        "خروجی نمونه:\nUpload status: 201\nنکته: خروجی مثال درس «File Upload Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1724,
        "Markdown Editor",
        "این درس به موضوع «Markdown Editor» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Markdown Editor: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Markdown Editor: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function renderMarkdown(text) {\n  return text\n    .replace(/^### (.*)$/gm, '<h3>$1</h3>')\n    .replace(/^## (.*)$/gm, '<h2>$1</h2>')\n    .replace(/\\*\\*(.*?)\\*\\*/g, '<strong>$1</strong>');\n}\nconsole.log(renderMarkdown('## Title\\n**bold**'));\n// JavaScript lesson 1724: Markdown Editor",
        "خروجی نمونه:\n<h2>Title</h2>\n<strong>bold</strong>\nنکته: خروجی مثال درس «Markdown Editor» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1725,
        "Rich Text Editor",
        "این درس به موضوع «Rich Text Editor» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Rich Text Editor: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Rich Text Editor: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const editor = document.querySelector('#editor');\nconst html = editor?.innerHTML || '<p>Hello</p>';\nconsole.log('Formatting commands: bold, italic, list');\nconsole.log('Sanitize HTML before saving');\n// JavaScript lesson 1725: Rich Text Editor",
        "خروجی نمونه:\nFormatting commands: bold, italic, list\nSanitize HTML before saving\nنکته: خروجی مثال درس «Rich Text Editor» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1726,
        "JSON Formatter",
        "این درس به موضوع «JSON Formatter» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["JSON Formatter: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Formatter: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function formatJson(text) {\n  try {\n    return JSON.stringify(JSON.parse(text), null, 2);\n  } catch (error) {\n    return 'Invalid JSON: ' + error.message;\n  }\n}\nconsole.log(formatJson('{\"a\":1,\"b\":[2,3]}'));\n// JavaScript lesson 1726: JSON Formatter",
        "خروجی نمونه:\n{\\n  \"a\": 1,\\n  \"b\": [\\n    2,\\n    3\\n  ]\\n}\nنکته: خروجی مثال درس «JSON Formatter» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1727,
        "URL Shortener Frontend",
        "این درس به موضوع «URL Shortener Frontend» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["URL Shortener Frontend: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "URL Shortener Frontend: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "async function shorten(longUrl) {\n  const response = await fetch('/api/shorten', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ url: longUrl })\n  });\n  const data = await response.json();\n  return data.shortUrl;\n}\nconsole.log(typeof shorten);\n// JavaScript lesson 1727: URL Shortener Frontend",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «URL Shortener Frontend» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1728,
        "REST API Client",
        "این درس به موضوع «REST API Client» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["REST API Client: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "REST API Client: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "class ApiClient {\n  constructor(baseUrl) { this.baseUrl = baseUrl; }\n  async request(path, options = {}) {\n    const response = await fetch(this.baseUrl + path, {\n      headers: { 'Content-Type': 'application/json' },\n      ...options\n    });\n    if (!response.ok) throw new Error('HTTP ' + response.status);\n    return response.json();\n  }\n  get(path) { return this.request(path); }\n}\nconsole.log(typeof new ApiClient('/api').get);\n// JavaScript lesson 1728: REST API Client",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «REST API Client» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1729,
        "Chat Application",
        "این درس به موضوع «Chat Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Chat Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Chat Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const messages = [];\nfunction sendMessage(author, text) {\n  const message = { id: messages.length + 1, author, text, time: Date.now() };\n  messages.push(message);\n  return message;\n}\nsendMessage('Sara', 'Hello!');\nconsole.log(messages[0].text, messages.length);\n// JavaScript lesson 1729: Chat Application",
        "خروجی نمونه:\nHello! 1\nنکته: خروجی مثال درس «Chat Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1730,
        "Real-Time Notification System",
        "این درس به موضوع «Real-Time Notification System» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Real-Time Notification System: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Real-Time Notification System: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const socket = new WebSocket('wss://example.com/notifications');\nsocket.addEventListener('open', () => socket.send(JSON.stringify({ type: 'subscribe' })));\nsocket.addEventListener('message', event => console.log('Notification:', event.data));\n// JavaScript lesson 1730: Real-Time Notification System",
        "خروجی نمونه:\nNotification: Welcome\nنکته: خروجی مثال درس «Real-Time Notification System» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1731,
        "Kanban Board",
        "این درس به موضوع «Kanban Board» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Kanban Board: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Kanban Board: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const board = {\n  todo: [{ id: 1, title: 'Task A' }],\n  doing: [],\n  done: []\n};\nfunction move(from, to, id) {\n  const index = board[from].findIndex(t => t.id === id);\n  if (index === -1) return false;\n  const [task] = board[from].splice(index, 1);\n  board[to].push(task);\n  return true;\n}\nmove('todo', 'done', 1);\nconsole.log(board.todo.length, board.done.length);\n// JavaScript lesson 1731: Kanban Board",
        "خروجی نمونه:\n0 1\nنکته: خروجی مثال درس «Kanban Board» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1732,
        "E-Commerce Shopping Cart",
        "این درس به موضوع «E-Commerce Shopping Cart» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["E-Commerce Shopping Cart: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "E-Commerce Shopping Cart: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const cart = new Map();\nfunction addItem(id, price, qty = 1) {\n  const current = cart.get(id) || { price, qty: 0 };\n  cart.set(id, { price, qty: current.qty + qty });\n}\naddItem('book', 20, 2);\naddItem('pen', 5);\nconst total = [...cart.values()].reduce((sum, item) => sum + item.price * item.qty, 0);\nconsole.log(total);\n// JavaScript lesson 1732: E-Commerce Shopping Cart",
        "خروجی نمونه:\n45\nنکته: خروجی مثال درس «E-Commerce Shopping Cart» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1733,
        "Blog Application",
        "این درس به موضوع «Blog Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Blog Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Blog Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const posts = [];\nfunction createPost(title, body) {\n  const post = { id: posts.length + 1, title, body, createdAt: new Date().toISOString() };\n  posts.push(post);\n  return post;\n}\ncreatePost('First Post', 'Hello world');\nconsole.log(posts[0].title, posts.length);\n// JavaScript lesson 1733: Blog Application",
        "خروجی نمونه:\nFirst Post 1\nنکته: خروجی مثال درس «Blog Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1734,
        "Authentication Application",
        "این درس به موضوع «Authentication Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Authentication Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Authentication Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "function login({ email, password }) {\n  if (!email || !password) return { ok: false, error: 'Missing credentials' };\n  return { ok: true, user: { email }, token: 'demo-token' };\n}\nconsole.log(login({ email: 'sara@example.com', password: 'secret' }));\nconsole.log(login({ email: '', password: '' }));\n// JavaScript lesson 1734: Authentication Application",
        "خروجی نمونه:\n{ ok: true, user: { email: 'sara@example.com' }, token: 'demo-token' }\n{ ok: false, error: 'Missing credentials' }\nنکته: خروجی مثال درس «Authentication Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1735,
        "Dashboard Application",
        "این درس به موضوع «Dashboard Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Dashboard Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Dashboard Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const widgets = [\n  { title: 'Sales', value: 1250 },\n  { title: 'Users', value: 340 }\n];\nfunction renderDashboard() {\n  return widgets.map(w => w.title + ': ' + w.value).join(' | ');\n}\nconsole.log(renderDashboard());\n// JavaScript lesson 1735: Dashboard Application",
        "خروجی نمونه:\nSales: 1250 | Users: 340\nنکته: خروجی مثال درس «Dashboard Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1736,
        "Progressive Web App",
        "این درس به موضوع «Progressive Web App» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Progressive Web App: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Progressive Web App: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "const manifest = {\n  name: 'JS PWA',\n  start_url: '/',\n  display: 'standalone',\n  icons: [{ src: '/icon.png', sizes: '192x192', type: 'image/png' }]\n};\nconsole.log(manifest.name, manifest.display);\n// JavaScript lesson 1736: Progressive Web App",
        "خروجی نمونه:\nJS PWA standalone\nنکته: خروجی مثال درس «Progressive Web App» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

    add(1737,
        "Full-Stack JavaScript Application",
        "این درس به موضوع «Full-Stack JavaScript Application» در بخش پروژه‌های کاربردی می‌پردازد. از ماشین‌حساب و ساعت دیجیتال تا فروشگاه و داشبورد، ایده‌های پروژه را به نسخه کوچک و اجرایی تبدیل می‌کنید.",
        ["Full-Stack JavaScript Application: پروژه موردنظر را به حداقل قابلیت ارزشمند (MVP) محدود و پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Full-Stack JavaScript Application: حالت‌های خطا، ورودی خالی و ذخیره‌سازی/بازیابی داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نسخه کوچک پروژه را با چند رویداد و داده نمونه تکمیل کنید."],
        "// Backend (Node/Express) + Frontend (fetch)\nasync function loadUsers() {\n  const response = await fetch('/api/users');\n  const users = await response.json();\n  return users;\n}\nconst routes = {\n  api: 'Express serves /api/users',\n  client: 'Browser renders users'\n};\nconsole.log(routes.api);\nconsole.log(routes.client);\n// JavaScript lesson 1737: Full-Stack JavaScript Application",
        "خروجی نمونه:\nExpress serves /api/users\nBrowser renders users\nنکته: خروجی مثال درس «Full-Stack JavaScript Application» را با مفهوم آن مقایسه کنید.",
        "پروژه را کوچک شروع کنید، قابلیت‌ها را تدریجی اضافه کنید و هر بخش را جدا تست نمایید.",
        "javascript");

})();
