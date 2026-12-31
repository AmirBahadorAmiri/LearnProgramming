(function () {
    const add = typescriptGroup("38. TypeScript with React and JSX");

    add(831,
        "Introduction to JSX",
        "Introduction to JSX: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Introduction to JSX: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Introduction to JSX: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to JSX\n// App.tsx\n// tsconfig: \"jsx\": \"react-jsx\"\ntype TitleProps = { text: string };\nfunction Title({ text }: TitleProps) {\n  return <h1>{text}</h1>;\n}\nconsole.log(\"TSX component defined\");",
        "TSX component defined",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Introduction to JSX» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(832,
        "TSX Files",
        "TSX Files: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["TSX Files: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "TSX Files: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TSX Files\n// App.tsx\n// tsconfig: \"jsx\": \"react-jsx\"\ntype TitleProps = { text: string };\nfunction Title({ text }: TitleProps) {\n  return <h1>{text}</h1>;\n}\nconsole.log(\"TSX component defined\");",
        "TSX component defined",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «TSX Files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(833,
        "JSX Syntax",
        "JSX Syntax: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["JSX Syntax: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "JSX Syntax: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JSX Syntax\n// App.tsx\n// tsconfig: \"jsx\": \"react-jsx\"\ntype TitleProps = { text: string };\nfunction Title({ text }: TitleProps) {\n  return <h1>{text}</h1>;\n}\nconsole.log(\"TSX component defined\");",
        "TSX component defined",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «JSX Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(834,
        "JSX Type Checking",
        "JSX Type Checking: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["JSX Type Checking: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "JSX Type Checking: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JSX Type Checking\n// App.tsx\n// tsconfig: \"jsx\": \"react-jsx\"\ntype TitleProps = { text: string };\nfunction Title({ text }: TitleProps) {\n  return <h1>{text}</h1>;\n}\nconsole.log(\"TSX component defined\");",
        "TSX component defined",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «JSX Type Checking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(835,
        "JSX Configuration",
        "JSX Configuration: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["JSX Configuration: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "JSX Configuration: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JSX Configuration\n// App.tsx\n// tsconfig: \"jsx\": \"react-jsx\"\ntype TitleProps = { text: string };\nfunction Title({ text }: TitleProps) {\n  return <h1>{text}</h1>;\n}\nconsole.log(\"TSX component defined\");",
        "TSX component defined",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «JSX Configuration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(836,
        "React with TypeScript",
        "React with TypeScript: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["React with TypeScript: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "React with TypeScript: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// React with TypeScript\ntype GreetingProps = { name: string; title?: string };\nfunction Greeting({ name, title }: GreetingProps) {\n  return <p>{title ?? \"Hello\"}, {name}!</p>;\n}\nconsole.log(\"Greeting props typed\");",
        "Greeting props typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «React with TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(837,
        "React Component Types",
        "React Component Types: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["React Component Types: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "React Component Types: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// React Component Types\ntype GreetingProps = { name: string; title?: string };\nfunction Greeting({ name, title }: GreetingProps) {\n  return <p>{title ?? \"Hello\"}, {name}!</p>;\n}\nconsole.log(\"Greeting props typed\");",
        "Greeting props typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «React Component Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(838,
        "Function Components",
        "Function Components: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Function Components: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Function Components: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Components\ntype GreetingProps = { name: string; title?: string };\nfunction Greeting({ name, title }: GreetingProps) {\n  return <p>{title ?? \"Hello\"}, {name}!</p>;\n}\nconsole.log(\"Greeting props typed\");",
        "Greeting props typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Function Components» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(839,
        "Props Typing",
        "Props Typing: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Props Typing: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Props Typing: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Props Typing\ntype GreetingProps = { name: string; title?: string };\nfunction Greeting({ name, title }: GreetingProps) {\n  return <p>{title ?? \"Hello\"}, {name}!</p>;\n}\nconsole.log(\"Greeting props typed\");",
        "Greeting props typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Props Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(840,
        "Optional Props",
        "Optional Props: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Optional Props: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Optional Props: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Props\ntype GreetingProps = { name: string; title?: string };\nfunction Greeting({ name, title }: GreetingProps) {\n  return <p>{title ?? \"Hello\"}, {name}!</p>;\n}\nconsole.log(\"Greeting props typed\");",
        "Greeting props typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Optional Props» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(841,
        "Children Types",
        "Children Types: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Children Types: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Children Types: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Children Types\ntype CardProps = { title: string; children: React.ReactNode };\nfunction Card({ title, children }: CardProps) {\n  return <section><h2>{title}</h2>{children}</section>;\n}\nconsole.log(\"Card ready\");",
        "Card ready",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Children Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(842,
        "State Typing",
        "State Typing: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["State Typing: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "State Typing: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// State Typing\nimport { useState } from \"react\";\nfunction Counter() {\n  const [count, setCount] = useState<number>(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\nconsole.log(\"useState typed\");",
        "useState typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «State Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(843,
        "useState with TypeScript",
        "useState with TypeScript: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["useState with TypeScript: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "useState with TypeScript: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// useState with TypeScript\nimport { useState } from \"react\";\nfunction Counter() {\n  const [count, setCount] = useState<number>(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\nconsole.log(\"useState typed\");",
        "useState typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «useState with TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(844,
        "useEffect with TypeScript",
        "useEffect with TypeScript: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["useEffect with TypeScript: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "useEffect with TypeScript: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// useEffect with TypeScript\nimport { useEffect, useState } from \"react\";\nfunction Loader() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => { setReady(true); }, []);\n  return <p>{ready ? \"ready\" : \"loading\"}</p>;\n}\nconsole.log(\"effect registered\");",
        "effect registered",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «useEffect with TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(845,
        "useRef with TypeScript",
        "useRef with TypeScript: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["useRef with TypeScript: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "useRef with TypeScript: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// useRef with TypeScript\nimport { useRef } from \"react\";\nfunction InputFocus() {\n  const inputRef = useRef<HTMLInputElement>(null);\n  return <input ref={inputRef} />;\n}\nconsole.log(\"ref typed as HTMLInputElement\");",
        "ref typed as HTMLInputElement",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «useRef with TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(846,
        "Event Handler Types",
        "Event Handler Types: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Event Handler Types: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Event Handler Types: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Event Handler Types\nimport type { ChangeEvent } from \"react\";\nfunction Search() {\n  const handleChange = (event: ChangeEvent<HTMLInputElement>) => console.log(event.target.value);\n  return <input onChange={handleChange} />;\n}\nconsole.log(\"event handler typed\");",
        "event handler typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Event Handler Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(847,
        "Form Handling",
        "Form Handling: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Form Handling: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Form Handling: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Form Handling\nimport { useState, type FormEvent } from \"react\";\nfunction NameForm() {\n  const [name, setName] = useState(\"\");\n  const submit = (event: FormEvent<HTMLFormElement>) => {\n    event.preventDefault();\n    console.log(name);\n  };\n  return <form onSubmit={submit}><input value={name} onChange={e => setName(e.target.value)} /></form>;\n}\nconsole.log(\"form handled\");",
        "form handled",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Form Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(848,
        "Context API Typing",
        "Context API Typing: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Context API Typing: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Context API Typing: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Context API Typing\nimport { createContext, useContext } from \"react\";\ntype Theme = \"light\" | \"dark\";\nconst ThemeContext = createContext<Theme>(\"light\");\nfunction useTheme(): Theme { return useContext(ThemeContext); }\nconsole.log(\"context typed\");",
        "context typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Context API Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(849,
        "Custom Hooks",
        "Custom Hooks: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Custom Hooks: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Custom Hooks: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Hooks\nimport { useState } from \"react\";\nfunction useToggle(initial: boolean): [boolean, () => void] {\n  const [value, setValue] = useState(initial);\n  return [value, () => setValue(current => !current)];\n}\nconsole.log(\"custom hook defined\");",
        "custom hook defined",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Custom Hooks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(850,
        "Generic Components",
        "Generic Components: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Generic Components: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Generic Components: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Components\ntype ListProps<T> = { items: T[]; render: (item: T) => React.ReactNode };\nfunction List<T>({ items, render }: ListProps<T>) {\n  return <ul>{items.map((item, index) => <li key={index}>{render(item)}</li>)}</ul>;\n}\nconsole.log(\"generic component defined\");",
        "generic component defined",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Generic Components» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(851,
        "Component Composition",
        "Component Composition: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["Component Composition: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "Component Composition: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Component Composition\ntype LayoutProps = { header: React.ReactNode; children: React.ReactNode };\nfunction Layout({ header, children }: LayoutProps) {\n  return <main><header>{header}</header>{children}</main>;\n}\nconsole.log(\"composition ready\");",
        "composition ready",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «Component Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(852,
        "React and DOM Types",
        "React and DOM Types: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["React and DOM Types: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "React and DOM Types: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// React and DOM Types\nimport type { MouseEvent } from \"react\";\nfunction Button() {\n  const handleClick = (event: MouseEvent<HTMLButtonElement>) => console.log(event.currentTarget.disabled);\n  return <button onClick={handleClick}>Click</button>;\n}\nconsole.log(\"DOM event typed\");",
        "DOM event typed",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «React and DOM Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(853,
        "React Project Configuration",
        "React Project Configuration: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["React Project Configuration: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "React Project Configuration: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// React Project Configuration\n// tsconfig.json: \"jsx\": \"react-jsx\", \"strict\": true\nconsole.log(\"React TypeScript config ready\");",
        "React TypeScript config ready",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «React Project Configuration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(854,
        "React Best Practices",
        "React Best Practices: TypeScript با JSX و React نوع‌های props، state، رویدادها، context و refها را در کامپوننت‌ها ایمن می‌کند.",
        ["React Best Practices: فایل‌های TSX نحو JSX را با نوع‌ها ترکیب می‌کنند و tsconfig با گزینهٔ jsx تنظیم می‌شود؛ props و children با typeهای دقیق توصیف می‌شوند.", "React Best Practices: useState، useEffect، useRef و event handlerها generic type دارند و custom hook، context و generic component الگوهای مقیاس‌پذیر می‌سازند.", "این درس بخشی از «38. TypeScript with React and JSX» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// React Best Practices\n// tsconfig.json: \"jsx\": \"react-jsx\", \"strict\": true\nconsole.log(\"React TypeScript config ready\");",
        "React TypeScript config ready",
        "Props را همیشه به‌صورت type یا interface جدا تعریف کن و برای رویدادها نوع دقیق Event را مشخص کن. (تمرین «React Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
