(function () {
    const add = typescriptGroup("37. Node.js Development");

    add(805,
        "TypeScript with Node.js",
        "TypeScript with Node.js: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["TypeScript with Node.js: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "TypeScript with Node.js: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with Node.js\n// npm install --save-dev @types/node\nimport { readFileSync } from \"node:fs\";\nconst label: string = \"Node.js types installed\";\nconsole.log(label, typeof readFileSync);",
        "Node.js types installed function",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «TypeScript with Node.js» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(806,
        "Node.js Type Definitions",
        "Node.js Type Definitions: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Node.js Type Definitions: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Node.js Type Definitions: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Node.js Type Definitions\n// npm install --save-dev @types/node\nimport { readFileSync } from \"node:fs\";\nconst label: string = \"Node.js types installed\";\nconsole.log(label, typeof readFileSync);",
        "Node.js types installed function",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Node.js Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(807,
        "Installing @types/node",
        "Installing @types/node: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Installing @types/node: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Installing @types/node: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Installing @types/node\n// npm install --save-dev @types/node\nimport { readFileSync } from \"node:fs\";\nconst label: string = \"Node.js types installed\";\nconsole.log(label, typeof readFileSync);",
        "Node.js types installed function",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Installing @types/node» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(808,
        "Node.js Project Setup",
        "Node.js Project Setup: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Node.js Project Setup: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Node.js Project Setup: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Node.js Project Setup\n// npm install --save-dev @types/node\nimport { readFileSync } from \"node:fs\";\nconst label: string = \"Node.js types installed\";\nconsole.log(label, typeof readFileSync);",
        "Node.js types installed function",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Node.js Project Setup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(809,
        "TypeScript with npm",
        "TypeScript with npm: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["TypeScript with npm: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "TypeScript with npm: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with npm\n// npm install --save-dev @types/node\nimport { readFileSync } from \"node:fs\";\nconst label: string = \"Node.js types installed\";\nconsole.log(label, typeof readFileSync);",
        "Node.js types installed function",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «TypeScript with npm» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(810,
        "TypeScript with package.json",
        "TypeScript with package.json: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["TypeScript with package.json: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "TypeScript with package.json: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with package.json\n// npm install --save-dev @types/node\nimport { readFileSync } from \"node:fs\";\nconst label: string = \"Node.js types installed\";\nconsole.log(label, typeof readFileSync);",
        "Node.js types installed function",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «TypeScript with package.json» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(811,
        "Node.js Module Systems",
        "Node.js Module Systems: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Node.js Module Systems: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Node.js Module Systems: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Node.js Module Systems\n// ESM with \"type\": \"module\"\nexport const name = \"ts-node-app\";\nconsole.log(name);",
        "ts-node-app",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Node.js Module Systems» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(812,
        "ESM in Node.js",
        "ESM in Node.js: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["ESM in Node.js: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "ESM in Node.js: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ESM in Node.js\n// ESM with \"type\": \"module\"\nexport const name = \"ts-node-app\";\nconsole.log(name);",
        "ts-node-app",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «ESM in Node.js» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(813,
        "CommonJS in Node.js",
        "CommonJS in Node.js: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["CommonJS in Node.js: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "CommonJS in Node.js: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// CommonJS in Node.js\nconst path = require(\"node:path\");\nconsole.log(typeof path.join);",
        "function",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «CommonJS in Node.js» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(814,
        "Node.js Module Resolution",
        "Node.js Module Resolution: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Node.js Module Resolution: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Node.js Module Resolution: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Node.js Module Resolution\n// npm install --save-dev @types/node\nimport { readFileSync } from \"node:fs\";\nconst label: string = \"Node.js types installed\";\nconsole.log(label, typeof readFileSync);",
        "Node.js types installed function",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Node.js Module Resolution» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(815,
        "Node.js File System Types",
        "Node.js File System Types: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Node.js File System Types: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Node.js File System Types: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Node.js File System Types\nimport { basename, posix } from \"node:path\";\nconst filePath = posix.join(\"src\", \"index.ts\");\nconsole.log(filePath, basename(filePath));",
        "src/index.ts index.ts",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Node.js File System Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(816,
        "Path Module",
        "Path Module: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Path Module: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Path Module: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Path Module\nimport { basename, posix } from \"node:path\";\nconst filePath = posix.join(\"src\", \"index.ts\");\nconsole.log(filePath, basename(filePath));",
        "src/index.ts index.ts",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Path Module» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(817,
        "Process and Environment Variables",
        "Process and Environment Variables: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Process and Environment Variables: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Process and Environment Variables: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Process and Environment Variables\nconst port = Number(process.env.PORT ?? 3000);\nconsole.log(\"PORT\", port);",
        "PORT 3000",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Process and Environment Variables» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(818,
        "Buffer Types",
        "Buffer Types: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Buffer Types: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Buffer Types: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Buffer Types\nconst buffer: Buffer = Buffer.from(\"TypeScript\", \"utf8\");\nconsole.log(buffer.toString(\"hex\"), buffer.length);",
        "54797065536372697074 10",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Buffer Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(819,
        "Streams",
        "Streams: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Streams: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Streams: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Streams\nimport { Readable } from \"node:stream\";\nconst stream = Readable.from([\"a\", \"b\"]);\nlet result = \"\";\nstream.on(\"data\", chunk => { result += chunk.toString(); });\nstream.on(\"end\", () => console.log(result));",
        "ab",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Streams» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(820,
        "HTTP Server",
        "HTTP Server: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["HTTP Server: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "HTTP Server: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTTP Server\nimport { createServer } from \"node:http\";\nconst server = createServer((request, response) => {\n  response.writeHead(200, { \"Content-Type\": \"text/plain\" });\n  response.end(\"Hello from TypeScript\");\n});\nserver.listen(3000, () => {\n  console.log(\"Server running on port 3000\");\n  server.close();\n});",
        "Server running on port 3000",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «HTTP Server» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(821,
        "REST API Development",
        "REST API Development: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["REST API Development: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "REST API Development: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// REST API Development\ninterface UserResponse { id: number; name: string; }\nasync function createResponse(user: UserResponse): Promise<Response> {\n  return new Response(JSON.stringify(user), {\n    headers: { \"Content-Type\": \"application/json\" }\n  });\n}\ncreateResponse({ id: 1, name: \"Ali\" }).then(async response => {\n  const data = await response.json() as UserResponse;\n  console.log(data.name, response.status);\n});",
        "Ali 200",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «REST API Development» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(822,
        "Express.js with TypeScript",
        "Express.js with TypeScript: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Express.js with TypeScript: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Express.js with TypeScript: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Express.js with TypeScript\nimport express, { type Request, type Response, type NextFunction } from \"express\";\nconst app = express();\nfunction logger(req: Request, res: Response, next: NextFunction): void {\n  console.log(\"request\", req.method);\n  next();\n}\napp.use(logger);\nconsole.log(\"Express app configured\");",
        "Express app configured",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Express.js with TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(823,
        "Fastify with TypeScript",
        "Fastify with TypeScript: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Fastify with TypeScript: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Fastify with TypeScript: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Fastify with TypeScript\nimport Fastify from \"fastify\";\nconst app = Fastify();\napp.get(\"/health\", async () => ({ ok: true }));\nconsole.log(\"Fastify route registered\");",
        "Fastify route registered",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Fastify with TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(824,
        "Request and Response Typing",
        "Request and Response Typing: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Request and Response Typing: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Request and Response Typing: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Request and Response Typing\ninterface UserResponse { id: number; name: string; }\nasync function createResponse(user: UserResponse): Promise<Response> {\n  return new Response(JSON.stringify(user), {\n    headers: { \"Content-Type\": \"application/json\" }\n  });\n}\ncreateResponse({ id: 1, name: \"Ali\" }).then(async response => {\n  const data = await response.json() as UserResponse;\n  console.log(data.name, response.status);\n});",
        "Ali 200",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Request and Response Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(825,
        "Middleware Typing",
        "Middleware Typing: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Middleware Typing: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Middleware Typing: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Middleware Typing\nimport type { Request, Response, NextFunction } from \"express\";\nconst auth = (req: Request, res: Response, next: NextFunction): void => {\n  if (!req.headers.authorization) {\n    res.status(401).end();\n    return;\n  }\n  next();\n};\nconsole.log(typeof auth);",
        "function",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Middleware Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(826,
        "Database Integration",
        "Database Integration: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Database Integration: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Database Integration: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Database Integration\ninterface User { id: number; name: string; }\nconst users: User[] = [{ id: 1, name: \"Ali\" }];\nconsole.log(users.find(user => user.id === 1)?.name);",
        "Ali",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Database Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(827,
        "TypeScript with ORMs",
        "TypeScript with ORMs: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["TypeScript with ORMs: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "TypeScript with ORMs: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with ORMs\ninterface User { id: number; name: string; }\nconst users: User[] = [{ id: 1, name: \"Ali\" }];\nconsole.log(users.find(user => user.id === 1)?.name);",
        "Ali",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «TypeScript with ORMs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(828,
        "Environment Configuration",
        "Environment Configuration: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Environment Configuration: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Environment Configuration: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Environment Configuration\nconst env = { NODE_ENV: process.env.NODE_ENV ?? \"development\" };\nconsole.log(env.NODE_ENV);",
        "development",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Environment Configuration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(829,
        "Node.js Error Handling",
        "Node.js Error Handling: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Node.js Error Handling: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Node.js Error Handling: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Node.js Error Handling\nfunction parsePort(value: string): number {\n  const port = Number(value);\n  if (Number.isNaN(port)) throw new Error(\"Invalid port\");\n  return port;\n}\ntry {\n  parsePort(\"abc\");\n} catch (error) {\n  console.log((error as Error).message);\n}",
        "Invalid port",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Node.js Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(830,
        "Node.js Best Practices",
        "Node.js Best Practices: TypeScript در Node.js نوع‌های فایل‌سیستم، مسیر، process، Stream، HTTP و فریم‌ورک‌های سروری را به کد اضافه می‌کند.",
        ["Node.js Best Practices: بستهٔ @types/node تعریف‌های Node.js را فراهم می‌کند و پروژه‌ها با npm، package.json و ماژول‌های ESM یا CommonJS ساخته می‌شوند.", "Node.js Best Practices: Express و Fastify با نوع‌های Request و Response و Middleware کار می‌کنند و لایهٔ داده و ORM می‌تواند با interfaceهای دقیق مدل‌سازی شود.", "این درس بخشی از «37. Node.js Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Node.js Best Practices\nconst config = Object.freeze({ port: 3000 });\nconsole.log(config.port);",
        "3000",
        "متغیرهای محیطی را اعتبارسنجی کن، خطاها را در مرزهای API مدیریت کن و نوع‌های Node را از @types/node بگیر. (تمرین «Node.js Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
