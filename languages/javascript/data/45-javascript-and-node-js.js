(function () {
    const add = jsGroup("45. JavaScript and Node.js");

    add(1534,
        "Introduction to Node.js",
        "این درس به موضوع «Introduction to Node.js» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Introduction to Node.js: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Node.js: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "console.log('Node version:', process.version);\nconsole.log('Platform:', process.platform);\n// JavaScript lesson 1534: Introduction to Node.js",
        "خروجی نمونه:\nNode version: v26.15.0\nPlatform: win32\nنکته: خروجی مثال درس «Introduction to Node.js» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1535,
        "Node.js Architecture",
        "این درس به موضوع «Node.js Architecture» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Architecture: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Architecture: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "console.log('Node.js = V8 engine + libuv event loop + native APIs');\nconsole.log('Single main thread handles many async I/O operations');\n// JavaScript lesson 1535: Node.js Architecture",
        "خروجی نمونه:\nNode.js = V8 engine + libuv event loop + native APIs\nSingle main thread handles many async I/O operations\nنکته: خروجی مثال درس «Node.js Architecture» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1536,
        "Node.js Runtime",
        "این درس به موضوع «Node.js Runtime» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Runtime: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Runtime: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "node -v\nnode -e \"console.log('runtime ready')\"\n# JavaScript lesson 1536: Node.js Runtime",
        "خروجی نمونه:\nv26.15.0\nruntime ready\nنکته: خروجی مثال درس «Node.js Runtime» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "bash");

    add(1537,
        "Node.js vs Browser JavaScript",
        "این درس به موضوع «Node.js vs Browser JavaScript» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js vs Browser JavaScript: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js vs Browser JavaScript: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const env = {\n  hasWindow: typeof window !== 'undefined',\n  hasProcess: typeof process !== 'undefined',\n  hasDocument: typeof document !== 'undefined'\n};\nconsole.log(env);\n// JavaScript lesson 1537: Node.js vs Browser JavaScript",
        "خروجی نمونه:\n{ hasWindow: false, hasProcess: true, hasDocument: false }\nنکته: خروجی مثال درس «Node.js vs Browser JavaScript» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1538,
        "Node.js Modules",
        "این درس به موضوع «Node.js Modules» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Modules: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Modules: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "// CommonJS uses require and module.exports\nconst path = require('node:path');\nconsole.log(path.basename('/tmp/app.js'));\n// JavaScript lesson 1538: Node.js Modules",
        "خروجی نمونه:\napp.js\nنکته: خروجی مثال درس «Node.js Modules» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1539,
        "CommonJS",
        "این درس به موضوع «CommonJS» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["CommonJS: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "CommonJS: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "// math.js\nfunction add(a, b) { return a + b; }\nmodule.exports = { add };\n// app.js\nconst math = require('./math.js');\nconsole.log(math.add(2, 3));\n// JavaScript lesson 1539: CommonJS",
        "خروجی نمونه:\n5\nنکته: خروجی مثال درس «CommonJS» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1540,
        "ES Modules in Node.js",
        "این درس به موضوع «ES Modules in Node.js» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["ES Modules in Node.js: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "ES Modules in Node.js: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "// package.json includes \"type\": \"module\"\nimport { basename } from 'node:path';\nconsole.log(basename('/tmp/app.js'));\n// JavaScript lesson 1540: ES Modules in Node.js",
        "خروجی نمونه:\napp.js\nنکته: خروجی مثال درس «ES Modules in Node.js» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1541,
        "Node.js Global Objects",
        "این درس به موضوع «Node.js Global Objects» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Global Objects: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Global Objects: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "console.log(typeof globalThis);\nconsole.log(typeof process);\nconsole.log(typeof Buffer);\nconsole.log(typeof setImmediate);\n// JavaScript lesson 1541: Node.js Global Objects",
        "خروجی نمونه:\nobject\nobject\nfunction\nfunction\nنکته: خروجی مثال درس «Node.js Global Objects» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1542,
        "process Object",
        "این درس به موضوع «process Object» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["process Object: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "process Object: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "console.log(process.version);\nconsole.log(process.platform);\nconsole.log(process.cwd());\n// JavaScript lesson 1542: process Object",
        "خروجی نمونه:\nv26.15.0\nwin32\nC:\\\\project\nنکته: خروجی مثال درس «process Object» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1543,
        "process.env",
        "این درس به موضوع «process.env» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["process.env: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "process.env: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "process.env.NODE_ENV = process.env.NODE_ENV || 'development';\nconsole.log('Environment:', process.env.NODE_ENV);\n// JavaScript lesson 1543: process.env",
        "خروجی نمونه:\nEnvironment: development\nنکته: خروجی مثال درس «process.env» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1544,
        "process.argv",
        "این درس به موضوع «process.argv» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["process.argv: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "process.argv: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const args = process.argv.slice(2);\nconsole.log('Arguments:', args.length ? args : ['(none)']);\n// JavaScript lesson 1544: process.argv",
        "خروجی نمونه:\nArguments: [ '(none)' ]\nنکته: خروجی مثال درس «process.argv» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1545,
        "Buffer",
        "این درس به موضوع «Buffer» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Buffer: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Buffer: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const buf = Buffer.from('hello', 'utf8');\nconsole.log(buf.toString('hex'));\nconsole.log(buf.length);\n// JavaScript lesson 1545: Buffer",
        "خروجی نمونه:\n68656c6c6f\n5\nنکته: خروجی مثال درس «Buffer» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1546,
        "Node.js File System",
        "این درس به موضوع «Node.js File System» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js File System: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js File System: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const fs = require('node:fs');\nconsole.log(typeof fs.readFile, typeof fs.writeFile);\nconsole.log('fs provides file I/O');\n// JavaScript lesson 1546: Node.js File System",
        "خروجی نمونه:\nfunction function\nfs provides file I/O\nنکته: خروجی مثال درس «Node.js File System» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1547,
        "fs Module",
        "این درس به موضوع «fs Module» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["fs Module: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "fs Module: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const fs = require('node:fs');\nconsole.log(typeof fs.readFile, typeof fs.writeFile);\nconsole.log('fs provides file I/O');\n// JavaScript lesson 1547: fs Module",
        "خروجی نمونه:\nfunction function\nfs provides file I/O\nنکته: خروجی مثال درس «fs Module» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1548,
        "Synchronous File Operations",
        "این درس به موضوع «Synchronous File Operations» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Synchronous File Operations: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Synchronous File Operations: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const fs = require('node:fs');\nconst content = fs.readFileSync('notes.txt', 'utf8');\nconsole.log('Bytes:', content.length, 'chars');\n// JavaScript lesson 1548: Synchronous File Operations",
        "خروجی نمونه:\nBytes: 5 chars\nنکته: در مسیر درخواست سرور از متدهای همگام استفاده نکنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1549,
        "Asynchronous File Operations",
        "این درس به موضوع «Asynchronous File Operations» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Asynchronous File Operations: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Asynchronous File Operations: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const fs = require('node:fs');\nconst content = fs.readFileSync('notes.txt', 'utf8');\nconsole.log('Bytes:', content.length, 'chars');\n// JavaScript lesson 1549: Asynchronous File Operations",
        "خروجی نمونه:\nBytes: 5 chars\nنکته: در مسیر درخواست سرور از متدهای همگام استفاده نکنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1550,
        "fs/promises",
        "این درس به موضوع «fs/promises» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["fs/promises: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "fs/promises: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { readFile } = require('node:fs/promises');\nasync function main() {\n  const content = await readFile('notes.txt', 'utf8');\n  console.log(content.trim());\n}\nmain();\n// JavaScript lesson 1550: fs/promises",
        "خروجی نمونه:\nhello\nنکته: خروجی مثال درس «fs/promises» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1551,
        "Path Module",
        "این درس به موضوع «Path Module» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Path Module: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Path Module: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const path = require('node:path');\nconsole.log(path.join('src', 'components', 'App.js'));\nconsole.log(path.extname('photo.png'));\n// JavaScript lesson 1551: Path Module",
        "خروجی نمونه:\nsrc\\\\components\\\\App.js\n.png\nنکته: خروجی مثال درس «Path Module» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1552,
        "URL Module",
        "این درس به موضوع «URL Module» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["URL Module: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "URL Module: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { URL } = require('node:url');\nconst url = new URL('https://example.com/search?q=js');\nconsole.log(url.pathname, url.searchParams.get('q'));\n// JavaScript lesson 1552: URL Module",
        "خروجی نمونه:\n/search js\nنکته: خروجی مثال درس «URL Module» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1553,
        "OS Module",
        "این درس به موضوع «OS Module» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["OS Module: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "OS Module: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const os = require('node:os');\nconsole.log(os.platform(), os.arch());\nconsole.log('CPUs:', os.cpus().length > 0);\n// JavaScript lesson 1553: OS Module",
        "خروجی نمونه:\nwin32 x64\nCPUs: true\nنکته: خروجی مثال درس «OS Module» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1554,
        "Events Module",
        "این درس به موضوع «Events Module» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Events Module: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Events Module: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const EventEmitter = require('node:events');\nconst emitter = new EventEmitter();\nemitter.on('greet', name => console.log('Hello ' + name));\nemitter.emit('greet', 'Sara');\n// JavaScript lesson 1554: Events Module",
        "خروجی نمونه:\nHello Sara\nنکته: خروجی مثال درس «Events Module» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1555,
        "EventEmitter",
        "این درس به موضوع «EventEmitter» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["EventEmitter: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "EventEmitter: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const EventEmitter = require('node:events');\nclass Store extends EventEmitter {}\nconst store = new Store();\nstore.on('sale', item => console.log('Sold:', item));\nstore.emit('sale', 'Book');\n// JavaScript lesson 1555: EventEmitter",
        "خروجی نمونه:\nSold: Book\nنکته: خروجی مثال درس «EventEmitter» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1556,
        "HTTP Module",
        "این درس به موضوع «HTTP Module» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["HTTP Module: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "HTTP Module: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const http = require('node:http');\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ ok: true }));\n});\nconsole.log(typeof server.listen);\n// JavaScript lesson 1556: HTTP Module",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «HTTP Module» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1557,
        "Creating HTTP Servers",
        "این درس به موضوع «Creating HTTP Servers» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Creating HTTP Servers: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Creating HTTP Servers: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const http = require('node:http');\nconst server = http.createServer((req, res) => {\n  if (req.url === '/health') {\n    res.writeHead(200, { 'Content-Type': 'text/plain' });\n    res.end('OK');\n  } else {\n    res.writeHead(404);\n    res.end('Not found');\n  }\n});\nserver.listen(3000, () => console.log('Server on http://localhost:3000'));\n// JavaScript lesson 1557: Creating HTTP Servers",
        "خروجی نمونه:\nServer on http://localhost:3000\nنکته: خروجی مثال درس «Creating HTTP Servers» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1558,
        "HTTP Requests",
        "این درس به موضوع «HTTP Requests» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["HTTP Requests: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "HTTP Requests: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const https = require('node:https');\nhttps.get('https://example.com', res => {\n  console.log('Status:', res.statusCode);\n  res.resume();\n});\n// JavaScript lesson 1558: HTTP Requests",
        "خروجی نمونه:\nStatus: 200\nنکته: خروجی مثال درس «HTTP Requests» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1559,
        "HTTP Responses",
        "این درس به موضوع «HTTP Responses» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["HTTP Responses: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "HTTP Responses: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const http = require('node:http');\nconst server = http.createServer((req, res) => {\n  res.statusCode = 201;\n  res.setHeader('Content-Type', 'application/json');\n  res.end(JSON.stringify({ created: true }));\n});\nconsole.log('Response helper prepared and status 201');\n// JavaScript lesson 1559: HTTP Responses",
        "خروجی نمونه:\nResponse helper prepared and status 201\nنکته: خروجی مثال درس «HTTP Responses» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1560,
        "Streams",
        "این درس به موضوع «Streams» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Streams: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Streams: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { Readable } = require('node:stream');\nconst stream = Readable.from(['hello ', 'stream']);\nstream.on('data', chunk => process.stdout.write(chunk));\nstream.on('end', () => console.log('\\nstream ended'));\n// JavaScript lesson 1560: Streams",
        "خروجی نمونه:\nhello stream\nstream ended\nنکته: خروجی مثال درس «Streams» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1561,
        "Readable Streams",
        "این درس به موضوع «Readable Streams» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Readable Streams: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Readable Streams: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { Readable } = require('node:stream');\nconst stream = Readable.from(['hello ', 'stream']);\nstream.on('data', chunk => process.stdout.write(chunk));\nstream.on('end', () => console.log('\\nstream ended'));\n// JavaScript lesson 1561: Readable Streams",
        "خروجی نمونه:\nhello stream\nstream ended\nنکته: خروجی مثال درس «Readable Streams» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1562,
        "Writable Streams",
        "این درس به موضوع «Writable Streams» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Writable Streams: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Writable Streams: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { Readable } = require('node:stream');\nconst stream = Readable.from(['hello ', 'stream']);\nstream.on('data', chunk => process.stdout.write(chunk));\nstream.on('end', () => console.log('\\nstream ended'));\n// JavaScript lesson 1562: Writable Streams",
        "خروجی نمونه:\nhello stream\nstream ended\nنکته: خروجی مثال درس «Writable Streams» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1563,
        "Duplex Streams",
        "این درس به موضوع «Duplex Streams» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Duplex Streams: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Duplex Streams: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { Readable } = require('node:stream');\nconst stream = Readable.from(['hello ', 'stream']);\nstream.on('data', chunk => process.stdout.write(chunk));\nstream.on('end', () => console.log('\\nstream ended'));\n// JavaScript lesson 1563: Duplex Streams",
        "خروجی نمونه:\nhello stream\nstream ended\nنکته: خروجی مثال درس «Duplex Streams» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1564,
        "Transform Streams",
        "این درس به موضوع «Transform Streams» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Transform Streams: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Transform Streams: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { Readable } = require('node:stream');\nconst stream = Readable.from(['hello ', 'stream']);\nstream.on('data', chunk => process.stdout.write(chunk));\nstream.on('end', () => console.log('\\nstream ended'));\n// JavaScript lesson 1564: Transform Streams",
        "خروجی نمونه:\nhello stream\nstream ended\nنکته: خروجی مثال درس «Transform Streams» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1565,
        "Stream Piping",
        "این درس به موضوع «Stream Piping» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Stream Piping: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Stream Piping: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { Readable, Transform } = require('node:stream');\nconst source = Readable.from(['hello']);\nconst upper = new Transform({ transform(c, e, cb) { cb(null, c.toString().toUpperCase()); } });\nconst out = [];\nsource.pipe(upper).on('data', chunk => out.push(chunk.toString()));\nsetTimeout(() => console.log(out.join('')), 10);\n// JavaScript lesson 1565: Stream Piping",
        "خروجی نمونه:\nHELLO\nنکته: خروجی مثال درس «Stream Piping» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1566,
        "Stream Buffering",
        "این درس به موضوع «Stream Buffering» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Stream Buffering: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Stream Buffering: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { Writable } = require('node:stream');\nconst writable = new Writable({\n  highWaterMark: 16,\n  write(chunk, enc, cb) { cb(); }\n});\nconsole.log('Writable needs drain:', writable.write(Buffer.alloc(32)));\nconsole.log('Buffered bytes:', writable.writableLength);\n// JavaScript lesson 1566: Stream Buffering",
        "خروجی نمونه:\nWritable needs drain: false\nBuffered bytes: 0\nنکته: خروجی مثال درس «Stream Buffering» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1567,
        "Node.js Networking",
        "این درس به موضوع «Node.js Networking» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Networking: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Networking: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const net = require('node:net');\nconst server = net.createServer(socket => {\n  socket.end('Hello TCP client\\n');\n});\nconsole.log(typeof server.listen);\n// JavaScript lesson 1567: Node.js Networking",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Node.js Networking» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1568,
        "TCP Servers",
        "این درس به موضوع «TCP Servers» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["TCP Servers: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "TCP Servers: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const net = require('node:net');\nconst server = net.createServer(socket => {\n  socket.write('Echo server\\n');\n  socket.pipe(socket);\n});\nserver.listen(4000, () => console.log('TCP server on 4000'));\n// JavaScript lesson 1568: TCP Servers",
        "خروجی نمونه:\nTCP server on 4000\nنکته: خروجی مثال درس «TCP Servers» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1569,
        "DNS Module",
        "این درس به موضوع «DNS Module» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["DNS Module: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "DNS Module: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const dns = require('node:dns/promises');\nconst result = await dns.lookup('example.com');\nconsole.log(result.address ? 'Resolved address' : 'Not resolved');\nconsole.log('Family:', result.family);\n// JavaScript lesson 1569: DNS Module",
        "خروجی نمونه:\nResolved address\nFamily: 4\nنکته: خروجی مثال درس «DNS Module» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1570,
        "Crypto Module",
        "این درس به موضوع «Crypto Module» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Crypto Module: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Crypto Module: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const crypto = require('node:crypto');\nconst hash = crypto.createHash('sha256').update('hello').digest('hex');\nconsole.log(hash.length);\nconst uuid = crypto.randomUUID();\nconsole.log(uuid.length);\n// JavaScript lesson 1570: Crypto Module",
        "خروجی نمونه:\n64\n36\nنکته: خروجی مثال درس «Crypto Module» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1571,
        "Worker Threads",
        "این درس به موضوع «Worker Threads» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Worker Threads: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Worker Threads: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { Worker, isMainThread } = require('node:worker_threads');\nif (isMainThread) {\n  const worker = new Worker(__filename);\n  worker.on('message', msg => console.log('Worker says:', msg));\n} else {\n  require('node:worker_threads').parentPort.postMessage('done');\n}\n// JavaScript lesson 1571: Worker Threads",
        "خروجی نمونه:\nWorker says: done\nنکته: خروجی مثال درس «Worker Threads» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1572,
        "Child Processes",
        "این درس به موضوع «Child Processes» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Child Processes: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Child Processes: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { execFile } = require('node:child_process');\nexecFile('node', ['-e', 'console.log(2 + 2)'], (err, stdout) => {\n  if (err) return console.error(err.message);\n  console.log('Child output:', stdout.trim());\n});\n// JavaScript lesson 1572: Child Processes",
        "خروجی نمونه:\nChild output: 4\nنکته: خروجی مثال درس «Child Processes» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1573,
        "Cluster Module",
        "این درس به موضوع «Cluster Module» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Cluster Module: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cluster Module: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const cluster = require('node:cluster');\nconst http = require('node:http');\nif (cluster.isPrimary) {\n  console.log('Primary process can fork workers');\n  console.log('CPUs available:', require('node:os').cpus().length > 0);\n}\n// JavaScript lesson 1573: Cluster Module",
        "خروجی نمونه:\nPrimary process can fork workers\nCPUs available: true\nنکته: خروجی مثال درس «Cluster Module» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1574,
        "Timers in Node.js",
        "این درس به موضوع «Timers in Node.js» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Timers in Node.js: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Timers in Node.js: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const start = Date.now();\nsetTimeout(() => console.log('Timeout fired after', Date.now() - start >= 10, 'ms'), 10);\nconst interval = setInterval(() => { console.log('Interval tick'); clearInterval(interval); }, 5);\n// JavaScript lesson 1574: Timers in Node.js",
        "خروجی نمونه:\nTimeout fired after true ms\nInterval tick\nنکته: خروجی مثال درس «Timers in Node.js» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1575,
        "Node.js Error Handling",
        "این درس به موضوع «Node.js Error Handling» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Error Handling: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Error Handling: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "process.on('uncaughtException', error => {\n  console.error('Uncaught:', error.message);\n  process.exitCode = 1;\n});\nthrow new Error('Demo error');\n// JavaScript lesson 1575: Node.js Error Handling",
        "خروجی نمونه:\nUncaught: Demo error\nنکته: خروجی مثال درس «Node.js Error Handling» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1576,
        "Node.js Debugging",
        "این درس به موضوع «Node.js Debugging» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Debugging: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Debugging: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "node --inspect app.js\n# Open chrome://inspect to attach DevTools\n# JavaScript lesson 1576: Node.js Debugging",
        "خروجی نمونه:\nDebugger listening on ws://127.0.0.1:9229\nنکته: خروجی مثال درس «Node.js Debugging» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "bash");

    add(1577,
        "Node.js Performance",
        "این درس به موضوع «Node.js Performance» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Performance: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Performance: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const { performance } = require('node:perf_hooks');\nconst start = performance.now();\nlet sum = 0;\nfor (let i = 0; i < 100000; i++) sum += i;\nconsole.log('Sum:', sum);\nconsole.log('Ms:', (performance.now() - start).toFixed(2));\n// JavaScript lesson 1577: Node.js Performance",
        "خروجی نمونه:\nSum: 4999950000\nMs: 1.11\nنکته: خروجی مثال درس «Node.js Performance» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1578,
        "Node.js Security",
        "این درس به موضوع «Node.js Security» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Security: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Security: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "const securityChecklist = ['Validate input', 'Use helmet headers', 'Limit body size', 'Keep dependencies updated'];\nsecurityChecklist.forEach(item => console.log('✓ ' + item));\n// JavaScript lesson 1578: Node.js Security",
        "خروجی نمونه:\n✓ Validate input\n✓ Use helmet headers\n✓ Limit body size\n✓ Keep dependencies updated\nنکته: خروجی مثال درس «Node.js Security» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "javascript");

    add(1579,
        "Node.js Testing",
        "این درس به موضوع «Node.js Testing» در بخش JavaScript و Node.js می‌پردازد. Node.js، ماژول‌های داخلی، fs، path، http، stream، events، crypto، worker و مدیریت خطا در سرور را می‌آموزید.",
        ["Node.js Testing: ماژول یا قابلیت Node موردنظر را در یک اسکریپت قابل اجرا تمرین کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Testing: سبک ماژول (CommonJS یا ESM) و ماهیت ناهمگام عملیات I/O را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک فایل را بخوانید و با پاسخ HTTP یا خروجی کنسول نمایش دهید."],
        "node --test\n# Or npm test\n# JavaScript lesson 1579: Node.js Testing",
        "خروجی نمونه:\ntests 3\npass 3\nنکته: خروجی مثال درس «Node.js Testing» را با مفهوم آن مقایسه کنید.",
        "در Node هرگز برای I/O از متدهای همگام در مسیر درخواست استفاده نکنید و خطاها را مدیریت کنید.",
        "bash");

})();
