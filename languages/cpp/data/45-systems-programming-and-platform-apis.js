(function () {
    const add = cppGroup("45. Systems Programming and Platform APIs");

    add(1261,
        "C++ for Systems Programming",
        "در این درس «C++ for Systems Programming» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["C++ for Systems Programming: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "C++ for Systems Programming: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Systems C++ manages processes, memory, files, and hardware closely.\";\n}\n",
        "Systems C++ manages processes, memory, files, and hardware closely.",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1262,
        "Operating System Concepts",
        "در این درس «Operating System Concepts» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Operating System Concepts: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Operating System Concepts: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Processes, virtual memory, files, and scheduling are core OS abstractions.\";\n}\n",
        "Processes, virtual memory, files, and scheduling are core OS abstractions.",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1263,
        "Processes and Threads",
        "در این درس «Processes and Threads» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Processes and Threads: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Processes and Threads: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// Focus: Processes and Threads\n#include <iostream>\n#include <thread>\n\nint main() {\n    std::thread t([]{ std::cout << \"thread\"; });\n    t.join();\n}\n",
        "thread",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1264,
        "File Descriptors",
        "در این درس «File Descriptors» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["File Descriptors: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "File Descriptors: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <fcntl.h>\n#include <unistd.h>\nint main() {\nint fd = open(\"data.txt\", O_RDONLY);\nif (fd >= 0) close(fd);\n}\n",
        "int fd is a small non-negative descriptor",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1265,
        "Low-Level File I/O",
        "در این درس «Low-Level File I/O» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Low-Level File I/O: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Low-Level File I/O: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <fcntl.h>\n#include <unistd.h>\nint main() {\nint fd = open(\"out.bin\", O_WRONLY | O_CREAT | O_TRUNC, 0644);\nconst char data[] = \"abc\";\nwrite(fd, data, 3);\nclose(fd);\n}\n",
        "writes 3 bytes with system calls",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1266,
        "POSIX APIs",
        "در این درس «POSIX APIs» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["POSIX APIs: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "POSIX APIs: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <unistd.h>\n#include <iostream>\nint main() { std::cout << getpid(); }\n",
        "prints the current process id",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1267,
        "Windows API",
        "در این درس «Windows API» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Windows API: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Windows API: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// Windows example\n#include <windows.h>\nint main() { DWORD pid = GetCurrentProcessId(); return pid != 0 ? 0 : 1; }\n",
        "starts and queries the Windows process id",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1268,
        "System Calls",
        "در این درس «System Calls» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["System Calls: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "System Calls: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <unistd.h>\nint main() {\nssize_t written = write(STDOUT_FILENO, \"system call\", 11);\n(void)written;\n}\n",
        "system call",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1269,
        "Environment Variables",
        "در این درس «Environment Variables» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Environment Variables: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Environment Variables: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\n#include <cstdlib>\nint main() { const char* path = std::getenv(\"PATH\"); std::cout << (path != nullptr); }\n",
        "1",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1270,
        "Command-Line Arguments",
        "در این درس «Command-Line Arguments» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Command-Line Arguments: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Command-Line Arguments: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\nint main(int argc, char** argv) { std::cout << argc << \" \" << (argv[0] != nullptr); }\n",
        "1 1",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1271,
        "Process Creation",
        "در این درس «Process Creation» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Process Creation: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Process Creation: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <sys/wait.h>\n#include <unistd.h>\nint main() { pid_t pid = fork(); if (pid == 0) { _exit(0); } int status = 0; waitpid(pid, &status, 0); return status; }\n",
        "creates a child process and waits for it",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1272,
        "Inter-Process Communication",
        "در این درس «Inter-Process Communication» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Inter-Process Communication: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Inter-Process Communication: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"IPC uses pipes, shared memory, sockets, and message queues.\";\n}\n",
        "IPC uses pipes, shared memory, sockets, and message queues.",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1273,
        "Pipes and Named Pipes",
        "در این درس «Pipes and Named Pipes» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Pipes and Named Pipes: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Pipes and Named Pipes: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <unistd.h>\nint main() {\nint fds[2];\npipe(fds);\nconst char msg[] = \"hi\";\nwrite(fds[1], msg, 2);\nchar buf[2];\nread(fds[0], buf, 2);\nclose(fds[0]); close(fds[1]);\n}\n",
        "anonymous pipe transfers bytes",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1274,
        "Shared Memory",
        "در این درس «Shared Memory» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Shared Memory: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Shared Memory: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <sys/mman.h>\nint main() {\nvoid* ptr = mmap(nullptr, 4096, PROT_READ | PROT_WRITE, MAP_SHARED | MAP_ANONYMOUS, -1, 0);\nif (ptr != MAP_FAILED) munmap(ptr, 4096);\n}\n",
        "maps a shared memory page",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1275,
        "Memory-Mapped Files",
        "در این درس «Memory-Mapped Files» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Memory-Mapped Files: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Memory-Mapped Files: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <fcntl.h>\n#include <sys/mman.h>\n#include <unistd.h>\nint main() {\nint fd = open(\"data.bin\", O_RDONLY);\nif (fd >= 0) { void* p = mmap(nullptr, 4096, PROT_READ, MAP_PRIVATE, fd, 0); if (p != MAP_FAILED) munmap(p, 4096); close(fd); }\n}\n",
        "maps a file into memory",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1276,
        "Socket Programming",
        "در این درس «Socket Programming» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Socket Programming: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Socket Programming: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <sys/socket.h>\n#include <unistd.h>\nint main() {\nint fd = socket(AF_INET, SOCK_STREAM, 0);\nif (fd >= 0) close(fd);\n}\n",
        "creates a TCP socket descriptor",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1277,
        "TCP and UDP",
        "در این درس «TCP and UDP» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["TCP and UDP: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "TCP and UDP: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"TCP is stream-oriented and reliable; UDP is datagram-oriented and connectionless.\";\n}\n",
        "TCP is stream-oriented and reliable; UDP is datagram-oriented and connectionless.",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1278,
        "Network Programming",
        "در این درس «Network Programming» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Network Programming: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Network Programming: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <arpa/inet.h>\n#include <sys/socket.h>\n#include <unistd.h>\nint main() {\nint fd = socket(AF_INET, SOCK_STREAM, 0);\nsockaddr_in addr{};\naddr.sin_family = AF_INET;\naddr.sin_port = htons(8080);\ninet_pton(AF_INET, \"127.0.0.1\", &addr.sin_addr);\nif (fd >= 0) close(fd);\n}\n",
        "prepares a TCP endpoint",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1279,
        "Serial Port Communication",
        "در این درس «Serial Port Communication» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Serial Port Communication: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Serial Port Communication: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <fcntl.h>\n#include <termios.h>\n#include <unistd.h>\nint main() {\nint fd = open(\"/dev/ttyUSB0\", O_RDWR | O_NOCTTY);\nif (fd >= 0) { termios tty{}; tcgetattr(fd, &tty); cfsetispeed(&tty, B9600); cfsetospeed(&tty, B9600); tcsetattr(fd, TCSANOW, &tty); close(fd); }\n}\n",
        "configures 9600 baud serial port",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1280,
        "Signals and Process Control",
        "در این درس «Signals and Process Control» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Signals and Process Control: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Signals and Process Control: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\n#include <csignal>\nvoid handler(int) { std::cout << \"signal caught\"; }\nint main() { std::signal(SIGINT, handler); std::raise(SIGINT); }\n",
        "signal caught",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1281,
        "Dynamic Loading",
        "در این درس «Dynamic Loading» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Dynamic Loading: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Dynamic Loading: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "// POSIX example\n#include <dlfcn.h>\nint main() {\nvoid* handle = dlopen(\"./libmath.so\", RTLD_LAZY);\nif (handle) { auto fn = reinterpret_cast<int(*)(int, int)>(dlsym(handle, \"add\")); if (fn) fn(2, 3); dlclose(handle); }\n}\n",
        "loads a shared library at runtime",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1282,
        "Foreign Function Interfaces",
        "در این درس «Foreign Function Interfaces» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Foreign Function Interfaces: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Foreign Function Interfaces: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "extern \"C\" int c_add(int a, int b) { return a + b; }\n// Other languages can call c_add through the C ABI.\n",
        "exports an unmangled C symbol",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1283,
        "C and C++ Interoperability",
        "در این درس «C and C++ Interoperability» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["C and C++ Interoperability: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "C and C++ Interoperability: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\n#include <cstdlib>\nextern \"C\" int c_square(int x) { return x * x; }\nint main() { std::cout << c_square(6); }\n",
        "36",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1284,
        "Hardware and Embedded Programming",
        "در این درس «Hardware and Embedded Programming» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Hardware and Embedded Programming: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Hardware and Embedded Programming: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\n#include <cstdint>\nvolatile std::uint32_t status = 1;\nint main() { std::cout << status; }\n",
        "1",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

    add(1285,
        "Platform-Specific Development",
        "در این درس «Platform-Specific Development» را بررسی می‌کنیم؛ برنامه‌نویسی سیستمی و APIهای پلتفرم تعامل C++ با سیستم‌عامل و سخت‌افزار را ممکن می‌کنند.",
        ["Platform-Specific Development: فرایندها، threadها، توصیفگر فایل، system call، حافظهٔ مشترک و سوکت‌ها مفاهیم اصلی هستند.", "Platform-Specific Development: POSIX و Windows API دو خانوادهٔ اصلی رابط‌های سیستمی هستند و سوکت‌ها شبکه را ممکن می‌کنند.", "کاربرد عملی: کد پلتفرمی را پشت لایه‌های انتزاعی قرار دهید و خطاهای سیستمی را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    #ifdef _WIN32\n    std::cout << \"platform guards select code at compile time\";\n    #else\n    std::cout << \"platform guards select code at compile time\";\n    #endif\n}\n",
        "platform guards select code at compile time",
        "به قابلیت حمل، امنیت حافظه و مدیریت منابع در کد سیستمی دقت کنید.",
        "cpp");

})();
