COURSE_LESSONS.push(
    {
        id: 'py-turtle',
        num: '58',
        title: 'Turtle Introduction',
        group: 'Python Turtle',
        summary: 'Turtle یک کتابخانهٔ گرافیکی همراه پایتون است که با یک «لاک‌پشت» روی بوم حرکت می‌کند و خط می‌کشد. این کتابخانه برای آموزش مفاهیم برنامه‌نویسی، حلقه‌ها، زاویه‌ها، مختصات، رنگ‌ها، رویدادها و انیمیشن بسیار مناسب است.',
        points: [
            'Turtle Intro: کتابخانهٔ turtle بخشی از نصب استاندارد پایتون است و به پنجرهٔ گرافیکی Tk نیاز دارد. با import turtle، ساخت screen = turtle.Screen() و t = turtle.Turtle() شروع کنید؛ screen.bgcolor، screen.setup(width, height) و screen.title برای تنظیم پنجره و turtle.done() در پایان برای باز نگه داشتن پنجره.',
            'Turtle Move and Turn: حرکت با forward(d)/fd(d) جلو، backward(d)/bk(d) عقب و چرخش با left(angle)/right(angle) درجه است. دستورات goto(x, y)، setheading(angle)/seth و home() نیز موقعیت/جهت را مستقیم تنظیم می‌کنند؛ circle(radius, extent=360, steps=None) دایره یا کمان می‌کشد.',
            'Turtle Pen: penup()/pu قلم را بلند و pendown()/pd آن را پایین می‌آورد؛ pensize(n)/width(n) ضخامت و isdown() وضعیت قلم را نشان می‌دهد. برای جابه‌جایی بدون رسم، penup، goto و سپس pendown لازم است.',
            'Turtle Position: pos() یا position() مکان فعلی (x, y)، xcor()/ycor() مختصات و heading() زاویهٔ فعلی را برمی‌گرداند. distance(x, y) فاصله تا نقطه، towards(x, y) زاویه به سمت نقطه و setpos(x, y) جابه‌جایی مطلق است.',
            'Turtle Colors: pencolor(color)، fillcolor(color) و color(pen, fill) رنگ‌ها را تعیین می‌کنند؛ رنگ می‌تواند نام ("red"، "teal")، کد هگز ("#2563eb") یا تاپل RGB باشد. برای RGB اعداد ۰ تا ۲۵۵، colormode(255) را فعال کنید.',
            'Turtle Shapes: شکل نشانگر لاک‌پشت با shape("arrow"، "turtle"، "circle"، "square"، "triangle"، "classic") تعیین می‌شود؛ shapesize(stretch_wid, stretch_len, outline) اندازه و tilt(angle) چرخش نشانگر را تغییر می‌دهد. stamp() اثر شکل را روی بوم چاپ می‌کند.',
            'Turtle Fill: برای رنگ‌آمیزی شکل، begin_fill() را قبل از رسم و end_fill() را بعد از بستن مسیر صدا بزنید؛ fillcolor باید قبل از begin_fill تنظیم شود. چندضلعی‌ها را با حرکت‌های بسته رسم کنید تا رنگ داخل شکل پر شود.',
            'Turtle Text: t.write("سلام", align="center", font=("Arial", 16, "bold")) متن را در موقعیت فعلی لاک‌پشت می‌نویسد؛ پارامتر move=True لاک‌پشت را جلو می‌برد و False آن را ثابت نگه می‌دارد. با penup و goto می‌توان ادغام متن را جابه‌جا کرد.',
            'Turtle Events: screen.onclick(func) کلیک روی بوم، t.onclick(func) کلیک روی لاک‌پشت، screen.onkey(func, "space")/onkeypress کلیدها و screen.ondrag(func) کشیدن را مدیریت می‌کند. برای فعال‌شدن رویدادهای کلید باید screen.listen() را صدا زد و تابع رویداد با x, y یا event کار می‌کند.',
            'Turtle Animation: سرعت با speed(1 تا 10، و 0 سریع‌ترین بدون انیمیشن) کنترل می‌شود؛ برای انیمیشن نرم یا رسم فوری می‌توان screen.tracer(0) را خاموش کرد و پس از تغییرات screen.update() زد. برای به‌روزرسانی زمان‌بندی‌شده screen.ontimer(func, delay_ms) با یک حلقهٔ خودفراخوان انیمیشن می‌سازد.',
            'Turtle Projects: پروژه‌های آموزشی رایج شامل رسم مربع/مثلث با حلقه، ستارهٔ پنج‌پر، چندضلعی‌های رنگی، مارپیچ، خانه، ساعت قیاسی، نقاشی تعاملی با ماوس/کیبورد، مسابقهٔ لاک‌پشت‌ها و الگوهای فرکتالی است. برای هر پروژه ابتدا حرکت‌های پایه را به تابع تبدیل کنید و با حلقه و پارامترها آن را تکرارپذیر بسازید.'
        ],
        table: {
            headers: ['موضوع', 'دستور/متد نمونه', 'توضیح'],
            rows: [
                ['شروع', 'screen = turtle.Screen(); t = turtle.Turtle()', 'ساخت بوم و لاک‌پشت'],
                ['حرکت', 't.forward(100); t.backward(50)', 'جلو و عقب'],
                ['چرخش', 't.left(90); t.right(45)', 'چرخش درجه‌ای'],
                ['موقعیت مطلق', 't.goto(50, 80); t.home()', 'رفتن به مختصات/مرکز'],
                ['قلم', 't.penup(); t.pendown(); t.pensize(3)', 'کنترل رسم'],
                ['موقعیت', 't.pos(); t.heading(); t.distance(0, 0)', 'خواندن وضعیت'],
                ['رنگ', 't.color("blue", "yellow")', 'رنگ قلم و پرکردن'],
                ['رنگ RGB', 'screen.colormode(255); t.pencolor((255, 0, 0))', 'رنگ عددی'],
                ['شکل', 't.shape("turtle"); t.shapesize(2)', 'شکل لاک‌پشت'],
                ['پرکردن', 't.begin_fill(); ...; t.end_fill()', 'رنگ‌آمیزی محوطهٔ بسته'],
                ['متن', 't.write("Hello", font=("Arial", 16, "bold"))', 'نوشتن روی بوم'],
                ['رخداد کلیک', 'screen.onclick(go); screen.listen()', 'واکنش به کلیک'],
                ['کلید', 'screen.onkey(move, "Up")', 'کنترل با کیبورد'],
                ['انیمیشن', 'screen.tracer(0); screen.update(); screen.ontimer(...)', 'کنترل رسم و زمان'],
                ['سرعت', 't.speed(0); t.circle(80)', 'سرعت و دایره']
            ]
        },
        code: {
            caption: 'رسم مربع، ستارهٔ رنگی و متن با Turtle',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
screen.setup(width=700, height=500)
screen.bgcolor("#f8fafc")
screen.title("Turtle Demo")

t = turtle.Turtle()
t.speed(5)
t.pensize(3)

# مربع با قلم آبی و پرکردن زرد
t.penup()
t.goto(-220, 80)
t.pendown()
t.color("#2563eb", "#fde047")
t.begin_fill()
for _ in range(4):
    t.forward(120)
    t.left(90)
t.end_fill()

# ستارهٔ پنج‌پر
t.penup()
t.goto(40, 140)
t.pendown()
t.color("#dc2626", "#fca5a5")
t.begin_fill()
for _ in range(5):
    t.forward(150)
    t.right(144)
t.end_fill()

# متن راهنما
t.penup()
t.goto(0, -120)
t.pencolor("#0f172a")
t.write("Hello Turtle!", align="center", font=("Arial", 20, "bold"))

t.hideturtle()
turtle.done()`
        },
        extra: {
            caption: 'رنگ‌های RGB، رویداد کلیک/کیبورد، tracer و ontimer',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
screen.setup(width=800, height=600)
screen.colormode(255)
screen.bgcolor((245, 247, 250))
screen.title("Interactive Turtle")

pen = turtle.Turtle()
pen.shape("turtle")
pen.speed(0)
pen.pensize(2)
pen.pencolor((37, 99, 235))

angle = 0
running = True

def draw_spiral():
    global angle, running
    if not running:
        return
    pen.forward(angle / 4 + 5)
    pen.right(25)
    angle += 6
    if angle > 1400:
        running = False
    screen.ontimer(draw_spiral, 20)

def toggle_animation(x=None, y=None):
    global running
    running = not running
    if running:
        draw_spiral()

square = turtle.Turtle()
square.penup()
square.goto(-330, 180)
square.pendown()
square.color((220, 38, 38), (254, 202, 202))
square.begin_fill()
for _ in range(4):
    square.forward(80)
    square.left(90)
square.end_fill()
square.hideturtle()

screen.onclick(toggle_animation)
screen.onkey(lambda: screen.bye(), "Escape")
screen.listen()

# turn off automatic screen refresh for smoother animation
screen.tracer(0)

def refresh():
    screen.update()
    if screen.window_width() > 0:
        screen.ontimer(refresh, 30)

refresh()

# Start moving turtle with arrow keys
def move_forward():
    pen.forward(20)
    screen.update()

def turn_left():
    pen.left(30)
    screen.update()

def turn_right():
    pen.right(30)
    screen.update()

screen.onkey(move_forward, "Up")
screen.onkey(turn_left, "Left")
screen.onkey(turn_right, "Right")

turtle.done()`
        },
        tip: 'در پروژه‌های Turtle همیشه پنجره را با screen.setup اندازهٔ مشخص بدهید و در پایان turtle.done() بگذارید؛ برای انیمیشن‌های روان از tracer(0) همراه update() یا ontimer استفاده کنید و از حلقهٔ بی‌نهایت بدون شرط پایان پرهیز کنید.'
    },
    {
        id: 'py-turtle-move-turn',
        num: '59',
        title: 'Turtle Move and Turn',
        group: 'Python Turtle',
        summary: 'دستورهای حرکت و چرخش، پایهٔ رسم با Turtle هستند: لاک‌پشت با forward/backward در جهت فعلی جلو یا عقب می‌رود و با left/right حول محل خود می‌چرخد. با goto و setheading می‌توان موقعیت و زاویه را مستقیم تنظیم کرد.',
        points: [
            'حرکت خطی: forward(distance) یا fd(distance) به اندازهٔ d جلو و backward(distance) یا bk(distance) عقب می‌رود؛ مقدار منفی جهت را برعکس می‌کند.',
            'چرخش: left(angle) پادساعتگرد و right(angle) ساعتگرد به اندازهٔ angle درجه می‌چرخد؛ مسیر حرکت بعدی بر اساس جهت جدید است.',
            'حرکت مطلق: goto(x, y) یا setpos(x, y) لاک‌پشت را به مختصات مشخص می‌برد و setheading(angle) یا seth زاویهٔ مطلق را تنظیم می‌کند (۰ شرق، ۹۰ شمال).',
            'خانه و دایره: home() به مبدأ (۰, ۰) با جهت اولیه برمی‌گردد و circle(radius, extent=360, steps=None) دایره یا کمان می‌کشد؛ steps تعداد ضلع‌های چندضلعی تقریبی را تعیین می‌کند.',
            'برای رسم مربع، چهار بار forward و چرخش ۹۰ درجه در حلقه کافی است؛ برای مثلث متساوی‌الاضلاع زاویهٔ بیرونی ۱۲۰ درجه است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['حرکت جلو/عقب', 'forward(d) / backward(d)', 'جهت فعلی لاک‌پشت'],
                ['چرخش نسبی', 'left(a) / right(a)', 'زاویه بر حسب درجه'],
                ['رفتن به نقطه', 'goto(x, y)', 'بدون تغییر جهت'],
                ['تنظیم جهت', 'setheading(a)', '۰ شرق، ۹۰ شمال'],
                ['بازگشت به مرکز', 'home()', 'مبدأ و جهت اولیه'],
                ['کمان/دایره', 'circle(r, extent, steps)', 'r منفی یعنی سمت راست']
            ]
        },
        code: {
            caption: 'رسم مربع، مثلث و دایره با حرکت و چرخش',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
t.speed(5)

# مربع
for _ in range(4):
    t.forward(120)
    t.left(90)

# مثلث متساوی‌الاضلاع
t.penup()
t.goto(-150, 0)
t.pendown()
for _ in range(3):
    t.forward(100)
    t.left(120)

# دایره
t.penup()
t.goto(0, 120)
t.pendown()
t.circle(50)

turtle.done()
`
        },
        extra: {
            caption: 'حرکت مطلق با goto و setheading',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
t.pensize(3)

points = [(-100, 0), (0, 100), (100, 0), (0, -100)]

t.penup()
t.goto(points[0])
t.pendown()
for x, y in points[1:]:
    t.goto(x, y)
t.goto(points[0])

t.penup()
t.goto(0, 0)
t.setheading(45)
t.forward(70)
t.dot(8, "red")

turtle.done()
`
        },
        tip: 'برای رسم چندضلعی منتظم کافی است حلقه‌ای با n تکرار forward و چرخش 360/n بنویسید؛ زاویهٔ چرخش بیرونی است، نه زاویهٔ داخلی.'
    },
    {
        id: 'py-turtle-pen',
        num: '60',
        title: 'Turtle Pen',
        group: 'Python Turtle',
        summary: 'قلم Turtle تعیین می‌کند آیا حرکت لاک‌پشت روی بوم خط می‌کشد یا نه. با penup و pendown می‌توان بین بخش‌های رسم جابه‌جا شد و pensize و pencolor ظاهر خط را کنترل می‌کنند.',
        points: [
            'بالا و پایین بردن قلم: penup() یا pu رسم را متوقف می‌کند و pendown() یا pd آن را دوباره فعال می‌کند؛ برای جابه‌جایی بدون خط، ابتدا penup و پس از goto دوباره pendown بزنید.',
            'ضخامت و وضعیت: pensize(width) یا width(width) ضخامت خط را تعیین می‌کند و isdown() بررسی می‌کند قلم پایین است یا نه.',
            'رنگ قلم: pencolor(color) رنگ خطوط بعدی را عوض می‌کند؛ مقدار می‌تواند نام رنگ، کد هگز یا تاپل RGB باشد.',
            'پنهان و نمایش لاک‌پشت: hideturtle() نشانگر را پنهان می‌کند و showturtle() آن را برمی‌گرداند؛ در رسم‌های نهایی معمولاً نشانگر را پنهان می‌کنید.',
            'برای خط‌چین، در هر تکرار یک خط کوتاه با pendown و یک فاصلهٔ کوتاه با penup و forward رسم کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['قلم بالا', 'penup() / pu()', 'جابه‌جایی بدون رسم'],
                ['قلم پایین', 'pendown() / pd()', 'شروع دوبارهٔ رسم'],
                ['ضخامت', 'pensize(n)', 'ضخامت بر حسب پیکسل'],
                ['وضعیت قلم', 'isdown()', 'True یا False'],
                ['رنگ خط', 'pencolor(\'red\')', 'تغییر رنگ قلم'],
                ['مخفی‌کردن نشانگر', 'hideturtle()', 'نمایش دوباره با showturtle()']
            ]
        },
        code: {
            caption: 'خط‌چین و جابه‌جایی با penup/pendown',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
t.pensize(4)
t.pencolor("#2563eb")

# خط‌چین
for _ in range(6):
    t.forward(35)
    t.penup()
    t.forward(20)
    t.pendown()

# جابه‌جایی بدون رسم
t.penup()
t.goto(-120, -80)
t.pendown()
t.pensize(2)
t.forward(240)

print("Is pen down?", t.isdown())
t.hideturtle()
turtle.done()
`
        },
        extra: {
            caption: 'قلم چندرنگ با تغییر ضخامت',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
for i, color in enumerate(["red", "green", "blue", "purple"]):
    t.penup()
    t.goto(-120, 60 - i * 40)
    t.pendown()
    t.pensize(i + 1)
    t.pencolor(color)
    t.forward(240)

turtle.done()
`
        },
        tip: 'penup را فقط برای مسیر جابه‌جایی استفاده کنید و پس از آن pendown را فراموش نکنید؛ اگر خط‌های اضافی بین شکل‌ها دیدید، اولین علت پایین ماندن قلم است.'
    },
    {
        id: 'py-turtle-position',
        num: '61',
        title: 'Turtle Position',
        group: 'Python Turtle',
        summary: 'برای محاسبات هندسی و رسم دقیق، Turtle توابع خواندن موقعیت و جهت را فراهم می‌کند. pos و xcor/ycor محل فعلی، heading زاویه و distance/towards رابطه با یک نقطه را برمی‌گردانند.',
        points: [
            'خواندن مکان: pos() یا position() جفت (x, y)، xcor() مختصات افقی و ycor() مختصات عمودی را می‌دهند.',
            'خواندن جهت: heading() زاویهٔ فعلی را از ۰ تا ۳۶۰ برمی‌گرداند؛ ۰ به سمت راست، ۹۰ بالا، ۱۸۰ چپ و ۲۷۰ پایین است.',
            'فاصله و جهت به مقصد: distance(x, y) فاصلهٔ مستقیم تا نقطه و towards(x, y) زاویهٔ لازم به سمت آن نقطه را برمی‌گرداند.',
            'تنظیم مطلق: setpos(x, y) یا setposition(x, y) همان goto است و setx(x) یا sety(y) فقط یک مختصات را تغییر می‌دهد.',
            'این توابع برای رسم چندضلعی، محاسبهٔ زاویهٔ چرخش و رسیدن دقیق به نقطهٔ شروع مفیدند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['مکان فعلی', 'pos()', 'تاپل (x, y)'],
                ['مختصات افقی/عمودی', 'xcor() / ycor()', 'عدد اعشاری'],
                ['زاویهٔ فعلی', 'heading()', 'درجه بین ۰ و ۳۶۰'],
                ['فاصله تا نقطه', 'distance(x, y)', 'عدد فاصله'],
                ['زاویه به نقطه', 'towards(x, y)', 'درجه نسبت به جهت فعلی'],
                ['تغییر یک مختصات', 'setx(x) / sety(y)', 'حفظ مختصات دیگر']
            ]
        },
        code: {
            caption: 'استفاده از position، heading و towards',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
t.forward(100)
t.left(90)
t.forward(60)

print("pos:", t.pos())
print("x, y:", t.xcor(), t.ycor())
print("heading:", t.heading())
print("distance to origin:", round(t.distance(0, 0), 2))
print("towards origin:", t.towards(0, 0))

# برگشت دقیق به مبدأ
t.goto(0, 0)
t.setheading(0)
print("back home:", t.position())
turtle.done()
`
        },
        extra: {
            caption: 'رسم مثلث با محاسبهٔ فاصله و جهت',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
points = [(0, 0), (120, 0), (60, 100), (0, 0)]

for x, y in points:
    angle = t.towards(x, y)
    dist = t.distance(x, y)
    t.setheading(angle)
    t.forward(dist)
    print(f"to ({x},{y}) from {t.pos()}")

turtle.done()
`
        },
        tip: 'قبل از هر محاسبهٔ مختصات، colormode را با pencolor اشتباه نگیرید و به یاد داشته باشید که heading بعد از goto تغییر نمی‌کند؛ اگر جهت هم مهم است، setheading را جدا تنظیم کنید.'
    },
    {
        id: 'py-turtle-colors',
        num: '62',
        title: 'Turtle Colors',
        group: 'Python Turtle',
        summary: 'Turtle رنگ قلم و رنگ پرکردن شکل را جداگانه کنترل می‌کند. رنگ‌ها می‌توانند نام استاندارد، کد هگز یا تاپل RGB باشند و با فعال‌کردن colormode می‌توان از اعداد ۰ تا ۲۵۵ استفاده کرد.',
        points: [
            'رنگ قلم: pencolor(color) رنگ خطوط بعدی را مشخص می‌کند؛ pencolor() بدون آرگومان رنگ فعلی را برمی‌گرداند.',
            'رنگ پرکردن: fillcolor(color) رنگ داخل شکل‌هایی که با begin_fill/end_fill رسم می‌شوند را تعیین می‌کند.',
            'تنظیم هم‌زمان: color(pen_color, fill_color) هر دو رنگ را با یک فراخوانی تنظیم می‌کند و color(single) هر دو را یکی می‌کند.',
            'انواع رنگ: نام‌ها مثل "red" یا "teal"، کد هگز مثل "#2563eb" و تاپل RGB مثل (255, 0, 0) پذیرفته می‌شوند؛ برای RGB باید screen.colormode(255) را قبل از استفاده صدا بزنید.',
            'برای پس‌زمینه از screen.bgcolor(color) و برای دیدن رنگ‌های آماده از turtle.colormode و مستندات Tk استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['رنگ قلم', 'pencolor(\'blue\')', 'خطوط بعدی'],
                ['رنگ پر', 'fillcolor(\'yellow\')', 'داخل شکل'],
                ['هر دو رنگ', 'color(\'blue\', \'yellow\')', 'قلم و پر'],
                ['کد هگز', 'color(\'#2563eb\')', 'دقیق‌تر از نام رنگ'],
                ['حالت RGB', 'screen.colormode(255)', 'عدد ۰ تا ۲۵۵'],
                ['رنگ پس‌زمینه', 'screen.bgcolor(\'white\')', 'بوم']
            ]
        },
        code: {
            caption: 'رنگ‌های نام‌دار و هگز روی چند شکل',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
screen.bgcolor("#f8fafc")
t = turtle.Turtle()
t.speed(6)

colors = ["red", "orange", "green", "blue", "purple"]
for i, c in enumerate(colors):
    t.color(c, c)
    t.penup()
    t.goto(-180 + i * 90, 0)
    t.pendown()
    t.begin_fill()
    t.circle(35)
    t.end_fill()

turtle.done()
`
        },
        extra: {
            caption: 'رنگ RGB دلخواه با colormode',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
screen.colormode(255)
t = turtle.Turtle()

t.pencolor((37, 99, 235))
t.fillcolor((219, 234, 254))
t.pensize(3)

t.begin_fill()
for _ in range(4):
    t.forward(100)
    t.left(90)
t.end_fill()

turtle.done()
`
        },
        tip: 'قبل از استفاده از تاپل RGB حتماً screen.colormode(255) را صدا بزنید؛ در غیر این صورت مقادیر ۰ تا ۲۵۵ به‌عنوان بازهٔ ۰ تا ۱ تفسیر می‌شوند و خطای TurtleGraphicsError رخ می‌دهد.'
    },
    {
        id: 'py-turtle-shapes',
        num: '63',
        title: 'Turtle Shapes',
        group: 'Python Turtle',
        summary: 'شکل نشانگر لاک‌پشت روی بوم با shape و اندازه و زاویهٔ آن با shapesize و tilt کنترل می‌شود. با stamp می‌توان شکل فعلی را مانند یک مهر روی بوم ثبت کرد.',
        points: [
            'انتخاب شکل: shape(name) شکل نشانگر را تعیین می‌کند؛ نام‌های رایج "arrow"، "turtle"، "circle"، "square"، "triangle" و "classic" هستند.',
            'اندازه: shapesize(stretch_wid, stretch_len, outline) ابعاد شکل را تغییر می‌دهد؛ stretch_wid و stretch_len ضریب کشیدگی و outline ضخامت دور نشانگر است.',
            'چرخش نشانگر: tilt(angle) نشانگر را حول مرکز می‌چرخاند بدون آنکه جهت حرکت لاک‌پشت را عوض کند؛ از پایتون ۳.۱۳ در دسترس است.',
            'مهرکردن شکل: stamp() شکل فعلی را در موقعیت جاری روی بوم چاپ می‌کند و شناسهٔ عددی برمی‌گرداند که با clearstamp(id) قابل حذف است؛ clearstamps() همهٔ مهرها را پاک می‌کند.',
            'برای رسم نقاط یا الگوهای تکرارشونده، stamp سریع‌تر از رسم دستی شکل است و با hideturtle نشانگر را مخفی نگه دارید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['شکل نشانگر', 'shape(\'turtle\')', 'arrow/turtle/circle/square/triangle/classic'],
                ['اندازه', 'shapesize(2, 3, 1)', 'عرض، طول، ضخامت'],
                ['چرخش نشانگر', 'tilt(45)', 'پایتون ۳.۱۳+'],
                ['مهر شکل', 'stamp()', 'شناسهٔ عددی برمی‌گرداند'],
                ['حذف یک مهر', 'clearstamp(id)', 'با شناسهٔ برگشتی'],
                ['حذف همهٔ مهرها', 'clearstamps()', 'پاک‌کردن بوم از مهرها']
            ]
        },
        code: {
            caption: 'شکل‌های مختلف و مهرکردن روی بوم',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
t.speed(8)

for i, name in enumerate(["arrow", "turtle", "circle", "square", "triangle"]):
    t.penup()
    t.goto(-160 + i * 80, 0)
    t.shape(name)
    t.shapesize(1.5)
    t.stamp()
    t.write(name, align="center", font=("Arial", 9, "normal"))

t.hideturtle()
turtle.done()
`
        },
        extra: {
            caption: 'حذف مهر و رسم الگوی شکل',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
t.shape("circle")
t.shapesize(0.8)
t.pencolor("navy")
t.fillcolor("gold")

ids = []
for i in range(8):
    t.forward(40)
    t.left(45)
    ids.append(t.stamp())

# حذف اولین مهر
t.clearstamp(ids[0])
print("stamps left:", len(ids) - 1)
turtle.done()
`
        },
        tip: 'shape فقط ظاهر نشانگر را تغییر می‌دهد و روی مسیر رسم اثری ندارد؛ در برنامه‌های نهایی معمولاً shape را تنظیم و سپس hideturtle می‌کنید تا تمرکز روی خود شکل باشد.'
    },
    {
        id: 'py-turtle-fill',
        num: '64',
        title: 'Turtle Fill',
        group: 'Python Turtle',
        summary: 'Turtle با begin_fill و end_fill شکل‌های بسته را با رنگ پرکردن پر می‌کند. مسیر بین این دو فراخوانی باید در پایان به نقطهٔ شروع برگردد تا شکل به‌درستی پر شود.',
        points: [
            'شروع و پایان پرکردن: begin_fill() قبل از رسم و end_fill() پس از کامل‌شدن شکل صدا زده می‌شود؛ رنگ داخل با fillcolor پیش از begin_fill تعیین می‌شود.',
            'شرط پرکردن: مسیر باید بسته باشد (نقطهٔ پایان نزدیک نقطهٔ شروع)؛ اگر مسیر باز باشد، پایتون خط وصل‌کنندهٔ فرضی را برای پرکردن در نظر می‌گیرد که ممکن است شکل غیرمنتظره بسازد.',
            'ترتیب رنگ: color(pen, fill) یا pencolor/fillcolor را قبل از begin_fill تنظیم کنید؛ تغییر fillcolor در میانهٔ پرکردن معمولاً روی شکل جاری اثر ندارد.',
            'ترکیب با penup: اگر بین دو بخش شکل جابه‌جا می‌شوید، penup/pendown را درست مدیریت کنید تا خط ناخواسته وارد محدودهٔ پر نشود.',
            'برای ستاره و چندضلعی‌های خودمتقاطع، همین مکانیزم با چرخش‌های خاص و مسیر بسته کار می‌کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['شروع پرکردن', 'begin_fill()', 'قبل از رسم مسیر'],
                ['پایان پرکردن', 'end_fill()', 'پس از بستن مسیر'],
                ['رنگ داخل', 'fillcolor(color)', 'قابل تنظیم با color()'],
                ['ترتیب', 'رنگ -> begin_fill -> رسم -> end_fill', 'رنگ قبل از شروع'],
                ['مسیر بسته', 'بازگشت به نقطهٔ شروع', 'برای شکل تمیز']
            ]
        },
        code: {
            caption: 'مربع و دایرهٔ رنگی با begin_fill/end_fill',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
t.penup()
t.goto(-130, 0)
t.pendown()

# مربع پر
t.color("white", "#2563eb")
t.begin_fill()
for _ in range(4):
    t.forward(90)
    t.left(90)
t.end_fill()

# دایرهٔ پر
t.penup()
t.goto(70, 45)
t.pendown()
t.color("black", "#f59e0b")
t.begin_fill()
t.circle(45)
t.end_fill()

turtle.done()
`
        },
        extra: {
            caption: 'ستارهٔ پنج‌پر توپر',
            lang: 'python',
            source: `import turtle

t = turtle.Turtle()
t.color("darkred", "gold")
t.begin_fill()
for _ in range(5):
    t.forward(160)
    t.right(144)
t.end_fill()

turtle.done()
`
        },
        tip: 'رنگ fillcolor را همیشه قبل از begin_fill تنظیم کنید و پس از end_fill از تودرتویی اشتباه begin_fill/end_fill پرهیز کنید؛ هر begin_fill باید یک end_fill متناظر داشته باشد.'
    },
    {
        id: 'py-turtle-text',
        num: '65',
        title: 'Turtle Text',
        group: 'Python Turtle',
        summary: 'تابع write متن را در موقعیت فعلی لاک‌پشت روی بوم می‌نویسد. با align، font و move می‌توان تراز، قلم و رفتار نشانگر را کنترل کرد و متن را در نقاط دلخواه قرار داد.',
        points: [
            'ساختار: t.write(text, align="center", font=("Arial", 16, "bold")) متن را در محل فعلی می‌نویسد؛ font نام قلم، اندازه و سبک را تعیین می‌کند.',
            'ترازبندی: align می‌تواند "left"، "center" یا "right" باشد؛ با move=True لاک‌پشت به انتهای متن می‌رود و با move=False (پیش‌فرض) ثابت می‌ماند.',
            'رنگ متن: رنگ متن از pencolor فعلی گرفته می‌شود؛ برای رنگ مستقل از خط، pencolor را قبل از write تنظیم کنید.',
            'چندخطی: پایتون در متن write از خط جدید پشتیبانی می‌کند و می‌توان چند خط متن را با \\n در یک فراخوانی نوشت.',
            'برای وسط‌چین کردن عنوان، با penup به مختصات مناسب بروید، متن را با align="center" بنویسید و سپس نشانگر را مخفی کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['نوشتن متن', 'write(\'سلام\')', 'در موقعیت جاری'],
                ['تراز', 'align=\'center\'', 'left/center/right'],
                ['قلم', 'font=(\'Arial\', 16, \'bold\')', 'نام، اندازه، سبک'],
                ['جابه‌جایی پس از متن', 'move=True', 'پیش‌فرض False'],
                ['رنگ متن', 'pencolor(\'navy\')', 'قبل از write'],
                ['متن چندخطی', 'write(\'خط۱\\nخط۲\')', 'پشتیبانی \\n']
            ]
        },
        code: {
            caption: 'نوشتن عنوان و برچسب روی بوم',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
screen.setup(600, 400)
screen.bgcolor("#eff6ff")

t = turtle.Turtle()
t.hideturtle()
t.penup()

# عنوان وسط بالا
t.goto(0, 140)
t.pencolor("#1e3a8a")
t.write("نمودار فروش", align="center", font=("Tahoma", 20, "bold"))

# برچسب‌های پایین نمودار
for x, label in [(-150, "فروردین"), (0, "اردیبهشت"), (150, "خرداد")]:
    t.goto(x, -140)
    t.pencolor("#334155")
    t.write(label, align="center", font=("Tahoma", 12, "normal"))

turtle.done()
`
        },
        extra: {
            caption: 'متن وسط‌چین و چندخطی با محاسبهٔ موقعیت',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
t = turtle.Turtle()
t.hideturtle()
t.penup()

t.goto(0, 20)
t.pencolor("darkgreen")
t.write("Python Turtle\\nمرحلهٔ بعد: رسم شکل", align="center",
        font=("Arial", 16, "bold"))

t.goto(0, -60)
t.pencolor("gray")
t.write("پایان", align="center", font=("Arial", 12, "normal"))

turtle.done()
`
        },
        tip: 'پیش از write حتماً penup کنید تا خط ناخواسته به محل متن کشیده نشود؛ اگر متن دیده نمی‌شود، رنگ pencolor و اندازهٔ font و مختصات بیرون از بوم را بررسی کنید.'
    },
    {
        id: 'py-turtle-events',
        num: '66',
        title: 'Turtle Events',
        group: 'Python Turtle',
        summary: 'Turtle امکان واکنش به رویدادهای ماوس و کیبورد را دارد. با onclick، onkey و onkeypress می‌توان تابعی را هنگام کلیک یا فشار کلید اجرا کرد و onkeypress برای نگه‌داشتن کلید مناسب است.',
        points: [
            'کلیک ماوس: screen.onclick(func) کلیک روی بوم را به تابع func(x, y) می‌دهد و t.onclick(func) کلیک روی خود لاک‌پشت را مدیریت می‌کند.',
            'رویداد کیبورد: screen.onkey(func, "Up") یا screen.onkeypress(func, "space") تابعی را به کلید متصل می‌کند؛ تفاوت onkey این است که فقط یک بار در هر فشار اجرا می‌شود.',
            'فعال‌سازی شنیدن: برای رویدادهای کیبورد باید screen.listen() صدا زده شود تا پنجرهٔ Turtle رویدادها را دریافت کند.',
            'کشیدن و رهاکردن: screen.ondrag(func) و screen.onrelease(func) برای جابه‌جایی با ماوس کاربرد دارند؛ تابع می‌تواند x و y دریافت کند.',
            'مدیریت رویدادها: در توابع رویداد کارهای سنگین انجام ندهید و برای خروج از برنامه از screen.bye() یا بستن پنجره استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['کلیک روی بوم', 'screen.onclick(func)', 'func(x, y)'],
                ['کلیک روی لاک‌پشت', 't.onclick(func)', 'روی خود نشانگر'],
                ['کلید یک‌باره', 'screen.onkey(func, \'Up\')', 'نیازمند listen()'],
                ['نگه‌داشتن کلید', 'screen.onkeypress(func, \'space\')', 'تکرار هنگام نگه‌داشت'],
                ['کشیدن ماوس', 'screen.ondrag(func)', 'x, y'],
                ['فعال‌سازی کیبورد', 'screen.listen()', 'پیش از حلقه/پایان']
            ]
        },
        code: {
            caption: 'کنترل لاک‌پشت با کلیدهای جهت‌دار',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
t = turtle.Turtle()
t.shape("turtle")

def move_forward():
    t.forward(30)

def turn_left():
    t.left(30)

def turn_right():
    t.right(30)

screen.onkey(move_forward, "Up")
screen.onkey(turn_left, "Left")
screen.onkey(turn_right, "Right")
screen.listen()
turtle.done()
`
        },
        extra: {
            caption: 'کلیک برای رفتن به نقطهٔ کلیک‌شده',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
t = turtle.Turtle()
t.shape("turtle")
t.speed(4)

def go_to(x, y):
    t.goto(x, y)
    t.write("*", align="center", font=("Arial", 14, "bold"))

screen.onclick(go_to)
turtle.done()
`
        },
        tip: 'فراخوانی screen.listen() را فراموش نکنید، وگرنه رویدادهای کیبورد هیچ‌وقت اجرا نمی‌شوند؛ برای کلیدهای خاص از نام‌هایی مثل "space"، "Up"، "Down" و "a" استفاده کنید.'
    },
    {
        id: 'py-turtle-animation',
        num: '67',
        title: 'Turtle Animation',
        group: 'Python Turtle',
        summary: 'Turtle با speed سرعت حرکت را کنترل می‌کند و با tracer و update می‌توان رسم انیمیشنی را به‌صورت دستی به‌روزرسانی کرد. تابع ontimer امکان اجرای تابع بعد از تأخیر مشخص را برای انیمیشن‌های زمان‌بندی‌شده می‌دهد.',
        points: [
            'سرعت حرکت: speed(1) تا speed(10) سرعت را تعیین می‌کند و speed(0) سریع‌ترین حالت بدون انیمیشن است.',
            'کنترل به‌روزرسانی: screen.tracer(0) رسم خودکار را خاموش می‌کند؛ پس از تغییرات، screen.update() بوم را به‌روز می‌کند. برای بازگرداندن حالت خودکار tracer(1) را صدا بزنید.',
            'زمان‌بندی: screen.ontimer(func, delay_ms) تابع func را پس از تأخیر (میلی‌ثانیه) اجرا می‌کند و یک شناسه برمی‌گرداند که با screen.cancel قابل لغو است.',
            'انیمیشن پیوسته: تابع انیمیشن موقعیت را کمی تغییر می‌دهد، بوم را update می‌کند و خودش را دوباره با ontimer صدا می‌زند؛ باید شرط پایان داشت تا حلقهٔ بی‌پایان نشود.',
            'پرهیز از حلقهٔ تنگ: در انیمیشن‌های Turtle از حلقهٔ while بدون زمان‌بندی یا sleep طولانی پرهیز کنید تا پنجره پاسخ‌گو بماند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['سرعت', 't.speed(0)', '۰ سریع‌ترین، ۱ تا ۱۰ کند تا سریع'],
                ['خاموش‌کردن رسم خودکار', 'screen.tracer(0)', 'کنترل دستی بوم'],
                ['به‌روزرسانی بوم', 'screen.update()', 'نمایش تغییرات'],
                ['بازگشت خودکار', 'screen.tracer(1)', 'حالت پیش‌فرض'],
                ['زمان‌بندی', 'screen.ontimer(func, 50)', 'تأخیر میلی‌ثانیه'],
                ['انیمیشن پیوسته', 'فراخوانی مجدد ontimer', 'با شرط پایان']
            ]
        },
        code: {
            caption: 'انیمیشن چرخش با tracer و update',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
screen.tracer(0)
t = turtle.Turtle()
t.hideturtle()
t.pensize(2)

for i in range(180):
    t.color(i % 2 and "#2563eb" or "#f59e0b")
    t.forward(120)
    t.left(91)
    screen.update()

screen.tracer(1)
turtle.done()
`
        },
        extra: {
            caption: 'انیمیشن زمان‌بندی‌شده با ontimer',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
screen.tracer(0)
t = turtle.Turtle()
t.shape("turtle")
t.color("darkgreen")

step = [0]

def tick():
    step[0] += 1
    t.forward(4)
    t.left(3)
    screen.update()
    if step[0] < 120:
        screen.ontimer(tick, 30)
    else:
        screen.tracer(1)

screen.ontimer(tick, 100)
turtle.done()
`
        },
        tip: 'برای رسم‌های سنگین یا انیمیشن‌های روان از tracer(0) همراه update استفاده کنید؛ در پایان tracer(1) را برگردانید وگرنه تغییرات بعدی بوم نمایش داده نمی‌شوند.'
    },
    {
        id: 'py-turtle-projects',
        num: '68',
        title: 'Turtle Projects',
        group: 'Python Turtle',
        summary: 'پروژه‌های Turtle با ترکیب حرکت، حلقه، تابع، رنگ و رویداد ساخته می‌شوند. رسم خانه، ستاره، مارپیچ و نقاشی تعاملی نمونه‌های آموزشی خوبی برای تمرین تفکر الگوریتمی هستند.',
        points: [
            'رسم خانه: با حلقهٔ مربع دیوارها را بکشید، سپس به بالای دیوار بروید و مثلث سقف را با سه ضلع و چرخش ۱۲۰ درجه رسم کنید.',
            'مارپیچ رنگی: در حلقه‌ای با طول در حال افزایش و چرخش ثابت (مثلاً ۹۰ درجه) خطوط مارپیچ با رنگ‌های چرخشی بسازید.',
            'ستاره و گل: با چرخش‌های ۱۴۴ درجه ستارهٔ پنج‌پر و با چند حلقهٔ دایره‌ای و چرخش ۷۲ درجه الگوی گل بسازید.',
            'نقاشی تعاملی: با onclick یا onkeypress موقعیت/رنگ/جهت را تغییر دهید و در پایان کلید c را به پاک‌کردن بوم متصل کنید.',
            'برای پروژه‌ها حرکت‌های تکراری را در تابع قرار دهید، پنجره را با setup اندازه‌بندی کنید، عنوان بگذارید و در پایان turtle.done() صدا بزنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['خانه', 'مربع + مثلث', 'حلقه و goto'],
                ['مارپیچ', 'حلقه با طول افزایشی', 'تغییر رنگ در هر گام'],
                ['ستاره', 'چرخش ۱۴۴ درجه', 'ستارهٔ پنج‌پر'],
                ['گل', 'حلقه + circle', 'چرخش ۷۲ درجه'],
                ['تعاملی', 'onclick/onkey', 'تغییر رنگ یا حرکت'],
                ['اتمام', 'turtle.done()', 'باز نگه‌داشتن پنجره']
            ]
        },
        code: {
            caption: 'رسم خانهٔ رنگی با تابع و fillcolor',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
screen.setup(520, 420)
t = turtle.Turtle()
t.speed(6)

def box(x, y, width, height, color):
    t.penup()
    t.goto(x, y)
    t.setheading(0)
    t.fillcolor(color)
    t.begin_fill()
    for _ in range(2):
        t.forward(width)
        t.left(90)
        t.forward(height)
        t.left(90)
    t.end_fill()

# دیوارها
box(-80, -80, 160, 120, "#fde68a")
# سقف
t.penup()
t.goto(-110, 40)
t.setheading(0)
t.fillcolor("#dc2626")
t.begin_fill()
t.goto(0, 130)
t.goto(110, 40)
t.goto(-110, 40)
t.end_fill()
# در
box(-20, -80, 40, 70, "#7c3aed")

t.hideturtle()
turtle.done()
`
        },
        extra: {
            caption: 'مارپیچ رنگی و تعاملی',
            lang: 'python',
            source: `import turtle

screen = turtle.Screen()
screen.bgcolor("black")
t = turtle.Turtle()
t.speed(0)
t.pensize(2)

colors = ["red", "orange", "yellow", "lime", "cyan", "magenta"]
for i in range(120):
    t.pencolor(colors[i % len(colors)])
    t.forward(i * 2)
    t.left(91)

t.penup()
t.goto(0, -200)
t.pendown()
t.pencolor("white")
t.write("Turtle", align="center", font=("Arial", 18, "bold"))
turtle.done()
`
        },
        tip: 'پروژه را با بخش‌های کوچک بسازید و هر بخش را جدا آزمایش کنید؛ از حلقه‌های بی‌پایان و رسم بیش از حد سنگین پرهیز کنید و همیشه پنجره را در پایان با turtle.done() باز نگه دارید.'
    }
);
