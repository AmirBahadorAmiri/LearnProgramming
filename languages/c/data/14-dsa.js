COURSE_LESSONS.push(
    {
        id: 'c-dsa-intro',
        num: '70',
        title: 'C DSA Intro',
        group: 'C Data Structures and Algorithms',
        summary: 'ساختار داده (Data Structure) روش ذخیره و سازمان‌دهی داده برای دسترسی کاراست و الگوریتم (Algorithm) مجموعه‌ای از گام‌های حل یک مسئله است. انتخاب ساختار دادهٔ مناسب و تحلیل پیچیدگی الگوریتم، تفاوت میان برنامهٔ کند و سریع را می‌سازد.',
        points: [
            'ساختارهای دادهٔ پایه: آرایه (دسترسی سریع با اندیس)، لیست پیوندی (درج و حذف ارزان)، پشته (LIFO)، صف (FIFO)، درخت (جستجوی سلسله‌مراتبی) و جدول هش (جستجوی تقریباً O(1)).',
            'نوع دادهٔ انتزاعی (ADT) فقط رفتار را تعریف می‌کند (مثل push و pop برای پشته) و پیاده‌سازی می‌تواند آرایه یا لیست پیوندی باشد.',
            'الگوریتم باید درست باشد، پایان یابد و برای ورودی‌های مختلف کار کند؛ کارایی آن با پیچیدگی زمانی و مکانی سنجیده می‌شود.',
            'آرایه در C دسترسی تصادفی O(1) دارد اما درج یا حذف در میانه به جابه‌جایی O(n) نیاز دارد.',
            'لیست پیوندی درج و حذف O(1) پس از یافتن گره دارد اما دسترسی به عنصر i به پیمایش O(n) نیاز دارد و برای هر گره حافظهٔ اضافه مصرف می‌شود.',
            'انتخاب ساختار داده بر اساس عملیات پرتکرار برنامه انجام می‌شود: جستجوی زیاد، درج و حذف زیاد، ترتیب داده و محدودیت حافظه.'
        ],
        table: {
            headers: ['ساختار', 'دسترسی', 'جستجو', 'درج/حذف', 'نکته'],
            rows: [
                ['آرایه', 'O(1)', 'O(n)', 'O(n) در میانه', 'حافظهٔ پیوسته و کش‌پذیر'],
                ['لیست پیوندی', 'O(n)', 'O(n)', 'O(1) با اشاره‌گر', 'حافظهٔ اضافه برای اشاره‌گر'],
                ['پشته', 'O(1) بالا', 'O(n)', 'O(1)', 'LIFO'],
                ['صف', 'O(1) جلو', 'O(n)', 'O(1)', 'FIFO'],
                ['جدول هش', '—', 'O(1) میانگین', 'O(1) میانگین', 'به تابع هش و بار جدول وابسته'],
                ['درخت جستجوی دودویی', 'O(log n) متعادل', 'O(log n) متعادل', 'O(log n) متعادل', 'در بدترین حالت O(n)']
            ]
        },
        code: {
            caption: 'درج در آرایه در مقابل پیمایش ساده',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int values[6] = {10, 20, 30, 40, 50, 0};
    int size = 5;

    // درج 25 در اندیس 2: جابه‌جایی عناصر به راست
    int index = 2;
    for (int i = size; i > index; i--) {
        values[i] = values[i - 1];
    }
    values[index] = 25;
    size++;

    for (int i = 0; i < size; i++) {
        printf("%d ", values[i]);
    }
    printf("\\n");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `10 20 25 30 40 50`
        },
        tip: 'ساختار داده را بر اساس پرتکرارترین عملیات انتخاب کنید؛ اگر جستجوی زیاد دارید جدول هش یا درخت متعادل و اگر پیمایش پیوسته و حافظهٔ کم مهم است آرایه گزینهٔ بهتری است.'
    },
    {
        id: 'c-searching',
        num: '71',
        title: 'C Searching',
        group: 'C Data Structures and Algorithms',
        summary: 'جستجو یعنی پیدا کردن موقعیت یک مقدار در مجموعه داده. جستجوی خطی همهٔ عناصر را یکی‌یکی بررسی می‌کند و روی دادهٔ نامرتب هم کار می‌کند؛ جستجوی دودویی فقط روی آرایهٔ مرتب کار می‌کند و در هر مرحله نیمهٔ داده را حذف می‌کند.',
        points: [
            'جستجوی خطی (Linear Search): از ابتدا تا انتها پیمایش و اولین عنصر برابر را برمی‌گرداند؛ پیچیدگی O(n) و در بدترین حالت همهٔ عناصر بررسی می‌شوند.',
            'جستجوی دودویی (Binary Search): روی آرایهٔ مرتب، عنصر میانی را با هدف مقایسه و بازهٔ جستجو را نصف می‌کند؛ پیچیدگی O(log n).',
            'در جستجوی دودویی از mid = low + (high - low) / 2 استفاده کنید تا سرریز low + high رخ ندهد.',
            'اگر مقدار پیدا نشد، -1 برگردانید؛ اندیس‌های معتبر از 0 شروع می‌شوند.',
            'جستجوی دودویی را می‌توان بازگشتی هم نوشت، اما نسخهٔ حلقه‌ای حافظهٔ کمتری مصرف می‌کند.',
            'برای داده‌های پویا یا جستجوهای مکرر، جدول هش یا درخت متعادل گزینهٔ بهتری از جستجوی خطی است.'
        ],
        table: {
            headers: ['الگوریتم', 'پیش‌نیاز', 'بهترین', 'میانگین', 'بدترین'],
            rows: [
                ['جستجوی خطی', 'هیچ', 'O(1)', 'O(n)', 'O(n)'],
                ['جستجوی دودویی', 'آرایهٔ مرتب', 'O(1)', 'O(log n)', 'O(log n)'],
                ['جستجوی دودویی بازگشتی', 'آرایهٔ مرتب', 'O(1)', 'O(log n)', 'O(log n)']
            ]
        },
        code: {
            caption: 'جستجوی خطی و دودویی',
            lang: 'c',
            source: `#include <stdio.h>

int linearSearch(const int arr[], int count, int target) {
    for (int i = 0; i < count; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

int binarySearch(const int arr[], int count, int target) {
    int low = 0;
    int high = count - 1;

    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            return mid;
        }
        if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

int main(void) {
    int sorted[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int count = (int) (sizeof(sorted) / sizeof(sorted[0]));

    int a = linearSearch(sorted, count, 23);
    int b = binarySearch(sorted, count, 23);
    int c = binarySearch(sorted, count, 50);

    printf("linear(23): %d\\n", a);
    printf("binary(23): %d\\n", b);
    printf("binary(50): %d\\n", c);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `linear(23): 5
binary(23): 5
binary(50): -1`
        },
        tip: 'قبل از استفاده از جستجوی دودویی مطمئن شوید آرایه واقعاً مرتب است؛ روی آرایهٔ نامرتب نتیجه غلط می‌دهد و خطاهای آن به‌سختی پیدا می‌شود.'
    },
    {
        id: 'c-sorting',
        num: '72',
        title: 'C Sorting',
        group: 'C Data Structures and Algorithms',
        summary: 'مرتب‌سازی داده‌ها پیش‌نیاز بسیاری از الگوریتم‌ها مثل جستجوی دودویی است. الگوریتم‌های ساده مثل حبابی، انتخابی و درجی برای آموزش عالی‌اند اما O(n^2) دارند؛ برای داده‌های واقعی از qsort کتابخانهٔ استاندارد یا الگوریتم‌های O(n log n) مثل ادغامی و سریع استفاده می‌شود.',
        points: [
            'مرتب‌سازی حبابی (Bubble Sort): عناصر مجاور را مقایسه و جابه‌جا می‌کند تا بزرگ‌ترین عنصر به انتها برود؛ O(n^2).',
            'مرتب‌سازی انتخابی (Selection Sort): در هر دور کمینه را پیدا و با ابتدای بخش نامرتب جابه‌جا می‌کند؛ O(n^2) و تعداد جابه‌جایی کم.',
            'مرتب‌سازی درجی (Insertion Sort): هر عنصر را در جای درست در بخش مرتب‌شده قرار می‌دهد؛ برای دادهٔ تقریباً مرتب یا کوچک بسیار سریع است.',
            'الگوریتم‌های O(n log n): مرتب‌سازی ادغامی (Merge Sort) پایدار و تضمینی O(n log n)، مرتب‌سازی سریع (Quick Sort) میانگین O(n log n) اما بدترین حالت O(n^2).',
            'qsort در stdlib.h یک مرتب‌ساز عمومی است که آرایه، تعداد، اندازهٔ عنصر و تابع مقایسه را می‌گیرد.',
            'تابع مقایسه باید برای a < b منفی، برای a == b صفر و برای a > b مثبت برگرداند؛ برای جلوگیری از سرریز از شرط استفاده کنید.'
        ],
        table: {
            headers: ['الگوریتم', 'بهترین', 'میانگین', 'بدترین', 'پایداری'],
            rows: [
                ['Bubble Sort', 'O(n)', 'O(n^2)', 'O(n^2)', 'پایدار'],
                ['Selection Sort', 'O(n^2)', 'O(n^2)', 'O(n^2)', 'ناپایدار'],
                ['Insertion Sort', 'O(n)', 'O(n^2)', 'O(n^2)', 'پایدار'],
                ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'پایدار'],
                ['Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n^2)', 'ناپایدار'],
                ['qsort (کتابخانه)', '—', 'معمولاً O(n log n)', 'بسته به پیاده‌سازی', 'ناپایدار']
            ]
        },
        code: {
            caption: 'مرتب‌سازی حبابی با پرچم بهینه‌سازی',
            lang: 'c',
            source: `#include <stdio.h>

void bubbleSort(int arr[], int count) {
    for (int i = 0; i < count - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < count - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        if (!swapped) {
            break;
        }
    }
}

int main(void) {
    int values[] = {64, 25, 12, 22, 11, 90};
    int count = (int) (sizeof(values) / sizeof(values[0]));

    bubbleSort(values, count);
    for (int i = 0; i < count; i++) {
        printf("%d ", values[i]);
    }
    printf("\\n");
    return 0;
}`
        },
        extra: {
            caption: 'مرتب‌سازی با qsort کتابخانهٔ استاندارد',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int compare(const void *a, const void *b) {
    int x = *(const int *) a;
    int y = *(const int *) b;
    if (x < y) return -1;
    if (x > y) return 1;
    return 0;
}

int main(void) {
    int values[] = {64, 25, 12, 22, 11, 90};
    int count = (int) (sizeof(values) / sizeof(values[0]));

    qsort(values, (size_t) count, sizeof(values[0]), compare);
    for (int i = 0; i < count; i++) {
        printf("%d ", values[i]);
    }
    printf("\\n");
    return 0;
}`
        },
        tip: 'در C برای مرتب‌سازی داده‌های واقعی از qsort استفاده کنید و الگوریتم‌های ساده را برای یادگیری و مجموعه‌های کوچک نگه دارید؛ در تابع مقایسه به‌جای a - b مستقیم از مقایسهٔ شرطی استفاده کنید تا سرریز رخ ندهد.'
    },
    {
        id: 'c-stacks',
        num: '73',
        title: 'C Stacks',
        group: 'C Data Structures and Algorithms',
        summary: 'پشته (Stack) ساختاری با دسترسی LIFO (آخرین ورودی، اولین خروجی) است. عملیات اصلی push برای افزودن به بالا، pop برای حذف از بالا، peek برای دیدن عنصر بالا و isEmpty برای بررسی خالی‌بودن است.',
        points: [
            'پشته را می‌توان با آرایه و متغیر top پیاده‌سازی کرد؛ top به بالاترین عنصر معتبر اشاره می‌کند و در پشتهٔ خالی -1 است.',
            'push ابتدا پر بودن پشته را بررسی، top را افزایش و مقدار را ذخیره می‌کند.',
            'pop ابتدا خالی بودن را بررسی، مقدار بالا را برمی‌گرداند و top را کاهش می‌دهد؛ peek مقدار را بدون حذف برمی‌گرداند.',
            'عملیات‌های پشته در نسخهٔ آرایه‌ای O(1) هستند اما ظرفیت آن ثابت است؛ با آرایهٔ پویا یا لیست پیوندی می‌توان ظرفیت را پویا کرد.',
            'کاربردها: بازگشت (Call Stack)، بررسی پرانتزهای متوازن، ارزیابی عبارت‌های پسوندی، Undo/Redo و پیمایش عمق‌اول درخت.',
            'وقتی پشته پر است push خطای سرریز (Overflow) و وقتی خالی است pop خطای زیرجریان (Underflow) دارد.'
        ],
        table: {
            headers: ['عملیات', 'کار', 'پیچیدگی'],
            rows: [
                ['push(x)', 'افزودن به بالای پشته', 'O(1)'],
                ['pop()', 'حذف و برگرداندن عنصر بالا', 'O(1)'],
                ['peek()', 'دیدن عنصر بالا بدون حذف', 'O(1)'],
                ['isEmpty()', 'بررسی خالی بودن', 'O(1)'],
                ['isFull()', 'بررسی پر بودن', 'O(1)']
            ]
        },
        code: {
            caption: 'پشتهٔ آرایه‌ای با push، pop و peek',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

#define MAX_STACK 100

typedef struct {
    int data[MAX_STACK];
    int top;
} Stack;

void initStack(Stack *s) {
    s->top = -1;
}

bool isEmpty(const Stack *s) {
    return s->top == -1;
}

bool isFull(const Stack *s) {
    return s->top == MAX_STACK - 1;
}

bool push(Stack *s, int value) {
    if (isFull(s)) {
        return false;
    }
    s->data[++s->top] = value;
    return true;
}

bool pop(Stack *s, int *value) {
    if (isEmpty(s)) {
        return false;
    }
    *value = s->data[s->top--];
    return true;
}

bool peek(const Stack *s, int *value) {
    if (isEmpty(s)) {
        return false;
    }
    *value = s->data[s->top];
    return true;
}

int main(void) {
    Stack s;
    initStack(&s);

    push(&s, 10);
    push(&s, 20);
    push(&s, 30);

    int top;
    if (peek(&s, &top)) {
        printf("top=%d\\n", top);
    }

    int value;
    while (pop(&s, &value)) {
        printf("pop=%d\\n", value);
    }
    return 0;
}`
        },
        extra: {
            caption: 'بررسی توازن پرانتزها با پشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>
#include <string.h>

bool isBalanced(const char *text) {
    char stack[100];
    int top = -1;

    for (int i = 0; text[i] != '\\0'; i++) {
        char ch = text[i];
        if (ch == '(' || ch == '[' || ch == '{') {
            if (top >= 99) return false;
            stack[++top] = ch;
        } else if (ch == ')' || ch == ']' || ch == '}') {
            if (top < 0) return false;
            char open = stack[top--];
            if ((ch == ')' && open != '(') ||
                (ch == ']' && open != '[') ||
                (ch == '}' && open != '{')) {
                return false;
            }
        }
    }
    return top == -1;
}

int main(void) {
    printf("%s\\n", isBalanced("(a[b]{c})") ? "balanced" : "not balanced");
    printf("%s\\n", isBalanced("(a[b)") ? "balanced" : "not balanced");
    return 0;
}`
        },
        tip: 'در هر عملیات پشته ابتدا سرریز و زیرجریان را بررسی کنید و مقدار خروجی را از طریق اشاره‌گر برگردانید؛ استفاده از enum یا کد خطا به‌جای مقدار جادویی، کد را خواناتر می‌کند.'
    },
    {
        id: 'c-queues',
        num: '74',
        title: 'C Queues',
        group: 'C Data Structures and Algorithms',
        summary: 'صف (Queue) ساختاری با رفتار FIFO (اولین ورودی، اولین خروجی) است: درج در انتها (enqueue) و حذف از ابتدا (dequeue). پیاده‌سازی آرایه‌ای کارآمد از صف، صف حلقوی (Circular Queue) است تا فضا پس از حذف دوباره استفاده شود.',
        points: [
            'عملیات اصلی: enqueue (افزودن به rear)، dequeue (حذف از front)، peek/front (دیدن عنصر جلو) و isEmpty/isFull.',
            'در صف خطی ساده، پس از چند dequeue فضای ابتدای آرایه هدر می‌رود؛ صف حلقوی با برگرداندن اندیس‌ها به ابتدا (front = (front + 1) % capacity) این مشکل را حل می‌کند.',
            'در صف حلقوی با متغیر count تعداد عناصر را نگه دارید تا تشخیص خالی و پر بودن ساده باشد.',
            'همهٔ عملیات صف در نسخهٔ آرایه‌ای O(1) هستند؛ صف پیوندی ظرفیت پویا دارد.',
            'کاربردها: زمان‌بندی پردازش‌ها، پیمایش سطح‌اول درخت و گراف (BFS)، صف چاپ و صف پیام.',
            'صف دوطرفه (Deque) امکان درج و حذف از هر دو سر را می‌دهد و پایهٔ الگوریتم‌های پنجرهٔ لغزان است.'
        ],
        table: {
            headers: ['عملیات', 'کار', 'پیچیدگی'],
            rows: [
                ['enqueue(x)', 'افزودن به انتهای صف', 'O(1)'],
                ['dequeue()', 'حذف از ابتدای صف', 'O(1)'],
                ['front() / peek()', 'دیدن عنصر ابتدا', 'O(1)'],
                ['isEmpty / isFull', 'بررسی وضعیت', 'O(1)']
            ]
        },
        code: {
            caption: 'صف حلقوی با آرایه',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

#define QUEUE_CAPACITY 5

typedef struct {
    int data[QUEUE_CAPACITY];
    int front;
    int rear;
    int count;
} Queue;

void initQueue(Queue *q) {
    q->front = 0;
    q->rear = 0;
    q->count = 0;
}

bool isEmpty(const Queue *q) {
    return q->count == 0;
}

bool isFull(const Queue *q) {
    return q->count == QUEUE_CAPACITY;
}

bool enqueue(Queue *q, int value) {
    if (isFull(q)) {
        return false;
    }
    q->data[q->rear] = value;
    q->rear = (q->rear + 1) % QUEUE_CAPACITY;
    q->count++;
    return true;
}

bool dequeue(Queue *q, int *value) {
    if (isEmpty(q)) {
        return false;
    }
    *value = q->data[q->front];
    q->front = (q->front + 1) % QUEUE_CAPACITY;
    q->count--;
    return true;
}

int main(void) {
    Queue q;
    initQueue(&q);

    for (int i = 1; i <= 5; i++) {
        enqueue(&q, i * 10);
    }

    int value;
    while (dequeue(&q, &value)) {
        printf("%d ", value);
    }
    printf("\\n");

    enqueue(&q, 99);  // فضای آزادشده دوباره استفاده می‌شود
    if (dequeue(&q, &value)) {
        printf("again: %d\\n", value);
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `10 20 30 40 50
again: 99`
        },
        tip: 'در صف حلقوی همیشه از عملگر باقیمانده (%) برای چرخش اندیس‌ها استفاده کنید و یک شمارندهٔ جدا برای تعداد عناصر نگه دارید تا حالت خالی و پر با هم اشتباه نشوند.'
    },
    {
        id: 'c-linked-lists',
        num: '75',
        title: 'C Linked Lists',
        group: 'C Data Structures and Algorithms',
        summary: 'لیست پیوندی مجموعه‌ای از گره‌هاست که هر گره داده و اشاره‌گری به گرهٔ بعدی دارد. برخلاف آرایه، اندازهٔ لیست پویاست و درج و حذف پس از یافتن موقعیت O(1) است، اما دسترسی به عنصر i نیازمند پیمایش از سر لیست است.',
        points: [
            'گره: struct Node { int data; struct Node *next; }; و سر لیست به‌صورت struct Node *head = NULL; نگه داشته می‌شود.',
            'درج در ابتدا: گره جدید بسازید، next آن را به سر فعلی وصل و سر را به گره جدید تغییر دهید؛ O(1).',
            'درج در انتها: تا رسیدن به گره‌ای که next آن NULL است پیمایش کنید و گره جدید را وصل کنید؛ O(n) مگر اشاره‌گر tail نگه دارید.',
            'حذف یک مقدار: گرهٔ قبلی را پیدا کنید، اشاره‌گر آن را از گرهٔ هدف عبور دهید و سپس گرهٔ هدف را free کنید؛ حالت حذف سر را جدا مدیریت کنید.',
            'پیمایش همیشه باید تا NULL ادامه یابد؛ ایجاد حلقه در لیست باعث حلقهٔ بی‌پایان می‌شود.',
            'آزادسازی لیست: هر گره را در حالی که اشاره‌گر next را ذخیره کرده‌اید free کنید؛ پس از پایان head را NULL کنید.'
        ],
        code: {
            caption: 'لیست پیوندی با درج، حذف، پیمایش و آزادسازی',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *createNode(int value) {
    Node *node = malloc(sizeof *node);
    if (node == NULL) return NULL;
    node->data = value;
    node->next = NULL;
    return node;
}

bool insertAtBeginning(Node **head, int value) {
    Node *node = createNode(value);
    if (node == NULL) return false;
    node->next = *head;
    *head = node;
    return true;
}

bool insertAtEnd(Node **head, int value) {
    Node *node = createNode(value);
    if (node == NULL) return false;

    if (*head == NULL) {
        *head = node;
        return true;
    }

    Node *current = *head;
    while (current->next != NULL) {
        current = current->next;
    }
    current->next = node;
    return true;
}

bool deleteValue(Node **head, int value) {
    Node *current = *head;
    Node *previous = NULL;

    while (current != NULL && current->data != value) {
        previous = current;
        current = current->next;
    }
    if (current == NULL) return false;

    if (previous == NULL) {
        *head = current->next;
    } else {
        previous->next = current->next;
    }
    free(current);
    return true;
}

void printList(const Node *head) {
    for (const Node *p = head; p != NULL; p = p->next) {
        printf("%d ", p->data);
    }
    printf("\\n");
}

void freeList(Node **head) {
    Node *current = *head;
    while (current != NULL) {
        Node *next = current->next;
        free(current);
        current = next;
    }
    *head = NULL;
}

int main(void) {
    Node *head = NULL;
    insertAtBeginning(&head, 10);
    insertAtBeginning(&head, 5);
    insertAtEnd(&head, 20);
    insertAtEnd(&head, 30);

    printList(head);
    deleteValue(&head, 20);
    printList(head);

    freeList(&head);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `5 10 20 30
5 10 30`
        },
        tip: 'در هر تابع تغییردهندهٔ سر لیست، اشاره‌گر به اشاره‌گر (Node **head) بگیرید تا تغییر سر روی متغیر فراخواننده اثر کند؛ حذف گره بدون free باعث نشتی حافظه می‌شود.'
    },
    {
        id: 'c-trees',
        num: '76',
        title: 'C Trees',
        group: 'C Data Structures and Algorithms',
        summary: 'درخت ساختاری سلسله‌مراتبی از گره‌هاست که هر گره به فرزندانش اشاره می‌کند. درخت جستجوی دودویی (BST) درخت دودویی‌ای است که مقادیر کوچک‌تر در زیردرخت چپ و بزرگ‌تر در زیردرخت راست قرار می‌گیرند و جستجو را در حالت متعادل O(log n) می‌کند.',
        points: [
            'گرهٔ درخت دودویی: struct Node { int data; struct Node *left; struct Node *right; };',
            'درج در BST: از ریشه شروع کنید، اگر مقدار کوچک‌تر بود به چپ و اگر بزرگ‌تر بود به راست بروید تا جای خالی پیدا شود.',
            'پیمایش میان‌ترتیب (Inorder): چپ، ریشه، راست؛ خروجی BST مرتب صعودی است.',
            'پیمایش پیش‌ترتیب (Preorder): ریشه، چپ، راست و پس‌ترتیب (Postorder): چپ، راست، ریشه؛ برای کپی و آزادسازی درخت کاربرد دارند.',
            'ارتفاع درخت متعادل حدود log2(n) و در درخت کج (مقادیر مرتب‌شده) تا n است؛ درخت‌های AVL و قرمز-سیاه تعادل را تضمین می‌کنند.',
            'آزادسازی درخت باید پس‌ترتیب باشد تا ابتدا فرزندان و سپس والد آزاد شوند.'
        ],
        table: {
            headers: ['عملیات', 'درخت متعادل', 'بدترین حالت (کج)'],
            rows: [
                ['جستجو', 'O(log n)', 'O(n)'],
                ['درج', 'O(log n)', 'O(n)'],
                ['حذف', 'O(log n)', 'O(n)'],
                ['پیمایش کامل', 'O(n)', 'O(n)'],
                ['حافظه', 'O(n)', 'O(n)']
            ]
        },
        code: {
            caption: 'درج، جستجو و پیمایش در درخت جستجوی دودویی',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Node {
    int data;
    struct Node *left;
    struct Node *right;
} Node;

Node *createNode(int value) {
    Node *node = malloc(sizeof *node);
    if (node == NULL) return NULL;
    node->data = value;
    node->left = NULL;
    node->right = NULL;
    return node;
}

Node *insert(Node *root, int value) {
    if (root == NULL) {
        return createNode(value);
    }
    if (value < root->data) {
        root->left = insert(root->left, value);
    } else if (value > root->data) {
        root->right = insert(root->right, value);
    }
    return root;
}

bool contains(const Node *root, int value) {
    if (root == NULL) return false;
    if (value == root->data) return true;
    if (value < root->data) return contains(root->left, value);
    return contains(root->right, value);
}

void inorder(const Node *root) {
    if (root == NULL) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void freeTree(Node *root) {
    if (root == NULL) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

int main(void) {
    Node *root = NULL;
    int values[] = {50, 30, 70, 20, 40, 60, 80};

    for (int i = 0; i < 7; i++) {
        root = insert(root, values[i]);
        if (root == NULL) return 1;
    }

    printf("inorder: ");
    inorder(root);
    printf("\\n");
    printf("contains 40: %s\\n", contains(root, 40) ? "yes" : "no");
    printf("contains 45: %s\\n", contains(root, 45) ? "yes" : "no");

    freeTree(root);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `inorder: 20 30 40 50 60 70 80
contains 40: yes
contains 45: no`
        },
        tip: 'درخت BST با درج مقادیر مرتب به لیست پیوندی تبدیل می‌شود و مزیت O(log n) را از دست می‌دهد؛ برای داده‌های واقعی از درخت متعادل یا جدول هش استفاده کنید.'
    },
    {
        id: 'c-hash-tables',
        num: '77',
        title: 'C Hash Tables',
        group: 'C Data Structures and Algorithms',
        summary: 'جدول هش (Hash Table) با استفاده از تابع هش، کلید را به اندیس یک آرایه تبدیل می‌کند و جستجو، درج و حذف را به‌طور میانگین O(1) انجام می‌دهد. برخورد (Collision) وقتی رخ می‌دهد که دو کلید به یک اندیس برسند و با زنجیره‌سازی یا آدرس‌دهی باز مدیریت می‌شود.',
        points: [
            'تابع هش خوب باید سریع باشد، کلیدها را یکنواخت پخش کند و برای کلید یکسان همیشه خروجی یکسان بدهد.',
            'زنجیره‌سازی (Separate Chaining): هر خانهٔ جدول سر یک لیست پیوندی است و کلیدهای هم‌خانه در آن لیست ذخیره می‌شوند.',
            'آدرس‌دهی باز (Open Addressing): در برخورد، خانهٔ بعدی با روش‌های خطی، درجه‌دو یا هش مضاعف جستجو می‌شود.',
            'ضریب بار (Load Factor) برابر تعداد عناصر تقسیم بر تعداد خانه‌هاست؛ وقتی از حدی (مثلاً 0.75) بیشتر شود باید جدول را بزرگ (Rehash) کرد.',
            'در زنجیره‌سازی باید رشتهٔ کلید کپی شود تا مستقل از بافر فراخواننده باقی بماند و هنگام آزادسازی جدول همهٔ گره‌ها و کلیدها آزاد شوند.',
            'کاربردها: دیکشنری، کش، شمارش تکرار، تشخیص تکراری‌ها و ایندکس پایگاه‌داده.'
        ],
        table: {
            headers: ['عملیات', 'میانگین', 'بدترین حالت'],
            rows: [
                ['جستجو', 'O(1)', 'O(n)'],
                ['درج', 'O(1)', 'O(n)'],
                ['حذف', 'O(1)', 'O(n)'],
                ['حافظه', 'O(n + m)', 'O(n + m)']
            ]
        },
        code: {
            caption: 'جدول هش با زنجیره‌سازی برای کلیدهای رشته‌ای',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

#define TABLE_SIZE 8

typedef struct Entry {
    char *key;
    int value;
    struct Entry *next;
} Entry;

typedef struct {
    Entry *buckets[TABLE_SIZE];
} HashMap;

unsigned long hashString(const char *text) {
    unsigned long hash = 5381;
    while (*text != '\\0') {
        hash = hash * 33 + (unsigned char) *text;
        text++;
    }
    return hash;
}

void initMap(HashMap *map) {
    for (int i = 0; i < TABLE_SIZE; i++) {
        map->buckets[i] = NULL;
    }
}

bool mapPut(HashMap *map, const char *key, int value) {
    unsigned long index = hashString(key) % TABLE_SIZE;

    for (Entry *e = map->buckets[index]; e != NULL; e = e->next) {
        if (strcmp(e->key, key) == 0) {
            e->value = value;   // به‌روزرسانی کلید موجود
            return true;
        }
    }

    Entry *entry = malloc(sizeof *entry);
    if (entry == NULL) return false;

    size_t length = strlen(key) + 1;
    entry->key = malloc(length);
    if (entry->key == NULL) {
        free(entry);
        return false;
    }
    memcpy(entry->key, key, length);
    entry->value = value;
    entry->next = map->buckets[index];
    map->buckets[index] = entry;
    return true;
}

bool mapGet(const HashMap *map, const char *key, int *out) {
    unsigned long index = hashString(key) % TABLE_SIZE;

    for (const Entry *e = map->buckets[index]; e != NULL; e = e->next) {
        if (strcmp(e->key, key) == 0) {
            *out = e->value;
            return true;
        }
    }
    return false;
}

void freeMap(HashMap *map) {
    for (int i = 0; i < TABLE_SIZE; i++) {
        Entry *e = map->buckets[i];
        while (e != NULL) {
            Entry *next = e->next;
            free(e->key);
            free(e);
            e = next;
        }
        map->buckets[i] = NULL;
    }
}

int main(void) {
    HashMap map;
    initMap(&map);

    mapPut(&map, "apple", 3);
    mapPut(&map, "banana", 5);
    mapPut(&map, "cherry", 7);
    mapPut(&map, "apple", 4);  // به‌روزرسانی

    int value;
    if (mapGet(&map, "apple", &value)) {
        printf("apple=%d\\n", value);
    }
    if (mapGet(&map, "banana", &value)) {
        printf("banana=%d\\n", value);
    }
    printf("grape: %s\\n", mapGet(&map, "grape", &value) ? "found" : "not found");

    freeMap(&map);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `apple=4
banana=5
grape: not found`
        },
        tip: 'اندازهٔ جدول را ثابت و کوچک در پروژه‌های واقعی استفاده نکنید؛ وقتی ضریب بار بالا رفت جدول را با اندازهٔ بزرگ‌تر (مثلاً دو برابر و عدد اول) بازسازی کنید تا زنجیره‌ها کوتاه بمانند.'
    },
    {
        id: 'c-big-o',
        num: '78',
        title: 'C Big O',
        group: 'C Data Structures and Algorithms',
        summary: 'نماد Big O نرخ رشد زمان اجرا یا حافظهٔ الگوریتم را بر حسب اندازهٔ ورودی n توصیف می‌کند و ثابت‌ها و جمله‌های کم‌اهمیت را حذف می‌کند. این تحلیل به ما می‌گوید با بزرگ شدن ورودی، الگوریتم چقدر کندتر می‌شود.',
        points: [
            'O(1) ثابت: زمان اجرا مستقل از n است؛ مثل دسترسی به آرایه با اندیس یا push در پشته.',
            'O(log n) لگاریتمی: در هر مرحله اندازهٔ مسئله نصف می‌شود؛ مثل جستجوی دودویی.',
            'O(n) خطی: یک حلقه روی همهٔ عناصر؛ مثل جستجوی خطی یا جمع آرایه.',
            'O(n log n): الگوریتم‌های کارآمد مرتب‌سازی مثل ادغامی و سریع.',
            'O(n^2) درجه دو: دو حلقهٔ تودرتو؛ مثل مرتب‌سازی حبابی و مقایسهٔ همهٔ جفت‌ها.',
            'O(2^n) و O(n!) نمایی و فاکتوریل: برای ورودی‌های کوچک هم سریع غیرعملی می‌شوند؛ مثل حل ساده‌لوحانهٔ فروشندهٔ دوره‌گرد.',
            'قواعد ساده: ثابت‌ها را حذف کنید (3n -> n)، جمله‌های کم‌اهمیت را حذف کنید (n^2 + n -> n^2) و در حلقه‌های متوالی بزرگ‌ترین مرتبه را نگه دارید.',
            'پیچیدگی مکانی هم مهم است: الگوریتم بازگشتی ممکن است O(n) پشته مصرف کند در حالی که نسخهٔ حلقه‌ای O(1) فضا دارد.'
        ],
        table: {
            headers: ['مرتبه', 'نام', 'n = 10', 'n = 100', 'مثال'],
            rows: [
                ['O(1)', 'ثابت', '1', '1', 'دسترسی به آرایه'],
                ['O(log n)', 'لگاریتمی', '~3', '~7', 'جستجوی دودویی'],
                ['O(n)', 'خطی', '10', '100', 'جستجوی خطی'],
                ['O(n log n)', 'شبه‌خطی', '~33', '~664', 'Merge Sort'],
                ['O(n^2)', 'درجه دو', '100', '10,000', 'Bubble Sort'],
                ['O(2^n)', 'نمایی', '1,024', 'بسیار بزرگ', 'زیرمجموعه‌ها'],
                ['O(n!)', 'فاکتوریل', '3.6M', 'بسیار بزرگ', 'جایگشت‌ها']
            ]
        },
        code: {
            caption: 'شمارش گام‌ها در الگوریتم‌های O(n)، O(n^2) و O(log n)',
            lang: 'c',
            source: `#include <stdio.h>

int linearSteps(int n) {
    int steps = 0;
    for (int i = 0; i < n; i++) {
        steps++;
    }
    return steps;
}

int quadraticSteps(int n) {
    int steps = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            steps++;
        }
    }
    return steps;
}

int logarithmicSteps(int n) {
    int steps = 0;
    while (n > 1) {
        n /= 2;
        steps++;
    }
    return steps;
}

int main(void) {
    int n = 64;
    printf("n=%d\\n", n);
    printf("O(n):   %d\\n", linearSteps(n));
    printf("O(n^2): %d\\n", quadraticSteps(n));
    printf("O(log n): %d\\n", logarithmicSteps(n));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `n=64
O(n):   64
O(n^2): 4096
O(log n): 6`
        },
        tip: 'Big O رفتار در ورودی‌های بزرگ را نشان می‌دهد نه زمان دقیق اجرا؛ برای ورودی‌های کوچک ممکن است الگوریتم با مرتبهٔ بالاتر سریع‌تر باشد، پس همیشه اندازهٔ داده و هزینه‌های ثابت را هم در نظر بگیرید.'
    }
);
