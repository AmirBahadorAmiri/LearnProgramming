COURSE_LESSONS.push(
    {
        id: 'cpp-projects',
        num: '53',
        title: 'C++ Projects',
        group: 'C++ Projects',
        summary: 'پروژهٔ عملی بهترین راه تثبیت آموخته‌های C++ است. یک پروژهٔ خوب مسئله‌ای واقعی و کوچک را با کلاس‌ها، vector، الگوریتم‌ها و ورودی/خروجی حل می‌کند. در این درس یک «مدیر وظایف» کوچک می‌سازیم که وظایف را اضافه، تکمیل، حذف و فهرست می‌کند و ساختار آن قابل گسترش به ذخیره‌سازی فایل است.',
        points: [
            'طراحی موجودیت: کلاس Task با شناسه، عنوان، اولویت و وضعیت انجام‌شده و متدهای نمایش و علامت‌گذاری.',
            'مدیریت مجموعه: کلاس TaskManager وظایف را در vector<Task> نگه می‌دارد و عملیات افزودن، حذف، تکمیل و جستجو را ارائه می‌دهد.',
            'اعتبارسنجی: عنوان خالی پذیرفته نشود و شناسهٔ تکراری ساخته نشود؛ در حذف، وجود شناسه بررسی شود.',
            'پیمایش و الگوریتم: استفاده از range-based for، find_if و remove_if برای خوانایی بیشتر.',
            'گسترش پروژه: افزودن ذخیره/بارگذاری فایل، اولویت‌بندی، جستجو بر اساس عنوان و منوی تعاملی.',
            'ساختار پروژه: تقسیم کد به فایل‌های Task.h، Task.cpp، TaskManager.h، TaskManager.cpp و main.cpp برای پروژه‌های بزرگ‌تر.',
            'نمونهٔ اجرا: اجرای قطعی و بدون ورودی تعاملی تا خروجی قابل پیش‌بینی باشد؛ در نسخهٔ نهایی می‌توان منوی cin را جایگزین کرد.'
        ],
        table: {
            headers: ['بخش', 'مسئولیت', 'متدها / اعضا'],
            rows: [
                ['Task', 'نمایش یک وظیفه', 'id, title, priority, done; markDone()'],
                ['TaskManager', 'مدیریت مجموعهٔ وظایف', 'add, remove, complete, list'],
                ['ذخیره‌سازی', 'نگه‌داری وظایف', 'vector<Task> tasks'],
                ['ورودی/خروجی', 'تعامل با کاربر', 'main و cout/cin'],
                ['توسعه', 'ذخیرهٔ پایدار', 'ifstream / ofstream']
            ]
        },
        code: {
            caption: 'پروژهٔ مدیر وظایف با کلاس‌ها، vector و الگوریتم‌ها',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

class Task
{
private:
    int id;
    string title;
    int priority;
    bool done;

public:
    Task(int id, const string& title, int priority)
        : id(id), title(title), priority(priority), done(false) {}

    int getId() const { return id; }
    const string& getTitle() const { return title; }
    int getPriority() const { return priority; }
    bool isDone() const { return done; }

    void markDone() { done = true; }

    void print() const
    {
        cout << '[' << (done ? 'x' : ' ') << "] #" << id
             << " " << title << " (priority " << priority << ")" << '\\n';
    }
};

class TaskManager
{
private:
    vector<Task> tasks;
    int nextId = 1;

public:
    void add(const string& title, int priority)
    {
        if (title.empty())
        {
            cout << "Rejected empty title" << '\\n';
            return;
        }
        tasks.emplace_back(nextId++, title, priority);
    }

    bool complete(int id)
    {
        for (Task& task : tasks)
        {
            if (task.getId() == id)
            {
                task.markDone();
                return true;
            }
        }
        return false;
    }

    bool remove(int id)
    {
        auto it = remove_if(tasks.begin(), tasks.end(),
            [id](const Task& task) { return task.getId() == id; });

        if (it == tasks.end()) return false;
        tasks.erase(it, tasks.end());
        return true;
    }

    void list() const
    {
        vector<Task> sorted = tasks;
        sort(sorted.begin(), sorted.end(),
            [](const Task& a, const Task& b) {
                return a.getPriority() > b.getPriority();
            });

        for (const Task& task : sorted)
        {
            task.print();
        }
    }
};

int main()
{
    TaskManager manager;
    manager.add("Learn vectors", 2);
    manager.add("Write project", 5);
    manager.add("Practice loops", 3);
    manager.add("", 1);

    cout << "Initial tasks:" << '\\n';
    manager.list();

    cout << "Complete #1: " << boolalpha << manager.complete(1) << '\\n';
    cout << "Remove #99: " << manager.remove(99) << '\\n';
    cout << "Remove #3: " << manager.remove(3) << '\\n';

    cout << "Final tasks:" << '\\n';
    manager.list();
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Rejected empty title
Initial tasks:
[ ] #2 Write project (priority 5)
[ ] #3 Practice loops (priority 3)
[ ] #1 Learn vectors (priority 2)
Complete #1: true
Remove #99: false
Remove #3: true
Final tasks:
[ ] #2 Write project (priority 5)
[x] #1 Learn vectors (priority 2)`
        },
        tip: 'پروژه را کوچک شروع کنید و هر قابلیت را پس از درست کار کردن بخش قبلی اضافه نمایید. برای پروژه‌های چندفایلی، اعلان‌ها را در هدر و پیاده‌سازی را در فایل cpp قرار دهید و از include guard یا #pragma once استفاده کنید تا تعریف‌های تکراری رخ ندهد.'
    }
);
