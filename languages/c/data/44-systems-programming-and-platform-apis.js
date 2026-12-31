(function () {
    const add = cGroup("44. Systems Programming and Platform APIs");

    add(887,
        "C for Systems Programming",
        "در این درس «C for Systems Programming» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["C for Systems Programming: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "C for Systems Programming: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Systems programming uses C to interact with the operating system\\n\");\n    return 0;\n}",
        "Systems programming uses C to interact with the operating system",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(888,
        "Operating System Interfaces",
        "در این درس «Operating System Interfaces» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Operating System Interfaces: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Operating System Interfaces: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Operating system interfaces expose processes, files, and memory\\n\");\n    return 0;\n}",
        "Operating system interfaces expose processes, files, and memory",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(889,
        "POSIX Overview",
        "در این درس «POSIX Overview» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["POSIX Overview: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "POSIX Overview: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"POSIX standardizes Unix-like system APIs\\n\");\n    return 0;\n}",
        "POSIX standardizes Unix-like system APIs",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(890,
        "File Descriptors",
        "در این درس «File Descriptors» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["File Descriptors: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "File Descriptors: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"File descriptors are small integers indexing open files\\n\");\n    return 0;\n}",
        "File descriptors are small integers indexing open files",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(891,
        "Low-Level File I/O",
        "در این درس «Low-Level File I/O» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Low-Level File I/O: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Low-Level File I/O: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Low-level file I/O uses open, read, write, and close\\n\");\n    return 0;\n}",
        "Low-level file I/O uses open, read, write, and close",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(892,
        "open(), read(), write() and close()",
        "در این درس «open(), read(), write() and close()» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["open(), read(), write() and close(): فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "open(), read(), write() and close(): توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "printf '#include <fcntl.h>\\n#include <unistd.h>\\nint main(void){int fd=open(\"out.txt\",O_WRONLY|O_CREAT|O_TRUNC,0644);if(fd<0)return 1;write(fd,\"hi\\\\n\",3);close(fd);return 0;}\\n' > lowio.c\\ngcc lowio.c -o lowio && ./lowio && cat out.txt",
        "hi",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "bash");

    add(893,
        "Process Creation",
        "در این درس «Process Creation» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Process Creation: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Process Creation: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Process creation makes a new execution context\\n\");\n    return 0;\n}",
        "Process creation makes a new execution context",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(894,
        "fork() and exec()",
        "در این درس «fork() and exec()» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["fork() and exec(): فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "fork() and exec(): توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"fork duplicates a process and exec replaces its image\\n\");\n    return 0;\n}",
        "fork duplicates a process and exec replaces its image",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(895,
        "Process Management",
        "در این درس «Process Management» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Process Management: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Process Management: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "ps -o pid,ppid,comm -p $$",
        "  PID  PPID COMM\n 1234  1200 bash",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "bash");

    add(896,
        "wait() and waitpid()",
        "در این درس «wait() and waitpid()» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["wait() and waitpid(): فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "wait() and waitpid(): توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "printf '#include <sys/wait.h>\\n#include <unistd.h>\\n#include <stdio.h>\\nint main(void){pid_t p=fork();if(p==0){puts(\"child\");return 0;}int st;waitpid(p,&st,0);printf(\"status=%d\\\\n\",WEXITSTATUS(st));return 0;}\\n' > waitdemo.c\\ngcc waitdemo.c -o waitdemo && ./waitdemo",
        "child\nstatus=0",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "bash");

    add(897,
        "Environment Variables",
        "در این درس «Environment Variables» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Environment Variables: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Environment Variables: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    const char *home = getenv(\"HOME\");\n    printf(\"environment variable HOME is %s\\n\", home ? \"set\" : \"unset\");\n    return 0;\n}",
        "environment variable HOME is set",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(898,
        "Command-Line Arguments",
        "در این درس «Command-Line Arguments» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Command-Line Arguments: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Command-Line Arguments: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int argc = 2;\n    const char *argv[] = {\"app\", \"input.txt\", NULL};\n    printf(\"argument count=%d first arg=%s\\n\", argc, argv[1]);\n    return 0;\n}",
        "argument count=2 first arg=input.txt",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(899,
        "POSIX Signals",
        "در این درس «POSIX Signals» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["POSIX Signals: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "POSIX Signals: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "printf '#include <signal.h>\\n#include <stdio.h>\\nvolatile sig_atomic_t got=0;void h(int s){(void)s;got=1;}\\nint main(void){signal(SIGINT,h);raise(SIGINT);printf(\"got=%d\\\\n\",got);return 0;}\\n' > sigdemo.c\\ngcc sigdemo.c -o sigdemo && ./sigdemo",
        "got=1",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "bash");

    add(900,
        "POSIX Threads",
        "در این درس «POSIX Threads» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["POSIX Threads: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "POSIX Threads: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "gcc -pthread threads.c -o threads && ./threads",
        "# POSIX threads program runs",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "bash");

    add(901,
        "Inter-Process Communication",
        "در این درس «Inter-Process Communication» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Inter-Process Communication: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Inter-Process Communication: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Inter-process communication transfers data between processes\\n\");\n    return 0;\n}",
        "Inter-process communication transfers data between processes",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(902,
        "Pipes and Named Pipes",
        "در این درس «Pipes and Named Pipes» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Pipes and Named Pipes: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Pipes and Named Pipes: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "printf '#include <stdio.h>\\n#include <unistd.h>\\nint main(void){int fd[2];pipe(fd);write(fd[1],\"pipe\",4);char b[5]={0};read(fd[0],b,4);puts(b);return 0;}\\n' > pipedemo.c\\ngcc pipedemo.c -o pipedemo && ./pipedemo",
        "pipe",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "bash");

    add(903,
        "Shared Memory Concepts",
        "در این درس «Shared Memory Concepts» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Shared Memory Concepts: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Shared Memory Concepts: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Shared memory lets processes map common pages\\n\");\n    return 0;\n}",
        "Shared memory lets processes map common pages",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(904,
        "Memory-Mapped Files",
        "در این درس «Memory-Mapped Files» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Memory-Mapped Files: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Memory-Mapped Files: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "printf '#include <sys/mman.h>\\n#include <fcntl.h>\\n#include <unistd.h>\\n#include <stdio.h>\\nint main(void){int fd=open(\"map.txt\",O_RDWR|O_CREAT,0644);ftruncate(fd,4);char *p=mmap(0,4,PROT_READ|PROT_WRITE,MAP_SHARED,fd,0);p[0]=\\'A\\';msync(p,4,MS_SYNC);munmap(p,4);close(fd);puts(\"mapped\");return 0;}\\n' > mapdemo.c\\ngcc mapdemo.c -o mapdemo && ./mapdemo",
        "mapped",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "bash");

    add(905,
        "Socket Programming",
        "در این درس «Socket Programming» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Socket Programming: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Socket Programming: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Socket programming uses endpoints for network communication\\n\");\n    return 0;\n}",
        "Socket programming uses endpoints for network communication",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(906,
        "TCP and UDP Basics",
        "در این درس «TCP and UDP Basics» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["TCP and UDP Basics: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "TCP and UDP Basics: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"TCP is connection-oriented and UDP is connectionless\\n\");\n    return 0;\n}",
        "TCP is connection-oriented and UDP is connectionless",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(907,
        "Windows API Interoperability",
        "در این درس «Windows API Interoperability» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Windows API Interoperability: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Windows API Interoperability: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Windows API calls can be wrapped behind a portable interface\\n\");\n    return 0;\n}",
        "Windows API calls can be wrapped behind a portable interface",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

    add(908,
        "Platform-Specific APIs vs ISO C",
        "در این درس «Platform-Specific APIs vs ISO C» را بررسی می‌کنیم؛ این درس برنامه‌نویسی سیستمی با C، POSIX و APIهای سطح پایین سیستم‌عامل را معرفی می‌کند.",
        ["Platform-Specific APIs vs ISO C: فراخوان‌های سیستمی مانند open/read/write/close، fork/exec/wait و سوکت‌ها دسترسی مستقیم به سرویس‌های سیستم‌عامل می‌دهند.", "Platform-Specific APIs vs ISO C: توصیف‌گر فایل، pipe، حافظهٔ نگاشت‌شده، سیگنال و ریسمان POSIX ابزارهای اصلی برنامه‌های سیستمی هستند.", "کاربرد عملی: می‌توانید فایل سطح پایین را بخوانید، پردازش ایجاد کنید، pipe بسازید و سوکت TCP ساده باز کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"ISO C is portable while platform APIs add operating system features\\n\");\n    return 0;\n}",
        "ISO C is portable while platform APIs add operating system features",
        "در APIهای POSIX مقدار برگشتی را بررسی کنید، خطای EINTR را مدیریت کنید و منابع را در همهٔ مسیرها ببندید.",
        "c");

})();
