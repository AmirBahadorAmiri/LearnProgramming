(function () {
    const add = typescriptGroup("47. Practical TypeScript Projects");

    add(1014,
        "Command-Line Calculator",
        "Command-Line Calculator: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Command-Line Calculator: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Command-Line Calculator: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Command-Line Calculator\nfunction calculate(a: number, operator: string, b: number): number {\n  if (operator === \"+\") return a + b;\n  if (operator === \"-\") return a - b;\n  throw new Error(\"Unsupported operator\");\n}\nconsole.log(calculate(12, \"+\", 8));",
        "20",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Command-Line Calculator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1015,
        "Todo List Application",
        "Todo List Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Todo List Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Todo List Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Todo List Application\ninterface Todo { id: number; title: string; done: boolean; }\nconst todos: Todo[] = [];\ntodos.push({ id: 1, title: \"Learn TypeScript\", done: false });\nconsole.log(todos[0].title, todos.length);",
        "Learn TypeScript 1",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Todo List Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1016,
        "Type-Safe Form Validator",
        "Type-Safe Form Validator: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Type-Safe Form Validator: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Type-Safe Form Validator: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type-Safe Form Validator\ntype Form = { email: string; password: string };\nfunction validate(form: Form): string[] {\n  const errors: string[] = [];\n  if (!form.email.includes(\"@\")) errors.push(\"email\");\n  if (form.password.length < 6) errors.push(\"password\");\n  return errors;\n}\nconsole.log(validate({ email: \"a@b.com\", password: \"123456\" }).length);",
        "0",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Type-Safe Form Validator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1017,
        "Expense Tracker",
        "Expense Tracker: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Expense Tracker: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Expense Tracker: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Expense Tracker\ninterface Expense { title: string; amount: number; }\nconst expenses: Expense[] = [{ title: \"Book\", amount: 20 }, { title: \"Lunch\", amount: 15 }];\nconst total = expenses.reduce((sum, expense) => sum + expense.amount, 0);\nconsole.log(total);",
        "35",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Expense Tracker» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1018,
        "Weather Application",
        "Weather Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Weather Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Weather Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Weather Application\nasync function getWeather(city: string): Promise<{ city: string; temp: number }> {\n  return { city, temp: 25 };\n}\ngetWeather(\"Tehran\").then(weather => console.log(weather.city, weather.temp));",
        "Tehran 25",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Weather Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1019,
        "REST API Client",
        "REST API Client: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["REST API Client: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "REST API Client: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// REST API Client\nasync function getJson<T>(url: string): Promise<T> {\n  const response = await fetch(url);\n  return response.json() as Promise<T>;\n}\nconsole.log(typeof getJson);",
        "function",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «REST API Client» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1020,
        "CRUD Application",
        "CRUD Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["CRUD Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "CRUD Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// CRUD Application\ninterface Item { id: number; name: string; }\nconst items: Item[] = [];\nfunction create(item: Item): Item { items.push(item); return item; }\nfunction remove(id: number): Item[] { return items.filter(item => item.id !== id); }\ncreate({ id: 1, name: \"Book\" });\nconsole.log(remove(1).length);",
        "0",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «CRUD Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1021,
        "Node.js REST API",
        "Node.js REST API: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Node.js REST API: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Node.js REST API: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Node.js REST API\n// GET /api/users -> [{ id: 1, name: \"Ali\" }]\ninterface UserDto { id: number; name: string; }\nconst users: UserDto[] = [{ id: 1, name: \"Ali\" }];\nconsole.log(JSON.stringify(users));",
        "[{\"id\":1,\"name\":\"Ali\"}]",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Node.js REST API» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1022,
        "Authentication System",
        "Authentication System: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Authentication System: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Authentication System: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Authentication System\ninterface Session { token: string; expiresAt: number; }\nfunction createSession(userId: number): Session {\n  return { token: \"token-\" + userId, expiresAt: Date.now() + 3600000 };\n}\nconst session = createSession(7);\nconsole.log(session.token.startsWith(\"token-\"));",
        "true",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Authentication System» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1023,
        "File Management Application",
        "File Management Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["File Management Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "File Management Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// File Management Application\nimport { basename, posix } from \"node:path\";\nconst files = [\"src/index.ts\", \"README.md\"];\nconsole.log(files.map(file => basename(posix.normalize(file))).join(\",\"));",
        "index.ts,README.md",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «File Management Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1024,
        "Blog Application",
        "Blog Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Blog Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Blog Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Blog Application\ninterface Post { id: number; title: string; published: boolean; }\nconst posts: Post[] = [{ id: 1, title: \"First\", published: true }];\nconst published = posts.filter(post => post.published);\nconsole.log(published[0].title);",
        "First",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Blog Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1025,
        "E-Commerce Application",
        "E-Commerce Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["E-Commerce Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "E-Commerce Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// E-Commerce Application\ninterface Product { id: number; price: number; }\nconst cart: Product[] = [{ id: 1, price: 20 }, { id: 2, price: 30 }];\nconst total = cart.reduce((sum, product) => sum + product.price, 0);\nconsole.log(total);",
        "50",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «E-Commerce Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1026,
        "Real-Time Chat Application",
        "Real-Time Chat Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Real-Time Chat Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Real-Time Chat Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Real-Time Chat Application\ninterface Message { room: string; text: string; }\nconst messages: Message[] = [];\nfunction send(message: Message): void { messages.push(message); }\nsend({ room: \"general\", text: \"hello\" });\nconsole.log(messages[0].room, messages[0].text);",
        "general hello",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Real-Time Chat Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1027,
        "Dashboard Application",
        "Dashboard Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Dashboard Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Dashboard Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dashboard Application\nconst stats = { users: 120, sales: 45 };\nconst cards = Object.entries(stats).map(([name, value]) => name + \":\" + value);\nconsole.log(cards.join(\", \"));",
        "users:120, sales:45",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Dashboard Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1028,
        "React TypeScript Application",
        "React TypeScript Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["React TypeScript Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "React TypeScript Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// React TypeScript Application\n// App.tsx\ntype AppProps = { title: string };\nfunction App({ title }: AppProps) {\n  return <h1>{title}</h1>;\n}\nconsole.log(\"React app title: TypeScript Dashboard\");",
        "React app title: TypeScript Dashboard",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «React TypeScript Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1029,
        "TypeScript Component Library",
        "TypeScript Component Library: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["TypeScript Component Library: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "TypeScript Component Library: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Component Library\ntype ButtonProps = { label: string; disabled?: boolean };\nfunction Button({ label, disabled = false }: ButtonProps) {\n  return <button disabled={disabled}>{label}</button>;\n}\nconsole.log(\"Button component exported\");",
        "Button component exported",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «TypeScript Component Library» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1030,
        "npm Package Development",
        "npm Package Development: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["npm Package Development: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "npm Package Development: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// npm Package Development\n// package.json: \"name\": \"typed-utils\", \"main\": \"dist/index.js\", \"types\": \"dist/index.d.ts\"\nexport function chunk<T>(items: T[], size: number): T[][] {\n  const result: T[][] = [];\n  for (let i = 0; i < items.length; i += size) result.push(items.slice(i, i + size));\n  return result;\n}\nconsole.log(chunk([1, 2, 3, 4], 2).length);",
        "2",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «npm Package Development» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1031,
        "Full-Stack TypeScript Application",
        "Full-Stack TypeScript Application: پروژه‌های عملی TypeScript مفاهیم زبان را در برنامه‌های واقعی مانند CLI، REST API، React و کتابخانهٔ npm ترکیب می‌کنند.",
        ["Full-Stack TypeScript Application: هر پروژه از مدل داده و نوع‌های دقیق شروع می‌شود، سپس منطق کسب‌وکار، لایهٔ ورودی/خروجی و تست‌ها اضافه می‌شوند.", "Full-Stack TypeScript Application: پروژه‌های کوچک مانند ماشین‌حساب و Todo پایه‌های زبان را تمرین می‌دهند و پروژه‌های بزرگ‌تر معماری ماژولار، API و رابط کاربری را ترکیب می‌کنند.", "این درس بخشی از «47. Practical TypeScript Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Full-Stack TypeScript Application\ninterface ApiResponse<T> { data: T; }\nasync function loadUsers(): Promise<ApiResponse<string[]>> {\n  return { data: [\"Ali\", \"Sara\"] };\n}\nloadUsers().then(response => console.log(response.data.join(\",\")));",
        "Ali,Sara",
        "هر پروژه را با کوچک‌ترین نسخهٔ قابل اجرا شروع کن، نوع‌ها را در طول توسعه دقیق نگه دار و برای هر قابلیت تست بنویس. (تمرین «Full-Stack TypeScript Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
