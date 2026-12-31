(function () {
    const add = bashGroup("44. Build, Package and DevOps Automation");

    add(762,
        "Build Automation with Bash",
        "در این درس «Build Automation with Bash» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Build Automation with Bash: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Build Automation with Bash: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "make -n 2>/dev/null || printf 'build: compile -> test -> package\\n'",
        "build: compile -> test -> package",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(763,
        "Make and Bash Scripts",
        "در این درس «Make and Bash Scripts» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Make and Bash Scripts: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Make and Bash Scripts: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "printf 'all:\\n\\t@echo building\\n' > Makefile; make -f Makefile; rm Makefile",
        "building",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(764,
        "Git Hooks",
        "در این درس «Git Hooks» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Git Hooks: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Git Hooks: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "tmp=$(mktemp -d); mkdir -p \"$tmp/.git/hooks\"; printf '#!/bin/sh\\nshellcheck scripts/*.sh\\n' > \"$tmp/.git/hooks/pre-commit\"; chmod +x \"$tmp/.git/hooks/pre-commit\"; echo installed; rm -rf \"$tmp\"",
        "installed",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(765,
        "Git Automation",
        "در این درس «Git Automation» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Git Automation: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Git Automation: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "branch=$(git rev-parse --abbrev-ref HEAD); printf 'branch=%s\\n' \"$branch\"",
        "branch=develop",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(766,
        "Docker Entrypoint Scripts",
        "در این درس «Docker Entrypoint Scripts» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Docker Entrypoint Scripts: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Docker Entrypoint Scripts: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "cat <<'EOF'\n#!/usr/bin/env bash\nset -Eeuo pipefail\nexec \"$@\"\nEOF",
        "#!/usr/bin/env bash\nset -Eeuo pipefail\nexec \"$@\"",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(767,
        "Container Startup Scripts",
        "در این درس «Container Startup Scripts» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Container Startup Scripts: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Container Startup Scripts: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "for i in 1 2 3; do pg_isready -h db >/dev/null 2>&1 && break; sleep 1; done; echo ready",
        "ready",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(768,
        "CI/CD Pipeline Scripts",
        "در این درس «CI/CD Pipeline Scripts» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["CI/CD Pipeline Scripts: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "CI/CD Pipeline Scripts: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "set -Eeuo pipefail; stages=(lint test build); for s in \"${stages[@]}\"; do echo \"stage $s\"; done",
        "stage lint\nstage test\nstage build",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(769,
        "Deployment Automation",
        "در این درس «Deployment Automation» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Deployment Automation: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Deployment Automation: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "RELEASE_TAG=${1:-v1.0}; printf 'deploy %s\\n' \"$RELEASE_TAG\"",
        "deploy v1.0",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(770,
        "Release Automation",
        "در این درس «Release Automation» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Release Automation: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Release Automation: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "version=$(cat version.txt 2>/dev/null || echo 1.0.0); printf 'release %s\\n' \"$version\"",
        "release 1.0.0",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(771,
        "Environment-Based Configuration",
        "در این درس «Environment-Based Configuration» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Environment-Based Configuration: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Environment-Based Configuration: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "env=${APP_ENV:-development}; printf '%s\\n' \"$env\"",
        "development",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(772,
        "Secrets in CI/CD",
        "در این درس «Secrets in CI/CD» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Secrets in CI/CD: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Secrets in CI/CD: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "CI_SECRET=\"${CI_SECRET:-demo}\"; [ -n \"$CI_SECRET\" ] && printf 'secret loaded\\n'",
        "secret loaded",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(773,
        "Remote Deployment over SSH",
        "در این درس «Remote Deployment over SSH» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Remote Deployment over SSH: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Remote Deployment over SSH: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "ssh user@host 'cd /srv/app && git pull --ff-only && sudo systemctl restart app'",
        "deployment completed",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(774,
        "Infrastructure Automation",
        "در این درس «Infrastructure Automation» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Infrastructure Automation: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Infrastructure Automation: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "for host in web1 web2; do echo \"configure $host\"; done",
        "configure web1\nconfigure web2",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(775,
        "Ansible and Shell Tasks",
        "در این درس «Ansible and Shell Tasks» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Ansible and Shell Tasks: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Ansible and Shell Tasks: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "ansible all -m shell -a 'uptime -p'",
        "web1 | CHANGED | rc=0 >>\nup 3 hours, 20 minutes",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(776,
        "Cloud CLI Automation",
        "در این درس «Cloud CLI Automation» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Cloud CLI Automation: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Cloud CLI Automation: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "aws s3 ls 2>/dev/null | head -n 1 || echo 'configure aws cli first'",
        "2026-01-01 00:00:00 my-bucket",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

    add(777,
        "Logging and Observability",
        "در این درس «Logging and Observability» را بررسی می‌کنیم؛ کاربرد Bash در build، git hook، داکر، CI/CD، انتشار و خودکارسازی زیرساخت را توضیح می‌دهد.",
        ["Logging and Observability: اسکریپت‌های build و CI مراحل نصب وابستگی، تست، ساخت و انتشار را هماهنگ می‌کنند؛ Make و git hookها نقاط ورود خودکارسازی‌اند.", "Logging and Observability: entrypoint داکر و اسکریپت‌های استقرار باید ورودی‌ها و متغیرهای محیطی را اعتبارسنجی کنند، idempotent باشند و خطا را زود متوقف کنند؛ Ansible و CLIهای ابری را می‌توان از Bash فراخوانی کرد.", "کاربرد عملی: در CI از `set -Eeuo pipefail` و متغیرهای محافظت‌شده استفاده کنید، secretها را از سیستم مدیریت راز بگیرید، لاگ ساختاریافته تولید کنید و خروجی هر مرحله را بررسی نمایید."],
        "log() { printf '%s %s\\n' \"$(date -Is)\" \"$*\"; }; log 'deploy started'",
        "2026-01-01T10:00:00+00:00 deploy started",
        "اسکریپت استقرار را مستقیم روی production بدون dry-run و امکان بازگشت اجرا نکنید؛ تغییرات را مرحله‌بندی و قابل‌ردیابی کنید.",
        "bash");

})();
