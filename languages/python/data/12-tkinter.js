COURSE_LESSONS.push(
    {
        id: 'py-tkinter',
        num: '69',
        title: 'Tkinter Introduction',
        group: 'Python Tkinter',
        summary: 'Tkinter رابط گرافیکی استاندارد پایتون است و با ویجت‌هایی مثل Label، Button، Entry، Listbox، Text و Canvas برنامه‌های دسکتاپ می‌سازد. مدیریت چیدمان، رویدادها، متغیرها، پیام‌ها، منو، تایمر و ویجت‌های ttk بخش‌های اصلی یک برنامهٔ کامل هستند.',
        points: [
            'Tkinter Intro: با import tkinter as tk پنجرهٔ اصلی را با root = tk.Tk() بسازید؛ root.title("...")، root.geometry("500x400") و root.mainloop() برنامه را اجرا و باز نگه می‌دارد. ویجت‌ها فرزند یک والد هستند و پس از ساخت باید با geometry manager چیده شوند.',
            'Tkinter Label: tk.Label(root, text="سلام", font=("Tahoma", 14), fg="#1e293b", bg="white") برای نمایش متن یا تصویر است؛ label.config(text=...) یا textvariable برای به‌روزرسانی پویا به کار می‌رود. justify و anchor برای ترازبندی متن‌اند.',
            'Tkinter Button: tk.Button(root, text="ذخیره", command=save) یا ttk.Button؛ command یک تابع بدون پرانتز می‌گیرد و هنگام کلیک صدا می‌زند. برای پاس دادن آرگومان از lambda: save(value) استفاده کنید؛ state="disabled" دکمه را غیرفعال می‌کند.',
            'Tkinter Entry: tk.Entry(root, textvariable=name_var) برای ورودی تک‌خطی است؛ get() مقدار، insert(0, text) و delete(0, tk.END) تغییر متن، show="*" برای رمز و width طول را تعیین می‌کند. متغیرها با tk.StringVar()/IntVar()/DoubleVar()/BooleanVar() ساخته می‌شوند.',
            'Tkinter Layout: سه مدیر چیدمان اصلی داریم: pack(side="top/left", fill="x/both", expand=True, padx, pady)، grid(row, column, sticky="nsew", padx, pady) و place(x, y, relx, rely, relwidth). در یک والد نمی‌توان pack و grid را با هم ترکیب کرد؛ برای چیدمان‌های پیچیده از Frame و grid استفاده کنید.',
            'Tkinter Events: bind("<Button-1>", handler) کلیک، "<Key>"/"<Return>" کیبورد، "<Double-1>" دابل‌کلیک، "<FocusIn>" و "<Configure>" رویدادها را مدیریت می‌کنند. هندلر یک event با event.widget، event.x/y، event.keysym می‌گیرد؛ bind_all برای رویداد سراسری و unbind برای حذف اتصال است.',
            'Tkinter Check and Radio: tk.Checkbutton(root, text="فعال", variable=flag_var) با BooleanVar یا IntVar وضعیت مستقل را نگه می‌دارد؛ tk.Radiobutton(root, text="کوچک", variable=size_var, value="S") با متغیر مشترک فقط یک گزینه را انتخاب می‌کند. onvalue/offvalue برای Checkbutton قابل تنظیم است.',
            'Tkinter Messagebox: از tkinter import messagebox؛ messagebox.showinfo("عنوان", "پیام")، showwarning، showerror پیام نمایش می‌دهند و askyesno/askokcancel/askquestion مقدار بولی یا رشته برمی‌گردانند. پیام‌ها modal هستند و برنامه تا پاسخ کاربر منتظر می‌ماند.',
            'Tkinter Listbox: tk.Listbox(root, selectmode=tk.SINGLE) یا EXTENDED/MULTIPLE؛ insert(tk.END, item)، get(index)، delete(index) و curselection() برای ایندکس‌های انتخاب‌شده. برای لیست‌های بلند Scrollbar را با yscrollcommand و listbox.config(yscrollcommand=...) و scrollbar.config(command=listbox.yview) وصل کنید.',
            'Tkinter Text: tk.Text(root, height=10, width=50) ویرایشگر چندخطی است؛ insert("1.0", text)، get("1.0", "end-1c")، delete("1.0", tk.END) و tag_add/tag_config برای رنگ و قالب‌بندی. می‌توان ویجت را با state="disabled" فقط‌خواندنی کرد.',
            'Tkinter Canvas: tk.Canvas(root, width=400, height=300, bg="white") بوم رسم است؛ create_line، create_rectangle، create_oval، create_polygon، create_text، create_arc و create_image اشیای گرافیکی می‌سازند. متدهای coords، move، itemconfig و delete برای تغییر و حذف شیء با شناسه (item id) به کار می‌روند.',
            'Tkinter ttk: ماژول tkinter.ttk ویجت‌های تم‌پذیر و بومی‌تر مثل ttk.Button، ttk.Entry، ttk.Combobox، ttk.Progressbar، ttk.Treeview، ttk.Notebook و ttk.Spinbox ارائه می‌دهد. با ttk.Style().theme_use("clam") یا theme_names می‌توان ظاهر را تغییر داد؛ ttk با option های قدیمی tk مثل bg متفاوت است و از style استفاده می‌کند.',
            'Tkinter Menu: menubar = tk.Menu(root) با add_command(label, command)، add_cascade برای زیرمنو و add_separator ساخته می‌شود و root.config(menu=menubar) آن را نصب می‌کند. برای منوی کلیک راست از tk.Menu(root, tearoff=0) و menu.tk_popup(event.x_root, event.y_root) استفاده کنید.',
            'Tkinter Timers: root.after(delay_ms, callback) اجرای تابع را زمان‌بندی می‌کند و after_cancel(id) آن را لغو می‌کند. برای به‌روزرسانی دوره‌ای (ساعت یا وضعیت) تابع باید خودش دوباره after را صدا بزند؛ update_idletasks برای بازترسیم فوری و time.sleep در رابط گرافیکی باعث فریز شدن پنجره می‌شود.',
            'Tkinter Project: یک برنامهٔ دسکتاپ خوب شامل پنجرهٔ اصلی، Frameهای بخش‌بندی‌شده، فرم ورودی، دکمه‌های عملیات، وضعیت‌نما، اعتبارسنجی ورودی، تأیید عملیات حساس، منوی فایل/راهنما و ذخیرهٔ داده است. منطق را در کلاس یا توابع جدا نگه دارید، با grid چیدمان منظم بسازید و از messagebox برای خطا/تأیید استفاده کنید.',
            'Tkinter To-Do List: برای پروژهٔ فهرست کارها از Entry برای نوشتن کار، Listbox برای نمایش، Buttonهای افزودن/حذف/تغییر وضعیت، Checkbutton یا کلید Space برای علامت‌زدن و messagebox.askyesno برای تأیید حذف استفاده کنید. کارها را در قالب لیستی از دیکشنری‌ها ({text, done}) یا فایل ذخیره کنید و لیست نمایش را پس از هر تغییر با delete و insert بازسازی کنید؛ Enter و دابل‌کلیک را هم bind کنید.'
        ],
        table: {
            headers: ['موضوع', 'ویجت/متد', 'نمونه/نکته'],
            rows: [
                ['پنجره', 'tk.Tk()', 'root.title("برنامه") / mainloop()'],
                ['برچسب', 'tk.Label / ttk.Label', 'text, font, fg, textvariable'],
                ['دکمه', 'tk.Button', 'command=save (بدون پرانتز)'],
                ['ورودی', 'tk.Entry', 'get / insert / delete / show="*"'],
                ['متغیر', 'StringVar, IntVar, BooleanVar', 'textvariable / variable'],
                ['چیدمان', 'pack / grid / place', 'pack و grid را با هم ترکیب نکنید'],
                ['رویداد', 'widget.bind(event, handler)', 'event.x, event.keysym'],
                ['چک‌باکس', 'tk.Checkbutton', 'variable=BooleanVar()'],
                ['رادیو', 'tk.Radiobutton', 'variable مشترک + value'],
                ['پیام', 'messagebox', 'showinfo / showerror / askyesno'],
                ['لیست', 'tk.Listbox + Scrollbar', 'insert / delete / curselection'],
                ['متن چندخطی', 'tk.Text', 'get("1.0", "end-1c")'],
                ['بوم', 'tk.Canvas', 'create_line / create_oval / move'],
                ['تم‌پذیر', 'tkinter.ttk', 'Combobox / Treeview / Progressbar / Notebook'],
                ['منو', 'tk.Menu', 'add_command / add_cascade / tk_popup'],
                ['تایمر', 'root.after(ms, func)', 'بازخوانی after برای تکرار'],
                ['پروژه', 'To-Do List', 'ذخیره‌سازی، تأیید حذف، Enter و دابل‌کلیک']
            ]
        },
        code: {
            caption: 'پروژهٔ کامل To-Do List با Tkinter، ذخیره‌سازی و تأیید حذف',
            lang: 'python',
            source: `import json
from pathlib import Path
import tkinter as tk
from tkinter import messagebox

DATA_FILE = Path("todos.json")


class TodoApp:
    def __init__(self, root):
        self.root = root
        self.root.title("فهرست کارها")
        self.root.geometry("460x440")
        self.tasks = self.load_tasks()

        # منوی اصلی
        menubar = tk.Menu(root)
        file_menu = tk.Menu(menubar, tearoff=0)
        file_menu.add_command(label="ذخیره", command=self.save_tasks)
        file_menu.add_separator()
        file_menu.add_command(label="خروج", command=root.destroy)
        menubar.add_cascade(label="فایل", menu=file_menu)
        help_menu = tk.Menu(menubar, tearoff=0)
        help_menu.add_command(
            label="راهنما",
            command=lambda: messagebox.showinfo("راهنما", "کار جدید را بنویسید و Enter بزنید.")
        )
        menubar.add_cascade(label="راهنما", menu=help_menu)
        root.config(menu=menubar)

        # فرم ورودی
        form = tk.Frame(root, padx=12, pady=12)
        form.pack(fill="x")
        tk.Label(form, text="کار جدید:").pack(side="right", padx=(0, 6))
        self.entry = tk.Entry(form)
        self.entry.pack(side="right", fill="x", expand=True)
        self.entry.bind("<Return>", lambda event: self.add_task())
        tk.Button(form, text="افزودن", command=self.add_task).pack(side="left", padx=(8, 0))

        # لیست کارها با اسکرول
        list_frame = tk.Frame(root, padx=12)
        list_frame.pack(fill="both", expand=True)
        scrollbar = tk.Scrollbar(list_frame)
        scrollbar.pack(side="left", fill="y")
        self.listbox = tk.Listbox(
            list_frame, yscrollcommand=scrollbar.set, selectmode=tk.SINGLE,
            font=("Tahoma", 11), activestyle="none"
        )
        self.listbox.pack(side="right", fill="both", expand=True)
        scrollbar.config(command=self.listbox.yview)
        self.listbox.bind("<Double-Button-1>", lambda event: self.toggle_task())

        # دکمه‌های عملیات
        actions = tk.Frame(root, padx=12, pady=10)
        actions.pack(fill="x")
        tk.Button(actions, text="تغییر وضعیت", command=self.toggle_task).pack(side="right")
        tk.Button(actions, text="حذف", command=self.delete_task, fg="#b91c1c").pack(side="right", padx=6)
        self.status = tk.Label(root, text="", anchor="w", relief="sunken", padx=8)
        self.status.pack(fill="x", side="bottom")

        self.refresh()
        self.update_clock()

    def load_tasks(self):
        if DATA_FILE.exists():
            try:
                return json.loads(DATA_FILE.read_text(encoding="utf-8"))
            except (json.JSONDecodeError, OSError):
                messagebox.showwarning("هشدار", "فایل ذخیره‌سازی خوانده نشد؛ لیست خالی شروع می‌شود.")
        return []

    def save_tasks(self):
        try:
            DATA_FILE.write_text(
                json.dumps(self.tasks, ensure_ascii=False, indent=2), encoding="utf-8"
            )
            self.status.config(text="ذخیره شد.")
        except OSError as error:
            messagebox.showerror("خطا", f"ذخیره ناموفق بود: {error}")

    def refresh(self):
        self.listbox.delete(0, tk.END)
        for task in self.tasks:
            mark = "✓" if task["done"] else "○"
            self.listbox.insert(tk.END, f"{mark} {task['text']}")
            if task["done"]:
                self.listbox.itemconfig(tk.END, fg="#64748b")

    def selected_index(self):
        selection = self.listbox.curselection()
        return selection[0] if selection else None

    def add_task(self):
        text = self.entry.get().strip()
        if not text:
            messagebox.showwarning("توجه", "متن کار خالی است.")
            return
        self.tasks.append({"text": text, "done": False})
        self.entry.delete(0, tk.END)
        self.refresh()
        self.save_tasks()

    def toggle_task(self):
        index = self.selected_index()
        if index is None:
            messagebox.showinfo("انتخاب", "ابتدا یک کار را انتخاب کنید.")
            return
        self.tasks[index]["done"] = not self.tasks[index]["done"]
        self.refresh()
        self.listbox.selection_set(index)
        self.save_tasks()

    def delete_task(self):
        index = self.selected_index()
        if index is None:
            messagebox.showinfo("انتخاب", "ابتدا یک کار را انتخاب کنید.")
            return
        if messagebox.askyesno("تأیید حذف", "این کار حذف شود؟"):
            removed = self.tasks.pop(index)
            self.refresh()
            self.save_tasks()
            self.status.config(text=f"حذف شد: {removed['text']}")

    def update_clock(self):
        from datetime import datetime
        now = datetime.now().strftime("%H:%M:%S")
        active = sum(1 for task in self.tasks if not task["done"])
        self.status.config(text=f"کارهای باقی‌مانده: {active}  |  {now}")
        # تایمر برای به‌روزرسانی هر ثانیه دوباره زمان‌بندی می‌شود
        self.root.after(1000, self.update_clock)


if __name__ == "__main__":
    root = tk.Tk()
    app = TodoApp(root)
    root.mainloop()`
        },
        extra: {
            caption: 'ویجت‌های ttk، Checkbutton/Radio، Text، Canvas و رویداد کلیک',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import ttk, messagebox

root = tk.Tk()
root.title("Tkinter Widgets")
root.geometry("560x480")

# --- چیدمان با grid و Frame ---
main = ttk.Frame(root, padding=12)
main.pack(fill="both", expand=True)
main.columnconfigure(0, weight=1)

# --- Checkbutton و Radiobutton ---
options = ttk.LabelFrame(main, text="تنظیمات", padding=10)
options.grid(row=0, column=0, sticky="ew", pady=(0, 10))

notify = tk.BooleanVar(value=True)
manageable = tk.StringVar(value="medium")

ttk.Checkbutton(options, text="اعلان فعال", variable=notify).pack(side="right", padx=10)
for text, value in [("کوچک", "small"), ("متوسط", "medium"), ("بزرگ", "large")]:
    ttk.Radiobutton(options, text=text, variable=manageable, value=value).pack(side="right")

# --- Entry، Combobox و Button ---
form = ttk.LabelFrame(main, text="ثبت سریع", padding=10)
form.grid(row=1, column=0, sticky="ew", pady=(0, 10))
form.columnconfigure(1, weight=1)

ttk.Label(form, text="عنوان:").grid(row=0, column=0, padx=6, pady=4, sticky="e")
title_entry = ttk.Entry(form)
title_entry.grid(row=0, column=1, sticky="ew", pady=4)

ttk.Label(form, text="اولویت:").grid(row=1, column=0, padx=6, pady=4, sticky="e")
priority = ttk.Combobox(form, values=["پایین", "متوسط", "بالا"], state="readonly")
priority.set("متوسط")
priority.grid(row=1, column=1, sticky="ew", pady=4)

# --- Listbox و Scrollbar ---
list_frame = ttk.LabelFrame(main, text="فهرست", padding=10)
list_frame.grid(row=2, column=0, sticky="nsew", pady=(0, 10))
main.rowconfigure(2, weight=1)
center = tk.Frame(list_frame)
center.pack(fill="both", expand=True)
scrollbar = ttk.Scrollbar(center, orient="vertical")
listbox = tk.Listbox(center, height=5, yscrollcommand=scrollbar.set)
scrollbar.config(command=listbox.yview)
scrollbar.pack(side="left", fill="y")
listbox.pack(side="right", fill="both", expand=True)

# --- Text چندخطی ---
text_frame = ttk.LabelFrame(main, text="یادداشت", padding=10)
text_frame.grid(row=3, column=0, sticky="ew", pady=(0, 10))
notes = tk.Text(text_frame, height=3, width=40)
notes.pack(fill="x")
notes.insert("1.0", "یادداشت اولیه")

# --- Canvas برای رسم ---
canvas = tk.Canvas(main, height=90, bg="white", highlightthickness=1)
canvas.grid(row=4, column=0, sticky="ew")
rect = canvas.create_rectangle(20, 20, 120, 70, fill="#93c5fd", outline="#1d4ed8")
canvas.create_oval(160, 20, 220, 80, fill="#fca5a5")
canvas.create_text(320, 45, text="Canvas", font=("Tahoma", 12, "bold"))

def move_rect(event):
    # کلیک روی بوم مستطیل را جابه‌جا می‌کند
    canvas.coords(rect, event.x - 20, event.y - 20, event.x + 80, event.y + 30)

canvas.bind("<Button-1>", move_rect)

# --- دکمه‌ها و پیام‌ها ---
def add_item():
    title = title_entry.get().strip()
    if not title:
        messagebox.showwarning("خطا", "عنوان را وارد کنید.")
        return
    if priority.get() == "بالا":
        title = "! " + title
    listbox.insert(tk.END, f"{title} | {priority.get()}")
    title_entry.delete(0, tk.END)
    notes.insert(tk.END, "\\n" + title)

def remove_item():
    selected = listbox.curselection()
    if not selected:
        messagebox.showinfo("پیام", "موردی انتخاب نشده است.")
        return
    if messagebox.askyesno("حذف", "مورد انتخاب‌شده حذف شود؟"):
        listbox.delete(selected[0])

buttons = ttk.Frame(main)
buttons.grid(row=5, column=0, sticky="ew", pady=(10, 0))
ttk.Button(buttons, text="افزودن", command=add_item).pack(side="right")
ttk.Button(buttons, text="حذف", command=remove_item).pack(side="right", padx=6)
ttk.Button(buttons, text="خروج", command=root.destroy).pack(side="left")

# --- منوی کلیک راست ---
context_menu = tk.Menu(root, tearoff=0)
context_menu.add_command(label="پاک کردن یادداشت", command=lambda: notes.delete("1.0", tk.END))
context_menu.add_separator()
context_menu.add_command(label="خروج", command=root.destroy)

root.bind("<Button-3>", lambda event: context_menu.tk_popup(event.x_root, event.y_root))

title_entry.focus_set()
root.mainloop()`
        },
        tip: 'برای برنامه‌های واقعی منطق داده را از ویجت‌ها جدا کنید، از grid در Frameهای جداگانه استفاده کنید و کارهای طولانی را با after یا thread جدا انجام دهید تا mainloop فریز نشود؛ پیش از حذف یا خروج، داده را ذخیره و از کاربر تأیید بگیرید.'
    },
    {
        id: 'py-tkinter-label',
        num: '70',
        title: 'Tkinter Label',
        group: 'Python Tkinter',
        summary: 'ویجت Label برای نمایش متن، عدد یا تصویر در پنجرهٔ Tkinter استفاده می‌شود. با font، fg، bg و textvariable می‌توان ظاهر و مقدار آن را به‌صورت پویا کنترل کرد.',
        points: [
            'ساخت برچسب: tk.Label(root, text="سلام") یا ttk.Label(root, text="سلام")؛ ویجت باید با pack/grid/place در پنجره چیده شود.',
            'ظاهر: font=("Tahoma", 14, "bold")، fg رنگ متن، bg رنگ پس‌زمینه، relief و padx/pady برای کادر و فاصلهٔ داخلی.',
            'به‌روزرسانی پویا: label.config(text="مقدار جدید") یا اتصال textvariable=tk.StringVar() و تغییر مقدار متغیر، متن را بدون ساخت دوبارهٔ ویجت عوض می‌کند.',
            'ترازبندی: anchor برای جای‌گیری متن در فضای ویجت (n/s/e/w/center) و justify برای تراز چندخطی (left/right/center) است.',
            'برای تصویر، image=photo_object را نگه دارید (ارجاع تصویر را از بین نبرید) و compound برای ترکیب متن و تصویر استفاده می‌شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساخت', 'tk.Label(root, text=\'سلام\')', 'یا ttk.Label'],
                ['فونت', 'font=(\'Tahoma\', 14, \'bold\')', 'نام، اندازه، سبک'],
                ['رنگ متن', 'fg=\'#1e293b\'', 'پس‌زمینه با bg'],
                ['متن پویا', 'textvariable=var', 'StringVar'],
                ['تغییر متن', 'label.config(text=\'جدید\')', 'بدون ساخت مجدد'],
                ['تراز', 'anchor=\'w\' / justify=\'center\'', 'ناحیه و چندخطی']
            ]
        },
        code: {
            caption: 'برچسب استاتیک و پویا با StringVar',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("برچسب‌ها")
root.geometry("360x200")

title = tk.Label(
    root,
    text="سلام، پایتون!",
    font=("Tahoma", 16, "bold"),
    fg="#1e3a8a",
)
title.pack(pady=12)

status_var = tk.StringVar(value="وضعیت: آماده")
status = tk.Label(root, textvariable=status_var, bg="#e0f2fe")
status.pack(pady=5)

def toggle():
    status_var.set("وضعیت: در حال اجرا")

tk.Button(root, text="تغییر وضعیت", command=toggle).pack(pady=10)
root.mainloop()
`
        },
        extra: {
            caption: 'برچسب چندخطی و ترازبندی',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("متن چندخطی")

text = "خط اول\\nخط دوم\\nخط سوم"
label = tk.Label(
    root,
    text=text,
    font=("Tahoma", 12),
    justify="right",
    anchor="e",
    width=24,
    height=4,
    relief="ridge",
    padx=10,
    pady=10,
)
label.pack(padx=20, pady=20)
root.mainloop()
`
        },
        tip: 'برای متن‌هایی که مکرر تغییر می‌کنند از StringVar و textvariable استفاده کنید؛ تغییر مستقیم text= در حلقه‌ها ساده است اما برای اتصال به منطق برنامه متغیر خواناتر است.'
    },
    {
        id: 'py-tkinter-button',
        num: '71',
        title: 'Tkinter Button',
        group: 'Python Tkinter',
        summary: 'دکمه در Tkinter اجرای یک تابع را به کلیک کاربر متصل می‌کند. با command تابع بدون پرانتز پاس داده می‌شود، با lambda می‌توان آرگومان فرستاد و با state می‌توان دکمه را غیرفعال کرد.',
        points: [
            'ساخت دکمه: tk.Button(root, text="ذخیره", command=save) یا ttk.Button؛ هر دو رابط مشابهی دارند و command هنگام کلیک صدا زده می‌شود.',
            'پاس دادن آرگومان: اگر تابع آرگومان می‌گیرد از lambda: save(value) استفاده کنید؛ command=save(value) تابع را همین حالا اجرا می‌کند و نتیجهٔ آن را می‌دهد که اشتباه است.',
            'غیرفعال و فعال کردن: button.config(state="disabled") جلوی کلیک را می‌گیرد و state="normal" دوباره فعال می‌کند؛ در برنامه‌های واقعی هنگام پردازش طولانی دکمه را غیرفعال کنید.',
            'ظاهر: text، width، padx/pady، font، fg، bg و relief؛ در ttk از style و option هایی مثل padding استفاده می‌شود.',
            'چند دکمه را می‌توان در Frame با pack(side=...) یا grid چید و برای دکمهٔ پیش‌فرض از default="active" استفاده کرد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساخت', 'tk.Button(root, text=\'ذخیره\', command=save)', 'command بدون پرانتز'],
                ['آرگومان‌دار', 'command=lambda: save(user_id)', 'بستن مقدار'],
                ['غیرفعال', 'btn.config(state=\'disabled\')', 'فعال‌سازی با normal'],
                ['ظاهر', 'font, padx, pady, bg', 'در ttk با style'],
                ['دکمهٔ پیش‌فرض', 'default=\'active\'', 'با Enter اجرا می‌شود'],
                ['چیدمان', 'btn.pack() / grid()', 'داخل Frame']
            ]
        },
        code: {
            caption: 'دکمه‌های افزایش/کاهش با به‌روزرسانی برچسب',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("شمارنده")
root.geometry("300x180")

count = tk.IntVar(value=0)
label = tk.Label(root, textvariable=count, font=("Tahoma", 20, "bold"))
label.pack(pady=10)

def change(delta):
    count.set(count.get() + delta)

frame = tk.Frame(root)
frame.pack(pady=10)
tk.Button(frame, text="−", width=6, command=lambda: change(-1)).pack(side="left", padx=5)
tk.Button(frame, text="+", width=6, command=lambda: change(1)).pack(side="left", padx=5)

root.mainloop()
`
        },
        extra: {
            caption: 'غیرفعال‌کردن دکمه هنگام پردازش',
            lang: 'python',
            source: `import tkinter as tk
import time

root = tk.Tk()

def process():
    btn.config(state="disabled", text="در حال پردازش...")
    root.update_idletasks()
    time.sleep(0.8)
    btn.config(state="normal", text="اجرا")

btn = tk.Button(root, text="اجرا", command=process, padx=20, pady=8)
btn.pack(padx=20, pady=20)
root.mainloop()
`
        },
        tip: 'هرگز command=func() ننویسید؛ پرانتز باعث اجرای فوری تابع در زمان ساخت دکمه می‌شود. برای کارهای طولانی از thread یا root.after استفاده کنید تا پنجره فریز نشود.'
    },
    {
        id: 'py-tkinter-entry',
        num: '72',
        title: 'Tkinter Entry',
        group: 'Python Tkinter',
        summary: 'Entry ویجت ورودی تک‌خطی Tkinter است که برای نام، رمز، عدد و جستجو به کار می‌رود. با get و insert و delete می‌توان مقدار را خواند یا تغییر داد و با StringVar آن را به منطق برنامه متصل کرد.',
        points: [
            'ساخت و خواندن: entry = tk.Entry(root) و مقدار آن با entry.get() خوانده می‌شود؛ مقدار همیشه رشته است و برای عدد باید با int() یا float() تبدیل شود.',
            'نوشتن و پاک‌کردن: entry.insert(0, "متن") متن را در ابتدا درج می‌کند و entry.delete(0, tk.END) کل محتوا را پاک می‌کند.',
            'متغیر: textvariable=tk.StringVar() مقدار را در متغیر نگه می‌دارد و با name_var.get()/set() قابل خواندن و تغییر است؛ IntVar و DoubleVar برای ورودی عددی با تبدیل خودکار هستند.',
            'رمز عبور: show="*" کاراکترها را پنهان می‌کند؛ برای رمز از show="•" نیز می‌توان استفاده کرد.',
            'اعتبارسنجی: validate="key" همراه validatecommand یا بررسی مقدار پس از کلیک دکمه؛ برای فرم‌های واقعی همیشه ورودی را قبل از استفاده اعتبارسنجی کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساخت', 'tk.Entry(root, width=25)', 'ورودی تک‌خطی'],
                ['خواندن', 'entry.get()', 'خروجی رشته'],
                ['درج', 'entry.insert(0, \'متن\')', 'در ابتدا'],
                ['پاک‌کردن', 'entry.delete(0, tk.END)', 'کل محتوا'],
                ['رمز', 'show=\'*\'', 'پنهان‌کردن کاراکترها'],
                ['متغیر', 'textvariable=tk.StringVar()', 'get/set']
            ]
        },
        code: {
            caption: 'فرم ورودی با Entry و متغیرها',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("فرم ثبت‌نام")
root.geometry("340x220")

name_var = tk.StringVar()
age_var = tk.IntVar(value=18)

tk.Label(root, text="نام:").grid(row=0, column=0, padx=10, pady=8, sticky="e")
name_entry = tk.Entry(root, textvariable=name_var, width=24)
name_entry.grid(row=0, column=1, padx=10, pady=8)

tk.Label(root, text="سن:").grid(row=1, column=0, padx=10, pady=8, sticky="e")
tk.Entry(root, textvariable=age_var, width=24).grid(row=1, column=1, padx=10, pady=8)

result = tk.Label(root, text="", fg="darkgreen")
result.grid(row=3, column=0, columnspan=2, pady=8)

def submit():
    name = name_var.get().strip()
    if not name:
        result.config(text="نام را وارد کنید", fg="red")
        return
    result.config(text=f"سلام {name} ({age_var.get()} سال)", fg="darkgreen")

tk.Button(root, text="ثبت", command=submit).grid(row=2, column=0, columnspan=2, pady=6)
root.mainloop()
`
        },
        extra: {
            caption: 'ورودی رمز و پاک‌کردن فیلد',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("ورود")

password = tk.Entry(root, show="*", width=24)
password.pack(padx=16, pady=(16, 6))

def clear():
    password.delete(0, tk.END)
    password.focus_set()

tk.Button(root, text="پاک‌کردن", command=clear).pack(pady=8)
root.mainloop()
`
        },
        tip: 'مقدار Entry همیشه رشته است؛ قبل از عملیات عددی تبدیل و مدیریت ValueError را فراموش نکنید و برای جلوگیری از ورودی خالی از strip() استفاده کنید.'
    },
    {
        id: 'py-tkinter-layout',
        num: '73',
        title: 'Tkinter Layout',
        group: 'Python Tkinter',
        summary: 'Tkinter سه مدیر چیدمان اصلی دارد: pack، grid و place. انتخاب درست چیدمان، ظاهر منظم و واکنش مناسب پنجره هنگام تغییر اندازه را تضمین می‌کند؛ Frameها برای گروه‌بندی ویجت‌ها به کار می‌روند.',
        points: [
            'pack: ویجت‌ها را به ترتیب در بالا/پایین/چپ/راست می‌چیند؛ side، fill="x" یا "both"، expand=True و padx/pady برای کنترل فاصله و کشیده‌شدن استفاده می‌شوند.',
            'grid: جدول سطر و ستون می‌سازد؛ row، column، sticky (n/s/e/w)، padx/pady، columnspan و rowspan برای جای‌گیری دقیق‌تر به کار می‌روند.',
            'place: مختصات مطلق یا نسبی می‌گذارد؛ x، y، relx، rely، width و relwidth برای چیدمان‌های خاص مفید است اما در برابر تغییر اندازه کمتر انعطاف‌پذیر است.',
            'قاعدهٔ ترکیب: در یک والد (مثلاً root) نمی‌توان pack و grid را با هم ترکیب کرد؛ برای چیدمان ترکیبی، بخش‌ها را در Frameهای جداگانه بگذارید و هر Frame را جدا مدیریت کنید.',
            'پاسخ‌گویی: با grid_columnconfigure/rowconfigure و weight می‌توان ستون‌ها را کشسان کرد؛ برای فرم‌ها grid معمولاً منظم‌ترین انتخاب است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['pack', 'widget.pack(side=\'top\', fill=\'x\')', 'چیدمان خطی'],
                ['grid', 'widget.grid(row=1, column=2, sticky=\'ew\')', 'چیدمان جدولی'],
                ['place', 'widget.place(x=10, y=20)', 'مختصات مطلق/نسبی'],
                ['کشیده‌شدن', 'expand=True / fill=\'both\'', 'در pack'],
                ['ادغام خانه', 'columnspan=2 / rowspan=2', 'در grid'],
                ['Frame', 'tk.Frame(root)', 'گروه‌بندی و چیدمان ترکیبی']
            ]
        },
        code: {
            caption: 'فرم منظم با grid و Frame',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("چیدمان grid")
root.geometry("380x220")

form = tk.Frame(root, padx=12, pady=12)
form.pack(fill="both", expand=True)

tk.Label(form, text="نام:").grid(row=0, column=0, sticky="e", padx=6, pady=6)
tk.Entry(form).grid(row=0, column=1, sticky="ew", padx=6, pady=6)

tk.Label(form, text="ایمیل:").grid(row=1, column=0, sticky="e", padx=6, pady=6)
tk.Entry(form).grid(row=1, column=1, sticky="ew", padx=6, pady=6)

tk.Button(form, text="ذخیره").grid(row=2, column=0, columnspan=2, pady=10)
form.grid_columnconfigure(1, weight=1)

root.mainloop()
`
        },
        extra: {
            caption: 'ترکیب pack و grid با Frameهای جدا',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("ترکیب چیدمان")
root.geometry("420x220")

header = tk.Frame(root, bg="#dbeafe")
header.pack(fill="x")
tk.Label(header, text="عنوان برنامه", bg="#dbeafe", font=("Tahoma", 14, "bold")).pack(pady=8)

body = tk.Frame(root, padx=10, pady=10)
body.pack(fill="both", expand=True)

tk.Label(body, text="نام کاربری:").grid(row=0, column=0, sticky="e", padx=4, pady=4)
tk.Entry(body).grid(row=0, column=1, padx=4, pady=4)

tk.Button(body, text="ورود").grid(row=1, column=0, columnspan=2, pady=8)
root.mainloop()
`
        },
        tip: 'در یک والد هم‌زمان از pack و grid استفاده نکنید (TclError می‌دهد)؛ هر بخش را داخل Frame خودش بگذارید و برای فرم‌ها grid و برای نوارهای ساده pack را ترجیح دهید.'
    },
    {
        id: 'py-tkinter-events',
        num: '74',
        title: 'Tkinter Events',
        group: 'Python Tkinter',
        summary: 'Tkinter با bind رویدادهای ماوس و کیبورد را به تابع هندلر وصل می‌کند. هندلر رویداد یک شیء event با اطلاعات ویجت، مکان و کلید دریافت می‌کند و برای تعامل‌های پویا ضروری است.',
        points: [
            'اتصال رویداد: widget.bind("<Button-1>", handler) برای کلیک چپ، "<Double-1>" برای دابل‌کلیک، "<Key>" برای کلید و "<Return>" برای Enter.',
            'شیء event: event.widget ویجت هدف، event.x و event.y مختصات نسبی، event.x_root/y_root مختصات صفحه و event.keysym نام کلید را می‌دهد.',
            'کیبورد: bind("<Key>", ...) هر کلید، bind("<Return>", ...) Enter و bind("<Control-s>", ...) ترکیب Ctrl+S را می‌گیرد؛ برای جلوگیری از ادامهٔ پردازش می‌توان return "break" داد.',
            'دیگر رویدادها: "<FocusIn>"، "<FocusOut>"، "<Configure>" (تغییر اندازه)، "<MouseWheel>" (ویندوز) و "<Motion>" (حرکت ماوس) پرکاربردند.',
            'حذف اتصال: unbind(event) یا unbind_all() در تسک‌منیجرها؛ bind_all برای شنیدن رویداد در کل برنامه استفاده می‌شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['کلیک چپ', '<Button-1>', 'handler(event)'],
                ['دابل‌کلیک', '<Double-1>', 'دو کلیک سریع'],
                ['کلید', '<Key>', 'event.keysym / event.char'],
                ['Enter', '<Return>', 'ارسال فرم'],
                ['ترکیب کلید', '<Control-s>', 'Ctrl+S'],
                ['تغییر اندازه', '<Configure>', 'event.width / height']
            ]
        },
        code: {
            caption: 'اتصال کلیک دکمه و کلید Enter به تابع',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("رویدادها")
root.geometry("320x160")

entry = tk.Entry(root, width=24, font=("Tahoma", 12))
entry.pack(padx=16, pady=(16, 6))
entry.focus_set()

log = tk.Label(root, text="چیزی تایپ کنید و Enter بزنید")
log.pack(pady=6)

def on_submit(event=None):
    text = entry.get().strip()
    log.config(text=f"ثبت شد: {text}" if text else "ورودی خالی است")
    entry.delete(0, tk.END)

entry.bind("<Return>", on_submit)
tk.Button(root, text="ثبت", command=on_submit).pack(pady=8)
root.mainloop()
`
        },
        extra: {
            caption: 'کلیک روی Canvas و نمایش مختصات',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("مختصات کلیک")

canvas = tk.Canvas(root, width=360, height=200, bg="white")
canvas.pack(padx=10, pady=10)

label = tk.Label(root, text="روی بوم کلیک کنید")
label.pack()

def on_click(event):
    label.config(text=f"کلیک در x={event.x}, y={event.y}")
    canvas.create_oval(event.x-4, event.y-4, event.x+4, event.y+4,
                       fill="red", outline="")

canvas.bind("<Button-1>", on_click)
root.mainloop()
`
        },
        tip: 'هندلر bind همیشه یک آرگومان event می‌گیرد؛ اگر همان تابع را به command دکمه می‌دهید، آن را def handler(event=None) تعریف کنید تا هنگام کلیک دکمه خطای TypeError رخ ندهد.'
    },
    {
        id: 'py-tkinter-check-radio',
        num: '75',
        title: 'Tkinter Check and Radio',
        group: 'Python Tkinter',
        summary: 'Checkbutton برای انتخاب مستقل چند گزینه و Radiobutton برای انتخاب فقط یک گزینه از چند گزینه به کار می‌رود. هر دو با متغیرهای Tkinter (BooleanVar/IntVar/StringVar) وضعیت خود را نگه می‌دارند.',
        points: [
            'Checkbutton: tk.Checkbutton(root, text="فعال", variable=flag_var) با flag_var = tk.BooleanVar() وضعیت روشن/خاموش را نگه می‌دارد؛ با onvalue/offvalue می‌توان مقدارهای غیربولی تعیین کرد.',
            'Radiobutton: چند tk.Radiobutton با variable مشترک و value متفاوت ساخته می‌شوند؛ فقط یکی از آن‌ها در هر لحظه انتخاب می‌شود: value="S"، "M"، "L".',
            'ویژگی مشترک: command تابعی را هنگام تغییر انتخاب صدا می‌زند؛ برای خواندن مقدار در هر زمان از var.get() استفاده کنید.',
            'چیدمان: در فرم‌ها معمولاً چند Checkbutton را در یک Frame با pack(anchor="w") یا grid زیر هم می‌چینند و Radiobuttonها را در Frame جداگانه با label گروه‌بندی می‌کنند.',
            'برای مقدار پیش‌فرض، در زمان ساخت متغیر را مقداردهی کنید: tk.BooleanVar(value=True) یا tk.StringVar(value="M").'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['چک‌باکس', 'tk.Checkbutton(root, text=..., variable=v)', 'انتخاب مستقل'],
                ['متغیر چک‌باکس', 'tk.BooleanVar(value=False)', 'True/False'],
                ['مقادیر دلخواه', 'onvalue=\'yes\', offvalue=\'no\'', 'با StringVar'],
                ['رادیو', 'tk.Radiobutton(root, variable=v, value=\'S\')', 'یک variable مشترک'],
                ['خواندن', 'v.get()', 'مقدار فعلی'],
                ['واکنش', 'command=update_summary', 'هنگام تغییر']
            ]
        },
        code: {
            caption: 'انتخاب گزینه‌های مستقل و گروهی در یک فرم',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("گزینه‌ها")
root.geometry("360x260")

newsletter = tk.BooleanVar(value=False)
notifications = tk.BooleanVar(value=True)
size = tk.StringVar(value="M")

frame = tk.Frame(root, padx=12, pady=12)
frame.pack(fill="both", expand=True)

tk.Label(frame, text="علاقه‌مندی‌ها:", font=("Tahoma", 11, "bold")).grid(
    row=0, column=0, columnspan=2, sticky="w", pady=(0, 6))
tk.Checkbutton(frame, text="خبرنامه", variable=newsletter).grid(
    row=1, column=0, columnspan=2, sticky="w")
tk.Checkbutton(frame, text="اعلان‌ها", variable=notifications).grid(
    row=2, column=0, columnspan=2, sticky="w")

tk.Label(frame, text="اندازه:", font=("Tahoma", 11, "bold")).grid(
    row=3, column=0, sticky="w", pady=(12, 4))
size_frame = tk.Frame(frame)
size_frame.grid(row=4, column=0, columnspan=2, sticky="w")
for option in ["S", "M", "L"]:
    tk.Radiobutton(size_frame, text=option, variable=size, value=option).pack(side="left", padx=4)

summary = tk.Label(frame, text="")
summary.grid(row=6, column=0, columnspan=2, pady=10, sticky="w")

def update_summary():
    summary.config(text=f"خبرنامه={newsletter.get()} | اعلان={notifications.get()} | سایز={size.get()}")

tk.Button(frame, text="نمایش انتخاب‌ها", command=update_summary).grid(
    row=5, column=0, columnspan=2, pady=6)
root.mainloop()
`
        },
        extra: {
            caption: 'مقدار پیش‌فرض و offvalue/onvalue دلخواه',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("وضعیت")

status = tk.StringVar(value="off")
tk.Checkbutton(root, text="فعال‌سازی", variable=status,
               onvalue="on", offvalue="off").pack(padx=14, pady=10)

def check():
    print("status =", status.get())

tk.Button(root, text="بررسی", command=check).pack(pady=6)
root.mainloop()
`
        },
        tip: 'برای Radiobuttonها همیشه یک متغیر مشترک و valueهای یکتا بدهید و مقدار پیش‌فرض را تنظیم کنید؛ در غیر این صورت گزینه‌ها با هم هماهنگ نمی‌شوند یا هیچ‌کدام انتخاب‌شده نیست.'
    },
    {
        id: 'py-tkinter-messagebox',
        num: '76',
        title: 'Tkinter Messagebox',
        group: 'Python Tkinter',
        summary: 'ماژول messagebox در Tkinter برای نمایش پیام‌های اطلاع‌رسانی، هشدار، خطا و گرفتن تأیید از کاربر استفاده می‌شود. این پنجره‌ها modal هستند و تا پاسخ کاربر، ادامهٔ برنامه را متوقف می‌کنند.',
        points: [
            'اطلاع‌رسانی: messagebox.showinfo("عنوان", "پیام") پیام اطلاعاتی، showwarning هشدار و showerror خطا را با آیکون مربوطه نمایش می‌دهند؛ messagebox.showinfo مقدار رشتهٔ "ok" برمی‌گرداند.',
            'گرفتن تأیید: askyesno("عنوان", "آیا مطمئنید؟") مقدار True/False و askokcancel مقدار True/False برمی‌گرداند؛ askquestion مقدار رشتهٔ "yes" یا "no" می‌دهد.',
            'انتخاب خیر/بله/لغو: askyesnocancel سه حالت دارد (True، False، None) و برای عملیات ذخیرهٔ تغییرات مناسب است.',
            'ورودی ساده: simpledialog.askstring/askinteger/askfloat ورودی محدود می‌گیرند؛ messagebox خودش ورودی متنی نمی‌گیرد.',
            'بهترین کاربرد: نمایش خطا در except، تأیید حذف یا خروج، و اطلاع موفقیت پس از ذخیره؛ پیام را کوتاه و قابل فهم بنویسید و جزئیات فنی را در لاگ نگه دارید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['اطلاع‌رسانی', 'showinfo(title, message)', 'پیام اطلاعاتی'],
                ['هشدار', 'showwarning(title, message)', 'آیکون هشدار'],
                ['خطا', 'showerror(title, message)', 'آیکون خطا'],
                ['تأیید بله/خیر', 'askyesno(title, message)', 'True/False'],
                ['سه‌گزینه‌ای', 'askyesnocancel(...)', 'True/False/None'],
                ['ورودی ساده', 'simpledialog.askstring(...)', 'از simpledialog']
            ]
        },
        code: {
            caption: 'تأیید حذف و نمایش خطا با messagebox',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("پیام‌ها")
root.geometry("340x180")

items = ["خرید نان", "تماس با پزشک", "ارسال ایمیل"]
listbox = tk.Listbox(root, height=4)
listbox.pack(fill="x", padx=16, pady=12)
for item in items:
    listbox.insert(tk.END, item)

def delete_selected():
    index = listbox.curselection()
    if not index:
        messagebox.showwarning("انتخاب نشده", "ابتدا یک مورد را انتخاب کنید.")
        return
    if messagebox.askyesno("تأیید حذف", "آیا از حذف این مورد مطمئنید؟"):
        listbox.delete(index[0])
        messagebox.showinfo("انجام شد", "مورد حذف شد.")

tk.Button(root, text="حذف انتخاب", command=delete_selected).pack(pady=6)

try:
    # خط عمدی برای نمایش نمونهٔ خطا
    int("متن")
except ValueError as error:
    messagebox.showerror("خطای ورودی", f"مقدار نامعتبر است:\\n{error}")

root.mainloop()
`
        },
        extra: {
            caption: 'سه‌گزینه‌ای برای خروج با ذخیرهٔ تغییرات',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("خروج")
root.geometry("320x140")

def close_app():
    answer = messagebox.askyesnocancel(
        "خروج",
        "تغییرات ذخیره شود؟\\nبله = ذخیره، خیر = خروج بدون ذخیره، لغو = بازگشت",
    )
    if answer is None:
        return
    if answer:
        print("saving...")
    root.destroy()

tk.Button(root, text="خروج", command=close_app).pack(pady=24)
root.mainloop()
`
        },
        tip: 'قبل از حذف یا خروج تأیید بگیرید و پیام خطا را بدون افشای جزئیات حساس نمایش دهید؛ برای بررسی نتیجهٔ askyesno/askokcancel از if استفاده کنید و askquestion را به خاطر خروجی رشته‌ای‌اش با askyesno اشتباه نگیرید.'
    },
    {
        id: 'py-tkinter-listbox',
        num: '77',
        title: 'Tkinter Listbox',
        group: 'Python Tkinter',
        summary: 'Listbox فهرستی از گزینه‌ها را برای انتخاب نمایش می‌دهد. با insert، delete و curselection می‌توان آیتم‌ها را مدیریت کرد و برای فهرست‌های بلند Scrollbar را به آن متصل می‌کنیم.',
        points: [
            'ساخت و انتخاب: tk.Listbox(root, selectmode=tk.SINGLE) یا tk.EXTENDED/MULTIPLE؛ SINGLE فقط یک مورد، EXTENDED چند مورد محدوده‌ای و MULTIPLE چند مورد مستقل را انتخاب می‌کند.',
            'مدیریت آیتم‌ها: insert(tk.END, item) افزودن، delete(index) حذف یک مورد، delete(0, tk.END) پاک‌سازی کامل و get(index) خواندن متن مورد.',
            'خواندن انتخاب: curselection() تاپلی از ایندکس‌های انتخاب‌شده را برمی‌گرداند؛ اگر چیزی انتخاب نشده باشد تاپل خالی است، پس قبل از index[0] بررسی کنید.',
            'اسکرول: scrollbar = tk.Scrollbar(root, orient="vertical", command=listbox.yview) و listbox.config(yscrollcommand=scrollbar.set)؛ برای چیدمان از pack(side="right", fill="y") کنار Listbox استفاده کنید.',
            'اتصال رویداد: <<ListboxSelect>> هنگام تغییر انتخاب اجرا می‌شود و می‌توان با آن جزئیات مورد را نمایش داد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساخت', 'tk.Listbox(root, selectmode=tk.SINGLE)', 'یا EXTENDED'],
                ['افزودن', 'listbox.insert(tk.END, item)', 'در انتهای فهرست'],
                ['حذف', 'listbox.delete(index)', 'یا (0, tk.END)'],
                ['خواندن مورد', 'listbox.get(index)', 'متن آیتم'],
                ['انتخاب‌ها', 'listbox.curselection()', 'تاپل ایندکس‌ها'],
                ['اسکرول', 'Scrollbar + yview/yscrollcommand', 'لیست‌های بلند']
            ]
        },
        code: {
            caption: 'مدیریت فهرست با انتخاب و حذف',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("فهرست کارها")
root.geometry("360x280")

entry = tk.Entry(root, width=28)
entry.pack(padx=12, pady=(12, 6))

frame = tk.Frame(root)
frame.pack(fill="both", expand=True, padx=12)

scroll = tk.Scrollbar(frame, orient="vertical")
listbox = tk.Listbox(frame, selectmode=tk.SINGLE, yscrollcommand=scroll.set, height=8)
scroll.config(command=listbox.yview)
scroll.pack(side="right", fill="y")
listbox.pack(side="left", fill="both", expand=True)

def add_item(event=None):
    text = entry.get().strip()
    if text:
        listbox.insert(tk.END, text)
        entry.delete(0, tk.END)

def remove_item():
    selected = listbox.curselection()
    if not selected:
        messagebox.showwarning("انتخاب", "یک مورد انتخاب کنید")
        return
    listbox.delete(selected[0])

entry.bind("<Return>", add_item)
tk.Button(root, text="افزودن", command=add_item).pack(side="left", padx=12, pady=8)
tk.Button(root, text="حذف", command=remove_item).pack(side="left", pady=8)
root.mainloop()
`
        },
        extra: {
            caption: 'انتخاب چندگانه و نمایش آیتم‌های انتخابی',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("انتخاب چندگانه")

listbox = tk.Listbox(root, selectmode=tk.EXTENDED, height=6)
for city in ["تهران", "اصفهان", "شیراز", "تبریز", "مشهد", "رشت"]:
    listbox.insert(tk.END, city)
listbox.pack(padx=12, pady=10, fill="x")

output = tk.Label(root, text="")
output.pack(pady=6)

def show_selected(event=None):
    chosen = [listbox.get(i) for i in listbox.curselection()]
    output.config(text=" | ".join(chosen) if chosen else "هیچ شهری انتخاب نشده")

listbox.bind("<<ListboxSelect>>", show_selected)
root.mainloop()
`
        },
        tip: 'قبل از دسترسی به curselection()[0] همیشه خالی نبودن آن را بررسی کنید؛ برای فهرست‌های بلند حتماً Scrollbar را متصل کنید تا کاربر به آیتم‌های پایین دسترسی داشته باشد.'
    },
    {
        id: 'py-tkinter-text',
        num: '78',
        title: 'Tkinter Text',
        group: 'Python Tkinter',
        summary: 'ویجت Text ویرایشگر چندخطی Tkinter است و برای یادداشت‌ها، گزارش‌ها و نمایش متن‌های طولانی استفاده می‌شود. محل درج با indexهای "line.column" مشخص می‌شود و tagها امکان قالب‌بندی بخشی از متن را می‌دهند.',
        points: [
            'ساخت: text = tk.Text(root, height=10, width=50, wrap="word")؛ wrap می‌تواند "none"، "char" یا "word" باشد.',
            'درج و خواندن: text.insert("1.0", "متن") در ابتدا درج می‌کند و text.get("1.0", "end-1c") کل متن را بدون خط جدید انتهایی برمی‌گرداند؛ "1.0" یعنی خط ۱، ستون ۰.',
            'حذف: text.delete("1.0", tk.END) کل متن را پاک می‌کند و text.delete("1.0", "1.end") یک خط را.',
            'فقط‌خواندنی: text.config(state="disabled") جلوی ویرایش را می‌گیرد؛ برای درج برنامه‌ای دوباره state="normal" و سپس برگرداندن به disabled لازم است.',
            'تگ و قالب‌بندی: tag_add("bold", "1.0", "1.5") و tag_config("bold", font=...) یا foreground برای رنگ بخشی از متن؛ attach Scrollbar نیز مثل Listbox انجام می‌شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساخت', 'tk.Text(root, height=10, width=50)', 'ویرایشگر چندخطی'],
                ['درج', 'text.insert(\'1.0\', \'سلام\')', 'خط.ستون'],
                ['خواندن', 'text.get(\'1.0\', \'end-1c\')', 'بدون خط آخر'],
                ['پاک‌کردن', 'text.delete(\'1.0\', tk.END)', 'کل متن'],
                ['فقط‌خواندنی', 'state=\'disabled\'', 'برای ویرایش normal'],
                ['تگ', 'tag_add / tag_config', 'رنگ و قلم']
            ]
        },
        code: {
            caption: 'ویرایشگر یادداشت با ذخیره و پاک‌کردن',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("یادداشت")
root.geometry("420x320")

toolbar = tk.Frame(root)
toolbar.pack(fill="x", padx=10, pady=8)

text = tk.Text(root, height=10, wrap="word", font=("Tahoma", 11))
text.pack(fill="both", expand=True, padx=10, pady=(0, 10))

def clear_text():
    if messagebox.askyesno("پاک‌کردن", "کل متن پاک شود؟"):
        text.delete("1.0", tk.END)

def show_length():
    content = text.get("1.0", "end-1c")
    messagebox.showinfo("طول متن", f"{len(content)} کاراکتر")

tk.Button(toolbar, text="پاک‌کردن", command=clear_text).pack(side="left")
tk.Button(toolbar, text="طول متن", command=show_length).pack(side="left", padx=6)

text.insert("1.0", "اینجا بنویسید...\\nخط دوم")
root.mainloop()
`
        },
        extra: {
            caption: 'متن فقط‌خواندنی با تگ رنگی',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("گزارش")

text = tk.Text(root, width=44, height=8, font=("Consolas", 11))
text.pack(padx=10, pady=10)

text.insert("1.0", "گزارش فروش\\n")
text.insert("end", "وضعیت: موفق\\n", "ok")
text.insert("end", "هشدار: موجودی کم است\\n", "warn")

text.tag_config("ok", foreground="green", font=("Consolas", 11, "bold"))
text.tag_config("warn", foreground="red", background="#fee2e2")
text.config(state="disabled")

root.mainloop()
`
        },
        tip: 'برای خواندن کامل متن همیشه "end-1c" را به کار ببرید چون Text یک خط جدید انتهایی دارد؛ برای درج برنامه‌ای پس از disabled کردن، موقتاً state را normal کنید و سپس disabled را برگردانید.'
    },
    {
        id: 'py-tkinter-canvas',
        num: '79',
        title: 'Tkinter Canvas',
        group: 'Python Tkinter',
        summary: 'Canvas یک بوم رسم در Tkinter است که با آن می‌توان خط، مستطیل، بیضی، چندضلعی، کمان، تصویر و متن رسم کرد. هر شکل یک شناسهٔ عددی (item id) دارد که با آن می‌توان موقعیت، رنگ و اندازه‌اش را تغییر داد یا حذف کرد.',
        points: [
            'ساخت: canvas = tk.Canvas(root, width=400, height=300, bg="white")؛ برای رسم باید canvas.pack/grid شود.',
            'اشیای پایه: create_line(x1, y1, x2, y2, ...)، create_rectangle(x1, y1, x2, y2, ...)، create_oval(...)، create_polygon(points, ...)، create_arc(...) و create_text(x, y, text=...)؛ هر کدام item id برمی‌گردانند.',
            'تغییر و حذف: canvas.coords(item, x, y, ...)، canvas.move(item, dx, dy)، canvas.itemconfig(item, fill="red") و canvas.delete(item) یا canvas.delete("all").',
            'رویدادها: canvas.bind("<Button-1>", handler) کلیک و canvas.bind("<B1-Motion>", handler) کشیدن را می‌گیرد؛ برای رسم تعاملی از event.x و event.y استفاده کنید.',
            'کاربردها: نمودار ساده، بازی، ویرایشگر گرافیکی و نمایش وضعیت؛ برای انیمیشن از root.after برای جابه‌جایی دوره‌ای استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['خط', 'create_line(x1, y1, x2, y2)', 'options مثل fill/width'],
                ['مستطیل', 'create_rectangle(x1, y1, x2, y2)', 'fill, outline'],
                ['بیضی', 'create_oval(x1, y1, x2, y2)', 'کادر محیطی'],
                ['چندضلعی', 'create_polygon(x1, y1, x2, y2, ...)', 'لیست مختصات'],
                ['متن', 'create_text(x, y, text=\'...\')', 'anchor, font, fill'],
                ['تغییر', 'coords / move / itemconfig', 'با item id']
            ]
        },
        code: {
            caption: 'رسم شکل‌ها و جابه‌جایی با Canvas',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("Canvas")
canvas = tk.Canvas(root, width=400, height=260, bg="white")
canvas.pack(padx=10, pady=10)

canvas.create_rectangle(30, 40, 160, 150, fill="#bfdbfe", outline="#1d4ed8", width=2)
canvas.create_oval(210, 40, 320, 150, fill="#fde68a", outline="#b45309", width=2)
canvas.create_line(30, 200, 360, 200, fill="#334155", width=3)
canvas.create_polygon(190, 30, 230, 110, 150, 110, fill="#fca5a5", outline="#991b1b")
canvas.create_text(200, 235, text="نمای کلی", font=("Tahoma", 12, "bold"), fill="#1e293b")

box = canvas.create_rectangle(300, 170, 330, 200, fill="green")

def move_box():
    canvas.move(box, -8, 0)
    if canvas.coords(box)[0] < 40:
        canvas.coords(box, 300, 170, 330, 200)

tk.Button(root, text="حرکت", command=move_box).pack(pady=(0, 10))
root.mainloop()
`
        },
        extra: {
            caption: 'رسم تعاملی با ماوس روی Canvas',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("نقاشی با ماوس")
canvas = tk.Canvas(root, width=380, height=240, bg="white")
canvas.pack(padx=10, pady=10)

last = {"x": None, "y": None}

def start(event):
    last["x"], last["y"] = event.x, event.y

def draw(event):
    if last["x"] is not None:
        canvas.create_line(last["x"], last["y"], event.x, event.y,
                           fill="navy", width=2, capstyle="round")
    last["x"], last["y"] = event.x, event.y

def stop(event):
    last["x"] = last["y"] = None

canvas.bind("<ButtonPress-1>", start)
canvas.bind("<B1-Motion>", draw)
canvas.bind("<ButtonRelease-1>", stop)

tk.Button(root, text="پاک‌کردن", command=lambda: canvas.delete("all")).pack(pady=(0, 10))
root.mainloop()
`
        },
        tip: 'شناسهٔ برگشتی از create_* را در متغیر نگه دارید تا بعداً بتوانید موقعیت یا رنگ آن را عوض کنید؛ برای رسم‌های زیاد از canvas.delete("all") استفاده کنید و از نگهداری هزاران شیء بدون حذف پرهیز کنید.'
    },
    {
        id: 'py-tkinter-ttk',
        num: '80',
        title: 'Tkinter ttk',
        group: 'Python Tkinter',
        summary: 'ماژول tkinter.ttk ویجت‌های تم‌پذیر و بومی‌تر را ارائه می‌دهد: Button، Entry، Combobox، Progressbar، Treeview، Notebook، Spinbox، Separator و LabelFrame. ظاهر این ویجت‌ها با Style کنترل می‌شود و به‌جای رنگ‌های مستقیم از تم استفاده می‌کنند.',
        points: [
            'ویجت‌های مهم: ttk.Label، ttk.Button، ttk.Entry، ttk.Combobox، ttk.Progressbar، ttk.Treeview، ttk.Notebook، ttk.Spinbox، ttk.Scale، ttk.Checkbutton و ttk.Radiobutton.',
            'تم و استایل: style = ttk.Style(); style.theme_names() فهرست تم‌ها و style.theme_use("clam") تم را انتخاب می‌کند؛ با style.configure("TButton", padding=6) ظاهر پیش‌فرض و با style.map حالت‌ها تنظیم می‌شود.',
            'تفاوت با tk: بسیاری از گزینه‌های tk مثل bg، fg و font برای ttk قابل استفاده نیستند یا نام متفاوتی دارند؛ از style و optionهایی مثل padding و width استفاده کنید.',
            'Combobox: مقادیر را با values=[...] می‌دهید و مقدار انتخابی با combo.get() خوانده می‌شود؛ حالت readonly جلوی تایپ آزاد را می‌گیرد: state="readonly".',
            'Treeview برای جدول و درخت: ستون‌ها با columns تعریف می‌شوند و سطرها با insert("", "end", values=(...)) اضافه می‌شوند؛ برای جدول‌ها heading و column قابل تنظیم‌اند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ویجت تم‌پذیر', 'ttk.Button / ttk.Entry', 'ظاهر بومی سیستم'],
                ['تم', 'style.theme_use(\'clam\')', 'theme_names()'],
                ['استایل', 'style.configure(\'TButton\', padding=6)', 'به‌جای bg/fg'],
                ['لیست کشویی', 'ttk.Combobox(values=[...])', 'state=\'readonly\''],
                ['پیشرفت', 'ttk.Progressbar', 'maximum, value'],
                ['جدول/درخت', 'ttk.Treeview(columns=...)', 'insert + heading']
            ]
        },
        code: {
            caption: 'فرم ttk با Combobox و Progressbar',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("ttk")
root.geometry("360x240")

style = ttk.Style()
style.theme_use("clam")
style.configure("TButton", padding=6)

ttk.Label(root, text="شهر:").pack(anchor="w", padx=14, pady=(14, 2))
city = ttk.Combobox(root, values=["تهران", "اصفهان", "شیراز", "تبریز"], state="readonly")
city.current(0)
city.pack(fill="x", padx=14)

progress = ttk.Progressbar(root, maximum=100, mode="determinate")
progress.pack(fill="x", padx=14, pady=14)

status = ttk.Label(root, text="آماده")
status.pack()

def start():
    value = progress["value"]
    if value < 100:
        progress["value"] = min(100, value + 20)
        status.config(text=f"شهر: {city.get()} — {int(progress['value'])}%")
        root.after(250, start)

ttk.Button(root, text="شروع", command=start).pack(pady=8)
root.mainloop()
`
        },
        extra: {
            caption: 'جدول ساده با Treeview',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Treeview")
root.geometry("420x240")

tree = ttk.Treeview(root, columns=("name", "score"), show="headings")
tree.heading("name", text="نام")
tree.heading("score", text="نمره")
tree.column("name", width=180)
tree.column("score", width=80, anchor="center")

rows = [("سارا", 19.5), ("علی", 17), ("مریم", 20)]
for name, score in rows:
    tree.insert("", "end", values=(name, score))

tree.pack(fill="both", expand=True, padx=12, pady=12)
root.mainloop()
`
        },
        tip: 'در ttk به‌جای bg/fg/font مستقیم از style استفاده کنید؛ اگر ویجت ttk با گزینه‌های tk خطا داد، نام گزینه را در ttk بررسی کنید و برای جدول‌ها معمولاً Treeview انتخاب بهتری از Listbox است.'
    },
    {
        id: 'py-tkinter-menu',
        num: '81',
        title: 'Tkinter Menu',
        group: 'Python Tkinter',
        summary: 'منوها در Tkinter با کلاس Menu ساخته می‌شوند و می‌توانند منوی اصلی پنجره یا منوی کلیک راست باشند. add_command برای گزینه‌ها، add_cascade برای زیرمنو و add_separator برای خط جداکننده به کار می‌رود.',
        points: [
            'ساخت منوی اصلی: menubar = tk.Menu(root)؛ با menubar.add_cascade(label="فایل", menu=file_menu) زیرمنو اضافه می‌شود و root.config(menu=menubar) آن را نصب می‌کند.',
            'گزینه‌ها: file_menu.add_command(label="باز کردن", command=open_file)، add_checkbutton() برای گزینهٔ فعال/غیرفعال با variable و add_radiobutton() برای انتخاب یک گزینه.',
            'جداکننده و وضعیت: add_separator() خط جداکننده می‌گذارد و state="disabled" گزینه را غیرفعال می‌کند؛ می‌توان از خروجی add_command برای تغییر وضعیت استفاده کرد.',
            'زیرمنوی تودرتو: درون یک منو با add_cascade(label="اخیر", menu=recent_menu) زیرمنوی دیگری می‌سازید.',
            'منوی کلیک راست: context = tk.Menu(root, tearoff=0)؛ با bind("<Button-3>", show_menu) و context.tk_popup(event.x_root, event.y_root) نمایش داده می‌شود و tearoff=0 منوی شناور پیش‌فرض را حذف می‌کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['نوار منو', 'root.config(menu=menubar)', 'نصب منوی اصلی'],
                ['زیرمنو', 'menubar.add_cascade(label, menu)', 'چسباندن منو'],
                ['گزینه', 'menu.add_command(label, command)', 'اجرای تابع'],
                ['چک‌باکس منو', 'add_checkbutton(variable=var)', 'BooleanVar'],
                ['جداکننده', 'menu.add_separator()', 'خط جداکننده'],
                ['کلیک راست', 'menu.tk_popup(x_root, y_root)', 'با tearoff=0']
            ]
        },
        code: {
            caption: 'نوار منوی کامل و منوی کلیک راست',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("منو")
root.geometry("420x280")

content = tk.Text(root, height=8)
content.pack(fill="both", expand=True, padx=10, pady=10)

def new_file():
    content.delete("1.0", tk.END)

def show_about():
    messagebox.showinfo("درباره", "برنامهٔ نمونه Tkinter")

menubar = tk.Menu(root)

file_menu = tk.Menu(menubar, tearoff=0)
file_menu.add_command(label="فایل جدید", command=new_file)
file_menu.add_separator()
file_menu.add_command(label="خروج", command=root.destroy)
menubar.add_cascade(label="فایل", menu=file_menu)

view_menu = tk.Menu(menubar, tearoff=0)
wrap_var = tk.BooleanVar(value=True)
view_menu.add_checkbutton(label="شکستن خطوط", variable=wrap_var,
                          command=lambda: content.config(wrap="word" if wrap_var.get() else "none"))
menubar.add_cascade(label="نمایش", menu=view_menu)

help_menu = tk.Menu(menubar, tearoff=0)
help_menu.add_command(label="درباره", command=show_about)
menubar.add_cascade(label="راهنما", menu=help_menu)

root.config(menu=menubar)

context = tk.Menu(root, tearoff=0)
context.add_command(label="پاک‌کردن", command=new_file)

def show_context(event):
    context.tk_popup(event.x_root, event.y_root)

content.bind("<Button-3>", show_context)
root.mainloop()
`
        },
        extra: {
            caption: 'زیرمنوی تودرتو و میان‌بر صفحه‌کلید',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("زیرمنو")

menubar = tk.Menu(root)
recent = tk.Menu(menubar, tearoff=0)
recent.add_command(label="project1.py", command=lambda: print("پروژهٔ ۱"))
recent.add_command(label="project2.py", command=lambda: print("پروژهٔ ۲"))

file_menu = tk.Menu(menubar, tearoff=0)
file_menu.add_command(label="خروج", accelerator="Ctrl+Q", command=root.destroy)
file_menu.add_cascade(label="اخیر", menu=recent)
menubar.add_cascade(label="فایل", menu=file_menu)

root.config(menu=menubar)
root.bind("<Control-q>", lambda event: root.destroy())
root.mainloop()
`
        },
        tip: 'هر منوی فرعی را با tearoff=0 بسازید تا پنجرهٔ خط‌چین‌دار اضافه نمایش داده نشود؛ برای میان‌بر کیبورد علاوه بر accelerator، bind واقعی کلید را نیز روی root ثبت کنید.'
    },
    {
        id: 'py-tkinter-timers',
        num: '82',
        title: 'Tkinter Timers',
        group: 'Python Tkinter',
        summary: 'برنامه‌های Tkinter با root.after زمان‌بندی کارها را بدون ساخت thread انجام می‌دهند. این تابع یک تابع را پس از تأخیر مشخص (میلی‌ثانیه) در حلقهٔ رویداد اجرا می‌کند و برای ساعت، وضعیت و انیمیشن سبک مناسب است.',
        points: [
            'زمان‌بندی یک‌باره: root.after(1000, callback) تابع callback را بعد از یک ثانیه اجرا می‌کند و یک شناسهٔ after برمی‌گرداند.',
            'لغو: root.after_cancel(after_id) زمان‌بندی انجام‌نشده را لغو می‌کند؛ برای توقف تایمر دوره‌ای مفید است.',
            'تکرار دوره‌ای: تابع تایمر باید در پایان خودش دوباره root.after(delay, func) را صدا بزند؛ این الگو برای به‌روزرسانی ساعت یا شمارنده استفاده می‌شود.',
            'پردازش رویدادها: root.update_idletasks() تغییرات ظاهری را فوراً ترسیم می‌کند و root.update() حلقهٔ رویداد را پردازش می‌کند؛ استفادهٔ زیاد از update() می‌تواند مشکل‌ساز باشد.',
            'پرهیز از time.sleep: خواباندن thread اصلی باعث فریز شدن پنجره می‌شود؛ برای تأخیر از after و برای کارهای طولانی از thread جداگانه استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['اجرای با تأخیر', 'root.after(ms, func)', 'بازگشت شناسه'],
                ['لغو', 'root.after_cancel(after_id)', 'توقف زمان‌بندی'],
                ['تایمر دوره‌ای', 'فراخوانی after در func', 'خودتکرارشونده'],
                ['به‌روزرسانی ظاهر', 'root.update_idletasks()', 'ترسیم فوری'],
                ['پردازش رویداد', 'root.update()', 'با احتیاط'],
                ['پرهیز', 'time.sleep در حلقهٔ اصلی', 'پنجره فریز می‌شود']
            ]
        },
        code: {
            caption: 'ساعت زنده با after و توقف/ادامه',
            lang: 'python',
            source: `import tkinter as tk
from datetime import datetime

root = tk.Tk()
root.title("ساعت")
root.geometry("320x180")

clock = tk.Label(root, text="", font=("Consolas", 24, "bold"), fg="#1e3a8a")
clock.pack(pady=20)

after_id = [None]
running = [True]

def tick():
    if not running[0]:
        return
    clock.config(text=datetime.now().strftime("%H:%M:%S"))
    after_id[0] = root.after(1000, tick)

def toggle():
    running[0] = not running[0]
    if running[0]:
        btn.config(text="توقف")
        tick()
    else:
        btn.config(text="ادامه")
        if after_id[0] is not None:
            root.after_cancel(after_id[0])
            after_id[0] = None

btn = tk.Button(root, text="توقف", command=toggle)
btn.pack()
tick()
root.mainloop()
`
        },
        extra: {
            caption: 'شمارندهٔ معکوس با توقف',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import messagebox

root = tk.Tk()
root.title("شمارندهٔ معکوس")

remaining = [5]
label = tk.Label(root, text=f"{remaining[0]} ثانیه", font=("Tahoma", 18))
label.pack(padx=24, pady=16)

def countdown():
    if remaining[0] == 0:
        messagebox.showinfo("پایان", "زمان تمام شد!")
        return
    remaining[0] -= 1
    label.config(text=f"{remaining[0]} ثانیه")
    if remaining[0] > 0:
        root.after(1000, countdown)

root.after(1000, countdown)
root.mainloop()
`
        },
        tip: 'در حلقه‌های after همیشه شرط پایان یا امکان لغو را در نظر بگیرید؛ if not running: return را در ابتدای تابع تکرارشونده بگذارید تا پس از لغو، زمان‌بندی‌های قبلی تایمر را دوباره راه نیندازند.'
    },
    {
        id: 'py-tkinter-project',
        num: '83',
        title: 'Tkinter Project',
        group: 'Python Tkinter',
        summary: 'یک پروژهٔ کامل Tkinter پنجرهٔ اصلی، بخش‌های ورودی و خروجی، دکمه‌های عملیات، اعتبارسنجی، پیام‌ها و ذخیرهٔ داده را ترکیب می‌کند. ساختاردهی منطق در کلاس یا توابع جدا، نگهداری و تست برنامه را ساده‌تر می‌کند.',
        points: [
            'ساختار پنجره: root = tk.Tk()، تنظیم title/geometry/minsize و بخش‌بندی به Frameها (هدر، فرم، لیست/خروجی، نوار وضعیت) با grid یا pack.',
            'فرم و اعتبارسنجی: ورودی‌ها را با Entry/Combobox بگیرید، خالی بودن و نوع عددی را بررسی کنید و پیام خطا را با messagebox یا Label وضعیت نشان دهید.',
            'عملیات: دکمه‌های افزودن، ویرایش، حذف و ذخیره؛ پیش از حذف یا خروج تأیید بگیرید و در زمان پردازش دکمه‌ها را غیرفعال کنید یا وضعیت را نمایش دهید.',
            'جداسازی منطق: توابع/کلاس داده (مثلاً ExpenseManager) را از ویجت‌ها جدا کنید تا بتوان بدون رابط گرافیکی تست کرد؛ ویجت‌ها فقط ورودی را به منطق می‌دهند و نتیجه را نمایش می‌دهند.',
            'ذخیره‌سازی: داده را در JSON یا CSV ذخیره کنید، هنگام شروع بارگذاری کنید و هنگام خروج ذخیرهٔ خودکار/تأییدی انجام دهید؛ مسیر داده را در کنار برنامه مدیریت کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['پنجره', 'tk.Tk + title/geometry', 'ساختاردهی با Frame'],
                ['ورودی', 'Entry / Combobox / Spinbox', 'اعتبارسنجی پیش از ثبت'],
                ['عملیات', 'افزودن / ویرایش / حذف', 'تأیید برای حذف'],
                ['خروجی', 'Label / Listbox / Treeview', 'نمایش نتیجه'],
                ['منطق', 'کلاس مدیریت داده', 'جدا از ویجت‌ها'],
                ['ذخیره', 'JSON/CSV', 'بارگذاری در شروع']
            ]
        },
        code: {
            caption: 'پروژهٔ مدیریت هزینه با ذخیره‌سازی JSON',
            lang: 'python',
            source: `import json
import tkinter as tk
from pathlib import Path
from tkinter import messagebox, ttk

DATA_FILE = Path("expenses.json")


class ExpenseBook:
    def __init__(self):
        self.items = []
        if DATA_FILE.exists():
            self.items = json.loads(DATA_FILE.read_text(encoding="utf-8"))

    def add(self, title, amount):
        title = title.strip()
        if not title:
            raise ValueError("عنوان هزینه خالی است")
        amount = float(amount)
        if amount <= 0:
            raise ValueError("مبلغ باید مثبت باشد")
        self.items.append({"title": title, "amount": amount})
        self.save()

    def remove(self, index):
        self.items.pop(index)
        self.save()

    def total(self):
        return sum(item["amount"] for item in self.items)

    def save(self):
        DATA_FILE.write_text(json.dumps(self.items, ensure_ascii=False, indent=2), encoding="utf-8")


book = ExpenseBook()
root = tk.Tk()
root.title("مدیریت هزینه‌ها")
root.geometry("460x360")

form = tk.Frame(root, padx=12, pady=12)
form.pack(fill="x")

tk.Label(form, text="عنوان:").grid(row=0, column=0, sticky="e", padx=4, pady=4)
title_entry = tk.Entry(form, width=24)
title_entry.grid(row=0, column=1, padx=4, pady=4)

tk.Label(form, text="مبلغ:").grid(row=1, column=0, sticky="e", padx=4, pady=4)
amount_entry = tk.Entry(form, width=24)
amount_entry.grid(row=1, column=1, padx=4, pady=4)

listbox = tk.Listbox(root, height=8)
listbox.pack(fill="both", expand=True, padx=12)

total_label = tk.Label(root, text="جمع: 0", font=("Tahoma", 11, "bold"))
total_label.pack(pady=4)


def refresh():
    listbox.delete(0, tk.END)
    for item in book.items:
        listbox.insert(tk.END, f"{item['title']} — {item['amount']:,.0f}")
    total_label.config(text=f"جمع: {book.total():,.0f}")


def add_item():
    try:
        book.add(title_entry.get(), amount_entry.get())
    except ValueError as error:
        messagebox.showerror("خطا", str(error))
        return
    title_entry.delete(0, tk.END)
    amount_entry.delete(0, tk.END)
    refresh()


def remove_item():
    selected = listbox.curselection()
    if not selected:
        messagebox.showwarning("انتخاب", "یک مورد انتخاب کنید")
        return
    if messagebox.askyesno("تأیید", "این هزینه حذف شود؟"):
        book.remove(selected[0])
        refresh()


btns = tk.Frame(root)
btns.pack(pady=8)
tk.Button(btns, text="افزودن", command=add_item).pack(side="left", padx=4)
tk.Button(btns, text="حذف", command=remove_item).pack(side="left", padx=4)

refresh()
root.mainloop()
`
        },
        extra: {
            caption: 'نمایش خلاصهٔ پروژه و ذخیرهٔ خودکار هنگام خروج',
            lang: 'python',
            source: `import tkinter as tk
from tkinter import messagebox

class App:
    def __init__(self, root):
        self.root = root
        self.items = []
        root.title("پروژه")
        root.protocol("WM_DELETE_WINDOW", self.on_close)

        self.entry = tk.Entry(root, width=26)
        self.entry.pack(padx=12, pady=10)
        tk.Button(root, text="افزودن", command=self.add).pack()
        self.listbox = tk.Listbox(root, height=6)
        self.listbox.pack(fill="x", padx=12, pady=10)

    def add(self):
        text = self.entry.get().strip()
        if not text:
            messagebox.showwarning("ورودی", "مقداری وارد کنید")
            return
        self.items.append(text)
        self.listbox.insert(tk.END, text)
        self.entry.delete(0, tk.END)

    def on_close(self):
        if self.items and not messagebox.askyesno("خروج", "از خروج مطمئنید؟"):
            return
        print("saved", len(self.items), "items")
        self.root.destroy()

root = tk.Tk()
App(root)
root.mainloop()
`
        },
        tip: 'اعتبارسنجی ورودی و تأیید عملیات مخرب را در همان لایهٔ رابط انجام دهید و منطق داده را در کلاس جدا نگه دارید؛ ذخیرهٔ داده را در try/except قرار دهید تا خطای دیسک برنامه را بی‌پیام نبندد.'
    },
    {
        id: 'py-tkinter-todo-list',
        num: '84',
        title: 'Tkinter To-Do List',
        group: 'Python Tkinter',
        summary: 'پروژهٔ To-Do List تمرین جامعی برای ترکیب Entry، Listbox/Treeview، Button، Checkbutton، messagebox، رویدادها و ذخیره‌سازی است. با آن می‌توان افزودن، علامت‌زدن، حذف و ذخیرهٔ کارها را پیاده‌سازی کرد.',
        points: [
            'اجزای رابط: Entry برای نوشتن کار جدید، Listbox یا Treeview برای نمایش فهرست، دکمه‌های افزودن/حذف/علامت انجام‌شده و Label وضعیت برای شمارش کارها.',
            'مدل داده: کارها را به‌صورت لیستی از دیکشنری‌ها نگه دارید: {"text": "...", "done": False}؛ این ساختار برای ذخیره در JSON و افزودن ویژگی‌های بعدی مناسب است.',
            'افزودن و حذف: با Enter یا دکمهٔ افزودن کار جدید را پس از trim و بررسی خالی نبودن اضافه کنید؛ حذف را با curselection و تأیید askyesno انجام دهید.',
            'علامت‌زدن انجام: با دابل‌کلیک روی آیتم یا Space وضعیت done را برگردانید و نمایش را با پیشوند ✓ یا رنگ متفاوت به‌روز کنید؛ فهرست را پس از هر تغییر از مدل بازسازی کنید.',
            'ذخیره‌سازی: فهرست را در todos.json ذخیره و در شروع بارگذاری کنید؛ در خروج تغییرات ذخیره شوند و خطاهای فایل مدیریت شوند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ورودی کار', 'Entry + bind(\'<Return>\')', 'افزودن سریع'],
                ['نمایش', 'Listbox یا Treeview', 'بازسازی از مدل داده'],
                ['وضعیت', 'دیکشنری {\'text\', \'done\'}', 'ذخیره در JSON'],
                ['تغییر وضعیت', 'دابل‌کلیک / Space', 'تغییر done'],
                ['حذف', 'curselection + askyesno', 'تأیید قبل از حذف'],
                ['ذخیره', 'json.dump / json.load', 'todos.json']
            ]
        },
        code: {
            caption: 'پروژهٔ کامل To-Do List با ذخیره‌سازی JSON',
            lang: 'python',
            source: `import json
import tkinter as tk
from pathlib import Path
from tkinter import messagebox

DATA_FILE = Path("todos.json")


class TodoApp:
    def __init__(self, root):
        self.root = root
        self.root.title("فهرست کارها")
        self.root.geometry("430x420")
        self.tasks = self.load()

        self.entry = tk.Entry(root, width=32)
        self.entry.pack(fill="x", padx=12, pady=(12, 6))
        self.entry.bind("<Return>", lambda event: self.add_task())

        self.listbox = tk.Listbox(root, height=12, selectmode=tk.SINGLE)
        self.listbox.pack(fill="both", expand=True, padx=12)
        self.listbox.bind("<Double-1>", self.toggle_done)

        bar = tk.Frame(root)
        bar.pack(pady=10)
        tk.Button(bar, text="افزودن", command=self.add_task).pack(side="left", padx=4)
        tk.Button(bar, text="انجام/لغو", command=self.toggle_selected).pack(side="left", padx=4)
        tk.Button(bar, text="حذف", command=self.delete_task).pack(side="left", padx=4)

        self.status = tk.Label(root, text="")
        self.status.pack(pady=(0, 8))
        self.refresh()

    def load(self):
        if DATA_FILE.exists():
            try:
                return json.loads(DATA_FILE.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                messagebox.showwarning("فایل داده", "فایل کارها خوانده نشد؛ فهرست خالی شروع می‌شود.")
        return []

    def save(self):
        DATA_FILE.write_text(json.dumps(self.tasks, ensure_ascii=False, indent=2), encoding="utf-8")

    def refresh(self):
        self.listbox.delete(0, tk.END)
        for task in self.tasks:
            prefix = "✓ " if task["done"] else "• "
            self.listbox.insert(tk.END, prefix + task["text"])
        done = sum(1 for task in self.tasks if task["done"])
        self.status.config(text=f"{len(self.tasks)} کار — {done} انجام‌شده")

    def add_task(self):
        text = self.entry.get().strip()
        if not text:
            messagebox.showwarning("ورودی", "متن کار را وارد کنید")
            return
        self.tasks.append({"text": text, "done": False})
        self.entry.delete(0, tk.END)
        self.save()
        self.refresh()

    def toggle_done(self, event=None):
        selected = self.listbox.curselection()
        if not selected:
            return
        self.tasks[selected[0]]["done"] = not self.tasks[selected[0]]["done"]
        self.save()
        self.refresh()

    def toggle_selected(self):
        self.toggle_done()

    def delete_task(self):
        selected = self.listbox.curselection()
        if not selected:
            messagebox.showwarning("انتخاب", "یک کار انتخاب کنید")
            return
        if messagebox.askyesno("تأیید حذف", "این کار حذف شود؟"):
            self.tasks.pop(selected[0])
            self.save()
            self.refresh()


root = tk.Tk()
TodoApp(root)
root.mainloop()
`
        },
        extra: {
            caption: 'نسخهٔ ساده با Checkbutton برای هر کار',
            lang: 'python',
            source: `import tkinter as tk

root = tk.Tk()
root.title("کارهای امروز")

entry = tk.Entry(root, width=28)
entry.pack(padx=12, pady=8)

tasks_frame = tk.Frame(root)
tasks_frame.pack(fill="both", expand=True, padx=12)

def add_task():
    text = entry.get().strip()
    if not text:
        return
    var = tk.BooleanVar(value=False)
    cb = tk.Checkbutton(tasks_frame, text=text, variable=var,
                        anchor="w")
    cb.pack(fill="x")
    entry.delete(0, tk.END)

entry.bind("<Return>", lambda event: add_task())
tk.Button(root, text="افزودن", command=add_task).pack(pady=6)
root.mainloop()
`
        },
        tip: 'فهرست نمایش را از روی مدل داده بازسازی کنید تا وضعیت‌ها همیشه هماهنگ بمانند؛ هنگام ذخیرهٔ JSON خطاهای فایل را مدیریت کنید و پیش از حذف یا خروج از کاربر تأیید بگیرید.'
    }
);
