(function () {
    const add = bashGroup("33. Networking and Remote Operations");

    add(571,
        "Network Command-Line Basics",
        "در این درس «Network Command-Line Basics» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["Network Command-Line Basics: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "Network Command-Line Basics: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "hostname -I | awk '{print $1}'",
        "192.168.1.20",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(572,
        "ping",
        "در این درس «ping» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["ping: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "ping: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "ping -c 1 127.0.0.1 | tail -n 2",
        "rtt min/avg/max/mdev = 0.021/0.021/0.021/0.000 ms",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(573,
        "curl",
        "در این درس «curl» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["curl: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "curl: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "curl -fsS https://example.com | head -n 1",
        "<!doctype html>",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(574,
        "curl HTTP Requests",
        "در این درس «curl HTTP Requests» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["curl HTTP Requests: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "curl HTTP Requests: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "curl -fsS -X POST -H 'Content-Type: application/json' -d '{\"name\":\"bash\"}' https://httpbin.org/post",
        "{\"json\": {\"name\": \"bash\"}}",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(575,
        "curl Authentication and Headers",
        "در این درس «curl Authentication and Headers» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["curl Authentication and Headers: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "curl Authentication and Headers: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        ": \"${API_TOKEN:?set API_TOKEN}\"; curl -fsS -H \"Authorization: Bearer $API_TOKEN\" https://example.com/api",
        "{\"ok\":true}",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(576,
        "wget",
        "در این درس «wget» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["wget: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "wget: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "wget -qO- https://example.com | head -n 1",
        "<!doctype html>",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(577,
        "SSH",
        "در این درس «SSH» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["SSH: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "SSH: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "ssh user@example.com 'hostname'",
        "server-01",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(578,
        "SSH Keys",
        "در این درس «SSH Keys» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["SSH Keys: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "SSH Keys: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519 -N ''",
        "Your identification has been saved in /home/user/.ssh/id_ed25519",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(579,
        "ssh-agent",
        "در این درس «ssh-agent» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["ssh-agent: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "ssh-agent: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "eval \"$(ssh-agent -s)\"",
        "Agent pid 5000",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(580,
        "Remote Command Execution over SSH",
        "در این درس «Remote Command Execution over SSH» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["Remote Command Execution over SSH: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "Remote Command Execution over SSH: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "ssh user@example.com 'uptime -p'",
        "up 3 hours, 20 minutes",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(581,
        "scp",
        "در این درس «scp» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["scp: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "scp: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "scp file.txt user@example.com:/tmp/",
        "file.txt                                      100%   12     0.1KB/s   00:00",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(582,
        "sftp",
        "در این درس «sftp» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["sftp: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "sftp: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "sftp user@example.com <<< 'pwd'",
        "Remote working directory: /home/user",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(583,
        "rsync",
        "در این درس «rsync» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["rsync: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "rsync: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "rsync -avz src/ user@example.com:/backup/",
        "sending incremental file list\nsrc/\nsrc/a.txt",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(584,
        "Port and Connection Checks",
        "در این درس «Port and Connection Checks» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["Port and Connection Checks: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "Port and Connection Checks: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "ss -ltn | head -n 2",
        "State  Recv-Q Send-Q Local Address:Port\nLISTEN 0      128    0.0.0.0:22",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(585,
        "DNS Lookup Tools",
        "در این درس «DNS Lookup Tools» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["DNS Lookup Tools: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "DNS Lookup Tools: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "getent hosts example.com",
        "93.184.216.34   example.com",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

    add(586,
        "Network Automation Scripts",
        "در این درس «Network Automation Scripts» را بررسی می‌کنیم؛ ابزارهای شبکه‌ای خط فرمان، درخواست HTTP، SSH، انتقال فایل و DNS را در اسکریپت‌ها بررسی می‌کند.",
        ["Network Automation Scripts: `ping` دسترس‌پذیری پایه را می‌سنجد، `curl` و `wget` با HTTP کار می‌کنند، و `ssh`، `scp`، `sftp` و `rsync` اتصال و انتقال امن فایل و فرمان می‌دهند.", "Network Automation Scripts: برای بررسی پورت و DNS از `ss`/`netstat`، `dig`/`nslookup` و `getent hosts` استفاده می‌شود؛ کلیدهای SSH و ssh-agent احراز هویت بدون رمز در هر بار را ممکن می‌کنند.", "کاربرد عملی: در curl از `-fS` و `--retry` استفاده کنید، کد خروج را بررسی کنید، برای اسکریپت‌های غیرتعاملی گزینه‌های StrictHostKeyChecking را امن تنظیم کنید و از ذخیره رمز در دستور پرهیز نمایید."],
        "for host in localhost example.com; do getent hosts \"$host\"; done",
        "127.0.0.1       localhost\n93.184.216.34   example.com",
        "خروجی curl را بدون اعتبارسنجی به shell ندهید؛ `curl ... | bash` یک ریسک امنیتی جدی است.",
        "bash");

})();
