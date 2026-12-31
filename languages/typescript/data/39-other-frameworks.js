(function () {
    const add = typescriptGroup("39. TypeScript with Other Frameworks");

    add(855,
        "TypeScript with Angular",
        "TypeScript with Angular: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["TypeScript with Angular: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "TypeScript with Angular: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with Angular\nimport { Component } from \"@angular/core\";\n@Component({ selector: \"app-hello\", template: \"<h1>{{ title }}</h1>\" })\nexport class HelloComponent { title = \"Hello Angular\"; }\nconsole.log(\"Angular component defined\");",
        "Angular component defined",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «TypeScript with Angular» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(856,
        "Angular Project Setup",
        "Angular Project Setup: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Angular Project Setup: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Angular Project Setup: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Angular Project Setup\nimport { Component } from \"@angular/core\";\n@Component({ selector: \"app-hello\", template: \"<h1>{{ title }}</h1>\" })\nexport class HelloComponent { title = \"Hello Angular\"; }\nconsole.log(\"Angular component defined\");",
        "Angular component defined",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Angular Project Setup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(857,
        "Angular Components",
        "Angular Components: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Angular Components: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Angular Components: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Angular Components\nimport { Component } from \"@angular/core\";\n@Component({ selector: \"app-hello\", template: \"<h1>{{ title }}</h1>\" })\nexport class HelloComponent { title = \"Hello Angular\"; }\nconsole.log(\"Angular component defined\");",
        "Angular component defined",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Angular Components» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(858,
        "Angular Services",
        "Angular Services: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Angular Services: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Angular Services: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Angular Services\nimport { Injectable } from \"@angular/core\";\n@Injectable({ providedIn: \"root\" })\nexport class UserService {\n  getName(): string { return \"Ali\"; }\n}\nconsole.log(\"Angular service registered\");",
        "Angular service registered",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Angular Services» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(859,
        "Angular Dependency Injection",
        "Angular Dependency Injection: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Angular Dependency Injection: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Angular Dependency Injection: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Angular Dependency Injection\nimport { Injectable } from \"@angular/core\";\n@Injectable({ providedIn: \"root\" })\nexport class UserService {\n  getName(): string { return \"Ali\"; }\n}\nconsole.log(\"Angular service registered\");",
        "Angular service registered",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Angular Dependency Injection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(860,
        "Angular Templates and Types",
        "Angular Templates and Types: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Angular Templates and Types: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Angular Templates and Types: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Angular Templates and Types\nimport { Component } from \"@angular/core\";\n@Component({ template: \"<p>{{ user.name }}</p>\" })\nclass UserComponent { user: { name: string } = { name: \"Ali\" }; }\nconsole.log(\"typed template ready\");",
        "typed template ready",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Angular Templates and Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(861,
        "TypeScript with Vue",
        "TypeScript with Vue: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["TypeScript with Vue: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "TypeScript with Vue: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with Vue\nimport { defineComponent } from \"vue\";\nexport default defineComponent({\n  setup() { return { message: \"Hello Vue\" }; },\n  template: \"<p>{{ message }}</p>\"\n});\nconsole.log(\"Vue component defined\");",
        "Vue component defined",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «TypeScript with Vue» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(862,
        "Vue Project Setup",
        "Vue Project Setup: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Vue Project Setup: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Vue Project Setup: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Vue Project Setup\nimport { defineComponent } from \"vue\";\nexport default defineComponent({\n  setup() { return { message: \"Hello Vue\" }; },\n  template: \"<p>{{ message }}</p>\"\n});\nconsole.log(\"Vue component defined\");",
        "Vue component defined",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Vue Project Setup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(863,
        "Vue Components",
        "Vue Components: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Vue Components: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Vue Components: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Vue Components\nimport { defineComponent } from \"vue\";\nexport default defineComponent({\n  setup() { return { message: \"Hello Vue\" }; },\n  template: \"<p>{{ message }}</p>\"\n});\nconsole.log(\"Vue component defined\");",
        "Vue component defined",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Vue Components» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(864,
        "Vue Composition API",
        "Vue Composition API: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Vue Composition API: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Vue Composition API: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Vue Composition API\nimport { ref, defineComponent } from \"vue\";\nexport default defineComponent({\n  props: { title: { type: String, required: true } },\n  emits: [\"select\"],\n  setup(props, { emit }) {\n    const count = ref(0);\n    const select = () => emit(\"select\", props.title);\n    return { count, select };\n  }\n});\nconsole.log(\"Composition API typed\");",
        "Composition API typed",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Vue Composition API» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(865,
        "Vue Props and Emits",
        "Vue Props and Emits: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Vue Props and Emits: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Vue Props and Emits: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Vue Props and Emits\nimport { ref, defineComponent } from \"vue\";\nexport default defineComponent({\n  props: { title: { type: String, required: true } },\n  emits: [\"select\"],\n  setup(props, { emit }) {\n    const count = ref(0);\n    const select = () => emit(\"select\", props.title);\n    return { count, select };\n  }\n});\nconsole.log(\"Composition API typed\");",
        "Composition API typed",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Vue Props and Emits» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(866,
        "TypeScript with Svelte",
        "TypeScript with Svelte: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["TypeScript with Svelte: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "TypeScript with Svelte: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with Svelte\n<script lang=\"ts\">\n  export let name: string = \"world\";\n</script>\n<h1>Hello {name}</h1>",
        "<h1>Hello world</h1>",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «TypeScript with Svelte» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(867,
        "TypeScript with Next.js",
        "TypeScript with Next.js: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["TypeScript with Next.js: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "TypeScript with Next.js: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with Next.js\n// app/page.tsx\nexport default function HomePage() {\n  return <main>Hello Next.js</main>;\n}\nconsole.log(\"Next.js page typed\");",
        "Next.js page typed",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «TypeScript with Next.js» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(868,
        "TypeScript with Nuxt",
        "TypeScript with Nuxt: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["TypeScript with Nuxt: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "TypeScript with Nuxt: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with Nuxt\n// pages/index.vue\nconst title: string = \"Hello Nuxt\";\nconsole.log(title);",
        "Hello Nuxt",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «TypeScript with Nuxt» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(869,
        "TypeScript with NestJS",
        "TypeScript with NestJS: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["TypeScript with NestJS: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "TypeScript with NestJS: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with NestJS\nimport { Controller, Get } from \"@nestjs/common\";\n@Controller(\"users\")\nexport class UsersController {\n  @Get()\n  findAll(): string[] { return [\"Ali\", \"Sara\"]; }\n}\nconsole.log(\"NestJS controller defined\");",
        "NestJS controller defined",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «TypeScript with NestJS» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(870,
        "Framework Integration Best Practices",
        "Framework Integration Best Practices: TypeScript در Angular، Vue، Svelte، Next.js، Nuxt و NestJS با نوع‌های اختصاصی همان فریم‌ورک به کار می‌رود.",
        ["Framework Integration Best Practices: Angular از decorator و dependency injection نوع‌دار استفاده می‌کند، Vue با defineComponent و Composition API نوع‌ها را حفظ می‌کند و Svelte اسکریپت lang=\"ts\" دارد.", "Framework Integration Best Practices: Next.js و Nuxt صفحه‌ها و داده‌های نوع‌دار می‌سازند و NestJS با decoratorهای Controller و Service معماری سروری نوع‌دار ارائه می‌دهد.", "این درس بخشی از «39. TypeScript with Other Frameworks» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Framework Integration Best Practices\nconsole.log(\"Keep framework types in dedicated files\");",
        "Keep framework types in dedicated files",
        "نوع‌های فریم‌ورک را در فایل‌های جدا نگه دار و برای داده‌های API از interfaceهای مشترک استفاده کن. (تمرین «Framework Integration Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
