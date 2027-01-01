(function () {
    const add = jsGroup("44. JavaScript Development Tools");

    add(1505,
        "JavaScript Development Workflow",
        "این درس به موضوع «JavaScript Development Workflow» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["JavaScript Development Workflow: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Development Workflow: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npm install\nnpm run dev\nnpm test\nnpm run build\n# JavaScript lesson 1505: JavaScript Development Workflow",
        "خروجی نمونه:\nDevelopment server started\nTests passed\nBuild created\nنکته: چرخه کار معمول: نصب وابستگی‌ها، توسعه، تست و ساخت.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1506,
        "Node.js Runtime",
        "این درس به موضوع «Node.js Runtime» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Node.js Runtime: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Node.js Runtime: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "node --version\nnode app.js\nnode -e \"console.log(process.platform)\"\n# JavaScript lesson 1506: Node.js Runtime",
        "خروجی نمونه:\nv26.15.0\nwin32\nنکته: خروجی مثال درس «Node.js Runtime» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1507,
        "npm Package Manager",
        "این درس به موضوع «npm Package Manager» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["npm Package Manager: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "npm Package Manager: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npm --version\nnpm init -y\nnpm install lodash\n# JavaScript lesson 1507: npm Package Manager",
        "خروجی نمونه:\n11.0.0\npackage.json created\nنکته: خروجی مثال درس «npm Package Manager» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1508,
        "npx",
        "این درس به موضوع «npx» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["npx: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "npx: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npx eslint .\nnpx vite --version\n# JavaScript lesson 1508: npx",
        "خروجی نمونه:\n8.0.0\nvite/7.0.0\nنکته: npx ابزار را بدون نصب دائمی یا از node_modules اجرا می‌کند.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1509,
        "package.json",
        "این درس به موضوع «package.json» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["package.json: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "package.json: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "const pkg = {\n  name: 'my-app',\n  version: '1.0.0',\n  scripts: { start: 'node src/index.js', test: 'node --test' },\n  dependencies: { express: '^5.1.0' }\n};\nconsole.log(pkg.name, pkg.version, pkg.scripts.test);\n// JavaScript lesson 1509: package.json",
        "خروجی نمونه:\nmy-app 1.0.0 node --test\nنکته: خروجی مثال درس «package.json» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1510,
        "package-lock.json",
        "این درس به موضوع «package-lock.json» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["package-lock.json: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "package-lock.json: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "const lockInfo = {\n  file: 'package-lock.json',\n  purpose: 'Locks exact dependency versions',\n  committed: true\n};\nconsole.log(lockInfo);\n// JavaScript lesson 1510: package-lock.json",
        "خروجی نمونه:\n{ file: 'package-lock.json', purpose: 'Locks exact dependency versions', committed: true }\nنکته: خروجی مثال درس «package-lock.json» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1511,
        "Semantic Versioning",
        "این درس به موضوع «Semantic Versioning» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Semantic Versioning: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Semantic Versioning: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "function parseVersion(version) {\n  const [major, minor, patch] = version.split('.').map(Number);\n  return { major, minor, patch };\n}\nconsole.log(parseVersion('2.4.1'));\n// JavaScript lesson 1511: Semantic Versioning",
        "خروجی نمونه:\n{ major: 2, minor: 4, patch: 1 }\nنکته: major برای تغییر ناسازگار، minor برای قابلیت جدید و patch برای رفع باگ است.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1512,
        "npm Scripts",
        "این درس به موضوع «npm Scripts» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["npm Scripts: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "npm Scripts: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "const scripts = {\n  dev: 'vite',\n  build: 'vite build',\n  test: 'vitest run'\n};\nconsole.log(scripts.dev, scripts.build);\n// JavaScript lesson 1512: npm Scripts",
        "خروجی نمونه:\nvite vite build\nنکته: خروجی مثال درس «npm Scripts» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1513,
        "Installing Packages",
        "این درس به موضوع «Installing Packages» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Installing Packages: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Installing Packages: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npm install express\nnpm install --save-dev vitest\n# JavaScript lesson 1513: Installing Packages",
        "خروجی نمونه:\nadded dependencies\nadded dev dependency vitest\nنکته: خروجی مثال درس «Installing Packages» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1514,
        "Updating Packages",
        "این درس به موضوع «Updating Packages» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Updating Packages: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Updating Packages: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npm outdated\nnpm update\nnpm install express@latest\n# JavaScript lesson 1514: Updating Packages",
        "خروجی نمونه:\nupdated packages\nنکته: پس از به‌روزرسانی، تست‌ها را دوباره اجرا کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1515,
        "Removing Packages",
        "این درس به موضوع «Removing Packages» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Removing Packages: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Removing Packages: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npm uninstall lodash\n# JavaScript lesson 1515: Removing Packages",
        "خروجی نمونه:\nremoved 1 package\nنکته: خروجی مثال درس «Removing Packages» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1516,
        "Managing Dependencies",
        "این درس به موضوع «Managing Dependencies» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Managing Dependencies: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Managing Dependencies: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "const deps = {\n  dependencies: { express: '^5.1.0' },\n  devDependencies: { vitest: '^3.0.0' }\n};\nconsole.log(Object.keys(deps.dependencies), Object.keys(deps.devDependencies));\n// JavaScript lesson 1516: Managing Dependencies",
        "خروجی نمونه:\n[ 'express' ] [ 'vitest' ]\nنکته: خروجی مثال درس «Managing Dependencies» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1517,
        "Development Dependencies",
        "این درس به موضوع «Development Dependencies» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Development Dependencies: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Development Dependencies: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npm install --save-dev typescript eslint\n# JavaScript lesson 1517: Development Dependencies",
        "خروجی نمونه:\ndevDependencies added to package.json\nنکته: خروجی مثال درس «Development Dependencies» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1518,
        "Peer Dependencies",
        "این درس به موضوع «Peer Dependencies» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Peer Dependencies: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Peer Dependencies: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "const pkg = {\n  name: 'my-plugin',\n  peerDependencies: { react: '>=18' }\n};\nconsole.log(pkg.peerDependencies.react);\n// JavaScript lesson 1518: Peer Dependencies",
        "خروجی نمونه:\n>=18\nنکته: خروجی مثال درس «Peer Dependencies» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1519,
        "npm Workspaces",
        "این درس به موضوع «npm Workspaces» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["npm Workspaces: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "npm Workspaces: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "const rootPackage = {\n  name: 'monorepo',\n  workspaces: ['packages/*']\n};\nconsole.log(rootPackage.workspaces);\n// JavaScript lesson 1519: npm Workspaces",
        "خروجی نمونه:\n[ 'packages/*' ]\nنکته: خروجی مثال درس «npm Workspaces» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1520,
        "pnpm",
        "این درس به موضوع «pnpm» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["pnpm: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "pnpm: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "pnpm install\npnpm add lodash\npnpm run dev\n# JavaScript lesson 1520: pnpm",
        "خروجی نمونه:\nPackages installed with pnpm\nنکته: خروجی مثال درس «pnpm» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1521,
        "Yarn",
        "این درس به موضوع «Yarn» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Yarn: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Yarn: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "yarn install\nyarn add lodash\nyarn dev\n# JavaScript lesson 1521: Yarn",
        "خروجی نمونه:\nPackages installed with Yarn\nنکته: خروجی مثال درس «Yarn» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1522,
        "Vite",
        "این درس به موضوع «Vite» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Vite: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Vite: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npm create vite@latest my-app -- --template vanilla\ncd my-app\nnpm install\nnpm run dev\n# JavaScript lesson 1522: Vite",
        "خروجی نمونه:\nVITE v7 ready\nLocal: http://localhost:5173/\nنکته: خروجی مثال درس «Vite» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1523,
        "Webpack",
        "این درس به موضوع «Webpack» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Webpack: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Webpack: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npx webpack --mode production\n# JavaScript lesson 1523: Webpack",
        "خروجی نمونه:\nasset bundle.js 12 KiB [emitted]\nنکته: خروجی مثال درس «Webpack» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1524,
        "Rollup",
        "این درس به موضوع «Rollup» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Rollup: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Rollup: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npx rollup src/main.js --file dist/bundle.js --format es\n# JavaScript lesson 1524: Rollup",
        "خروجی نمونه:\ncreated dist/bundle.js\nنکته: خروجی مثال درس «Rollup» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1525,
        "esbuild",
        "این درس به موضوع «esbuild» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["esbuild: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "esbuild: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npx esbuild src/main.js --bundle --minify --outfile=dist/app.js\n# JavaScript lesson 1525: esbuild",
        "خروجی نمونه:\ndist/app.js 3.2kb\nنکته: خروجی مثال درس «esbuild» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1526,
        "Parcel",
        "این درس به موضوع «Parcel» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Parcel: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Parcel: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npx parcel src/index.html\n# JavaScript lesson 1526: Parcel",
        "خروجی نمونه:\nServer running at http://localhost:1234\nنکته: خروجی مثال درس «Parcel» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1527,
        "Babel",
        "این درس به موضوع «Babel» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Babel: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Babel: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npx babel src --out-dir dist\n# JavaScript lesson 1527: Babel",
        "خروجی نمونه:\nSuccessfully compiled files\nنکته: خروجی مثال درس «Babel» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1528,
        "TypeScript Overview",
        "این درس به موضوع «TypeScript Overview» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["TypeScript Overview: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "TypeScript Overview: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "// TypeScript adds static types to JavaScript\nfunction greet(name) { return 'Hello, ' + name; }\nconsole.log(greet('Sara'));\n// JavaScript lesson 1528: TypeScript Overview",
        "خروجی نمونه:\nHello, Sara\nنکته: TypeScript در زمان ساخت به JavaScript کامپایل می‌شود.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1529,
        "Source Maps",
        "این درس به موضوع «Source Maps» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Source Maps: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Source Maps: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "const sourceMap = {\n  version: 3,\n  file: 'app.js',\n  sources: ['src/app.js']\n};\nconsole.log(sourceMap.sources[0]);\n// JavaScript lesson 1529: Source Maps",
        "خروجی نمونه:\nsrc/app.js\nنکته: خروجی مثال درس «Source Maps» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1530,
        "Environment Variables",
        "این درس به موضوع «Environment Variables» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Environment Variables: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Environment Variables: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "const config = {\n  apiUrl: typeof process !== 'undefined' ? (process.env.API_URL || 'http://localhost:3000') : 'http://localhost:3000'\n};\nconsole.log(config.apiUrl);\n// JavaScript lesson 1530: Environment Variables",
        "خروجی نمونه:\nhttp://localhost:3000\nنکته: خروجی مثال درس «Environment Variables» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "javascript");

    add(1531,
        "Build and Deployment",
        "این درس به موضوع «Build and Deployment» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Build and Deployment: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Build and Deployment: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "npm run build\n# Upload dist/ to your hosting provider\n# JavaScript lesson 1531: Build and Deployment",
        "خروجی نمونه:\nBuild complete\nDeployed to production\nنکته: خروجی مثال درس «Build and Deployment» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1532,
        "Continuous Integration",
        "این درس به موضوع «Continuous Integration» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Continuous Integration: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Continuous Integration: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "# CI pipeline steps\nnpm ci\nnpm test\nnpm run build\n# JavaScript lesson 1532: Continuous Integration",
        "خروجی نمونه:\nTests passed in CI\nBuild artifact created\nنکته: خروجی مثال درس «Continuous Integration» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

    add(1533,
        "Continuous Deployment",
        "این درس به موضوع «Continuous Deployment» در بخش ابزارهای توسعه می‌پردازد. npm، package.json، SemVer، اسکریپت‌ها، مدیریت وابستگی، bundlerها، TypeScript، متغیر محلی و CI/CD را معرفی می‌کنید.",
        ["Continuous Deployment: ابزار یا تنظیم موردنظر را در یک پروژه کوچک اجرا و خروجی آن را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Continuous Deployment: وابستگی‌ها را حداقلی نگه دارید و lockfile را در مخزن نگه دارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک اسکریپت npm برای اجرای بررسی یا build بنویسید."],
        "# Deploy after merge to main\nnpm run build\nnpx vercel deploy --prod\n# JavaScript lesson 1533: Continuous Deployment",
        "خروجی نمونه:\nProduction deployment created\nنکته: خروجی مثال درس «Continuous Deployment» را با مفهوم آن مقایسه کنید.",
        "برای پروژه‌های کوچک ابزار ساده را ترجیح دهید و همیشه قفل نسخه‌ها را مرور کنید.",
        "bash");

})();
