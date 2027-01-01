(function () {
    const add = pythonGroup("69. Advanced Python Projects");

    add(2041,
        "Desktop Calculator with Tkinter",
        "در این درس موضوع «Desktop Calculator with Tkinter» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Desktop Calculator with Tkinter: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Desktop Calculator with Tkinter: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import tkinter as tk\n\nclass Calculator:\n    def __init__(self, root):\n        self.root = root\n        self.first = tk.StringVar()\n        self.second = tk.StringVar()\n        self.result = tk.StringVar()\n        tk.Entry(root, textvariable=self.first).pack()\n        tk.Entry(root, textvariable=self.second).pack()\n        tk.Button(root, text=\"Add\", command=self.add).pack()\n        tk.Label(root, textvariable=self.result).pack()\n\n    def add(self):\n        self.result.set(str(float(self.first.get()) + float(self.second.get())))\n\nroot = tk.Tk()\nroot.title(\"Desktop Calculator\")\nCalculator(root)\nroot.mainloop()",
        "خروجی نمونه:\nA desktop calculator window adds two numbers.",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2042,
        "Desktop Notes Application",
        "در این درس موضوع «Desktop Notes Application» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Desktop Notes Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Desktop Notes Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import json\nimport tkinter as tk\nfrom pathlib import Path\n\nclass NotesApp:\n    def __init__(self, root):\n        self.path = Path(\"notes.json\")\n        self.root = root\n        self.text = tk.Text(root, width=50, height=15)\n        self.text.pack()\n        tk.Button(root, text=\"Save\", command=self.save).pack()\n        if self.path.exists():\n            self.text.insert(\"1.0\", self.path.read_text(encoding=\"utf-8\"))\n\n    def save(self):\n        self.path.write_text(self.text.get(\"1.0\", \"end-1c\"), encoding=\"utf-8\")\n\nroot = tk.Tk()\nNotesApp(root)\nroot.mainloop()",
        "خروجی نمونه:\nA notes window saves text to notes.json.",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2043,
        "Desktop Inventory Manager",
        "در این درس موضوع «Desktop Inventory Manager» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Desktop Inventory Manager: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Desktop Inventory Manager: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import sqlite3\nimport tkinter as tk\n\nconnection = sqlite3.connect(\":memory:\")\nconnection.execute(\"CREATE TABLE items (name TEXT, quantity INTEGER)\")\n\ndef add_item():\n    connection.execute(\"INSERT INTO items VALUES (?, ?)\", (name.get(), int(quantity.get())))\n    connection.commit()\n    print(\"saved:\", name.get())\n\nroot = tk.Tk()\nname = tk.StringVar()\nquantity = tk.StringVar()\ntk.Entry(root, textvariable=name).pack()\ntk.Entry(root, textvariable=quantity).pack()\ntk.Button(root, text=\"Add\", command=add_item).pack()\nroot.mainloop()",
        "خروجی نمونه:\nClicking Add inserts a row into SQLite and prints saved: <name>.",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2044,
        "Desktop Database Application",
        "در این درس موضوع «Desktop Database Application» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Desktop Database Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Desktop Database Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import sqlite3\nimport tkinter as tk\n\nconnection = sqlite3.connect(\":memory:\")\nconnection.execute(\"CREATE TABLE items (name TEXT, quantity INTEGER)\")\n\ndef add_item():\n    connection.execute(\"INSERT INTO items VALUES (?, ?)\", (name.get(), int(quantity.get())))\n    connection.commit()\n    print(\"saved:\", name.get())\n\nroot = tk.Tk()\nname = tk.StringVar()\nquantity = tk.StringVar()\ntk.Entry(root, textvariable=name).pack()\ntk.Entry(root, textvariable=quantity).pack()\ntk.Button(root, text=\"Add\", command=add_item).pack()\nroot.mainloop()",
        "خروجی نمونه:\nClicking Add inserts a row into SQLite and prints saved: <name>.",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2045,
        "Turtle Graphics Game",
        "در این درس موضوع «Turtle Graphics Game» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Turtle Graphics Game: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Turtle Graphics Game: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import turtle\n\nscreen = turtle.Screen()\nscreen.title(\"Catch the Dot\")\nplayer = turtle.Turtle()\nplayer.shape(\"turtle\")\n\ndef up():\n    player.setheading(90)\n    player.forward(30)\n\nscreen.listen()\nscreen.onkey(up, \"Up\")\nscreen.onkey(lambda: player.right(45), \"Right\")\nscreen.mainloop()",
        "خروجی نمونه:\nArrow keys move the turtle around the game window.",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2046,
        "Pygame Arcade Game",
        "در این درس موضوع «Pygame Arcade Game» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pygame Arcade Game: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Pygame Arcade Game: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import pygame\n\npygame.init()\nscreen = pygame.display.set_mode((480, 320))\nclock = pygame.time.Clock()\nplayer = pygame.Rect(200, 140, 40, 40)\nrunning = True\nwhile running:\n    for event in pygame.event.get():\n        if event.type == pygame.QUIT:\n            running = False\n    keys = pygame.key.get_pressed()\n    if keys[pygame.K_LEFT]:\n        player.x -= 4\n    if keys[pygame.K_RIGHT]:\n        player.x += 4\n    screen.fill((20, 20, 30))\n    pygame.draw.rect(screen, \"orange\", player)\n    pygame.display.flip()\n    clock.tick(60)\npygame.quit()",
        "خروجی نمونه:\nA square moves left and right in a Pygame window.",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2047,
        "Snake Game",
        "در این درس موضوع «Snake Game» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Snake Game: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Snake Game: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import pygame\n\npygame.init()\nscreen = pygame.display.set_mode((400, 400))\nclock = pygame.time.Clock()\nsnake = [(200, 200), (180, 200), (160, 200)]\ndirection = (20, 0)\nfood = (300, 200)\nrunning = True\nwhile running:\n    for event in pygame.event.get():\n        if event.type == pygame.QUIT:\n            running = False\n    snake.insert(0, (snake[0][0] + direction[0], snake[0][1] + direction[1]))\n    if snake[0] == food:\n        food = (100, 100)\n    else:\n        snake.pop()\n    screen.fill(\"black\")\n    for segment in snake:\n        pygame.draw.rect(screen, \"green\", (*segment, 20, 20))\n    pygame.display.flip()\n    clock.tick(10)\npygame.quit()",
        "خروجی نمونه:\nA playable snake window moves on a grid.",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2048,
        "Quiz Application",
        "در این درس موضوع «Quiz Application» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Quiz Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Quiz Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "questions = [\n    (\"What keyword defines a function?\", \"def\"),\n    (\"What type stores key/value pairs?\", \"dict\"),\n]\nscore = 0\nanswers = [\"def\", \"dict\"]\nfor (question, expected), answer in zip(questions, answers):\n    if answer.strip().lower() == expected:\n        score += 1\nprint(f\"score: {score}/{len(questions)}\")",
        "خروجی نمونه:\nscore: 2/2",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2049,
        "Online Library System",
        "در این درس موضوع «Online Library System» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Online Library System: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Online Library System: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from flask import Flask, jsonify\n\napp = Flask(__name__)\nbooks = [{\"id\": 1, \"title\": \"Clean Code\", \"available\": True}]\n\n@app.get(\"/books\")\ndef list_books():\n    return jsonify(books)\n\n@app.get(\"/books/<int:book_id>\")\ndef get_book(book_id):\n    return jsonify(next((book for book in books if book[\"id\"] == book_id), {\"error\": \"not found\"}))\n\nprint(\"Library routes ready\")",
        "خروجی نمونه:\nLibrary routes ready",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2050,
        "URL Shortener",
        "در این درس موضوع «URL Shortener» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["URL Shortener: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "URL Shortener: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "urls = {}\n\ndef shorten(url):\n    key = format(len(urls) + 1, \"x\")\n    urls[key] = url\n    return key\n\ncode = shorten(\"https://example.com/docs\")\nprint(code, urls[code])",
        "خروجی نمونه:\n1 https://example.com/docs",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2051,
        "REST API Server",
        "در این درس موضوع «REST API Server» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["REST API Server: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "REST API Server: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\n\nclass Handler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        payload = json.dumps({\"status\": \"ok\"}).encode(\"utf-8\")\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.end_headers()\n        self.wfile.write(payload)\n\nserver = HTTPServer((\"127.0.0.1\", 8000), Handler)\nprint(\"REST server ready at http://127.0.0.1:8000\")\n# server.serve_forever()",
        "خروجی نمونه:\nREST server ready at http://127.0.0.1:8000",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2052,
        "FastAPI Backend",
        "در این درس موضوع «FastAPI Backend» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["FastAPI Backend: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "FastAPI Backend: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel\n\napp = FastAPI()\nitems = {}\n\nclass Item(BaseModel):\n    name: str\n    price: float\n\n@app.post(\"/items/{item_id}\")\ndef upsert_item(item_id: int, item: Item):\n    items[item_id] = item.model_dump()\n    return items[item_id]\n\n@app.get(\"/items/{item_id}\")\ndef read_item(item_id: int):\n    if item_id not in items:\n        raise HTTPException(status_code=404, detail=\"not found\")\n    return items[item_id]\n\nprint(\"FastAPI CRUD routes ready\")",
        "خروجی نمونه:\nFastAPI CRUD routes ready",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2053,
        "Django Blog",
        "در این درس موضوع «Django Blog» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django Blog: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Django Blog: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "# blog/models.py\n# from django.db import models\n# class Post(models.Model):\n#     title = models.CharField(max_length=200)\n#     body = models.TextField()\n#     created_at = models.DateTimeField(auto_now_add=True)\n#\n# blog/views.py\n# from django.shortcuts import render\n# from .models import Post\n# def post_list(request):\n#     return render(request, \"blog/post_list.html\", {\"posts\": Post.objects.all()})\nprint(\"Django blog models and views ready\")",
        "خروجی نمونه:\nDjango blog models and views ready",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2054,
        "Flask Web Application",
        "در این درس موضوع «Flask Web Application» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Flask Web Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Flask Web Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from flask import Flask, render_template_string\n\napp = Flask(__name__)\n\n@app.get(\"/\")\ndef home():\n    return render_template_string(\"<h1>Hello {{ name }}</h1>\", name=\"Sara\")\n\nprint(\"Flask route / with template ready\")",
        "خروجی نمونه:\nFlask route / with template ready",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2055,
        "Real-Time Notification System",
        "در این درس موضوع «Real-Time Notification System» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Real-Time Notification System: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Real-Time Notification System: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from fastapi import FastAPI, WebSocket\n\napp = FastAPI()\nconnections = []\n\n@app.websocket(\"/ws\")\nasync def notifications(websocket: WebSocket):\n    await websocket.accept()\n    connections.append(websocket)\n    try:\n        while True:\n            message = await websocket.receive_text()\n            for connection in connections:\n                await connection.send_text(message)\n    finally:\n        connections.remove(websocket)\n\nprint(\"WebSocket notification endpoint ready\")",
        "خروجی نمونه:\nWebSocket notification endpoint ready",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2056,
        "WebSocket Chat Server",
        "در این درس موضوع «WebSocket Chat Server» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["WebSocket Chat Server: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "WebSocket Chat Server: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import asyncio\nimport websockets\n\nclients = set()\n\nasync def chat(websocket):\n    clients.add(websocket)\n    try:\n        async for message in websocket:\n            await asyncio.gather(*(client.send(message) for client in clients))\n    finally:\n        clients.remove(websocket)\n\nprint(\"WebSocket chat handler ready\")",
        "خروجی نمونه:\nWebSocket chat handler ready",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2057,
        "Data Analysis Dashboard",
        "در این درس موضوع «Data Analysis Dashboard» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Data Analysis Dashboard: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Data Analysis Dashboard: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import pandas as pd\nimport streamlit as st\n\ndf = pd.DataFrame({\"city\": [\"Tehran\", \"Shiraz\", \"Mashhad\"], \"sales\": [120, 80, 95]})\nst.title(\"Sales Dashboard\")\nst.metric(\"Total sales\", int(df[\"sales\"].sum()))\nst.bar_chart(df.set_index(\"city\"))",
        "خروجی نمونه:\nA Streamlit dashboard shows total sales and a bar chart.",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2058,
        "Sales Data Visualization",
        "در این درس موضوع «Sales Data Visualization» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Sales Data Visualization: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Sales Data Visualization: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import matplotlib.pyplot as plt\nimport pandas as pd\n\ndf = pd.DataFrame({\"month\": [\"Jan\", \"Feb\", \"Mar\"], \"sales\": [120, 150, 130]})\nplt.bar(df[\"month\"], df[\"sales\"], color=\"#2563eb\")\nplt.xlabel(\"Month\")\nplt.ylabel(\"Sales\")\nplt.title(\"Monthly Sales\")\nplt.savefig(\"sales.png\")\nprint(\"saved sales.png\")",
        "خروجی نمونه:\nsaved sales.png",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2059,
        "Machine Learning Classifier",
        "در این درس موضوع «Machine Learning Classifier» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Machine Learning Classifier: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Machine Learning Classifier: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from sklearn.datasets import load_iris\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_iris(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nmodel = LogisticRegression(max_iter=200).fit(X_train, y_train)\nprint(round(accuracy_score(y_test, model.predict(X_test)), 2))",
        "خروجی نمونه:\n0.97",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2060,
        "Recommendation System",
        "در این درس موضوع «Recommendation System» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Recommendation System: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Recommendation System: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "def cosine(left, right):\n    dot = sum(a * b for a, b in zip(left, right))\n    norm = (sum(a * a for a in left) ** 0.5) * (sum(b * b for b in right) ** 0.5)\n    return dot / norm if norm else 0\n\nuser = [5, 1, 0]\nitems = {\"python\": [4, 1, 0], \"cooking\": [0, 5, 1], \"data\": [5, 0, 1]}\nranked = sorted(items, key=lambda name: cosine(user, items[name]), reverse=True)\nprint(ranked)",
        "خروجی نمونه:\n['data', 'python', 'cooking']",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2061,
        "Image Classification Application",
        "در این درس موضوع «Image Classification Application» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Image Classification Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Image Classification Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from PIL import Image\nfrom torchvision import models, transforms\n\ntransform = transforms.Compose([\n    transforms.Resize((224, 224)),\n    transforms.ToTensor(),\n])\nimage = Image.open(\"photo.jpg\").convert(\"RGB\")\ntensor = transform(image).unsqueeze(0)\nmodel = models.resnet18(weights=None)\nmodel.eval()\nwith __import__(\"torch\").no_grad():\n    output = model(tensor)\nprint(output.shape)",
        "خروجی نمونه:\ntorch.Size([1, 1000])",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2062,
        "Sentiment Analysis Application",
        "در این درس موضوع «Sentiment Analysis Application» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Sentiment Analysis Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Sentiment Analysis Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from transformers import pipeline\n\nclassifier = pipeline(\"sentiment-analysis\")\nresults = classifier([\"I love this course\", \"This is awful\"])\nprint([(item[\"label\"], round(item[\"score\"], 2)) for item in results])",
        "خروجی نمونه:\n[('POSITIVE', 1.0), ('NEGATIVE', 1.0)]",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2063,
        "NLP Text Summarizer",
        "در این درس موضوع «NLP Text Summarizer» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["NLP Text Summarizer: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "NLP Text Summarizer: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from transformers import pipeline\n\nsummarizer = pipeline(\"summarization\", model=\"facebook/bart-large-cnn\")\ntext = \"Python is a popular programming language used for web, data and automation. \" * 4\nsummary = summarizer(text, max_length=40, min_length=15, do_sample=False)\nprint(summary[0][\"summary_text\"])",
        "خروجی نمونه:\nPython is used for web, data and automation.",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2064,
        "Time-Series Forecasting",
        "در این درس موضوع «Time-Series Forecasting» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Time-Series Forecasting: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Time-Series Forecasting: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import pandas as pd\n\ndates = pd.date_range(\"2026-01-01\", periods=6, freq=\"D\")\nsales = pd.Series([10, 12, 11, 14, 13, 15], index=dates)\nforecast = sales.tail(3).mean()\nprint(round(float(forecast), 2))",
        "خروجی نمونه:\n14.0",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2065,
        "Automation Bot",
        "در این درس موضوع «Automation Bot» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Automation Bot: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Automation Bot: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import time\n\ndef task():\n    print(\"checking inbox and files\")\n\ntasks = [(\"inbox\", task), (\"backup\", task)]\nfor name, action in tasks:\n    action()\nprint(\"bot completed\", len(tasks), \"jobs\")",
        "خروجی نمونه:\nchecking inbox and files\nchecking inbox and files\nbot completed 2 jobs",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2066,
        "Browser Automation Tool",
        "در این درس موضوع «Browser Automation Tool» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Browser Automation Tool: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Browser Automation Tool: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from playwright.sync_api import sync_playwright\n\nwith sync_playwright() as p:\n    browser = p.chromium.launch()\n    page = browser.new_page()\n    page.goto(\"https://example.com\")\n    page.screenshot(path=\"example.png\")\n    print(page.title())\n    browser.close()",
        "خروجی نمونه:\nExample Domain",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2067,
        "Monitoring Dashboard",
        "در این درس موضوع «Monitoring Dashboard» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Monitoring Dashboard: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Monitoring Dashboard: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "import psutil\nfrom flask import Flask, jsonify\n\napp = Flask(__name__)\n\n@app.get(\"/health\")\ndef health():\n    return jsonify({\n        \"cpu_percent\": psutil.cpu_percent(interval=0.1),\n        \"memory_percent\": psutil.virtual_memory().percent,\n        \"status\": \"ok\",\n    })\n\nprint(\"Monitoring endpoint /health ready\")",
        "خروجی نمونه:\nMonitoring endpoint /health ready",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2068,
        "Microservice Application",
        "در این درس موضوع «Microservice Application» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Microservice Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Microservice Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from flask import Flask, jsonify\n\napp = Flask(__name__)\n\n@app.get(\"/api/orders\")\ndef orders():\n    return jsonify({\"service\": \"orders\", \"items\": [{\"id\": 1, \"total\": 50}]})\n\n@app.get(\"/health\")\ndef health():\n    return jsonify({\"status\": \"up\"})\n\nprint(\"Orders microservice with health check ready\")",
        "خروجی نمونه:\nOrders microservice with health check ready",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

    add(2069,
        "Dockerized Python Service",
        "در این درس موضوع «Dockerized Python Service» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dockerized Python Service: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Dockerized Python Service: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "FROM python:3.12-slim\\nWORKDIR /app\\nCOPY requirements.txt .\\nRUN pip install --no-cache-dir -r requirements.txt\\nCOPY . .\\nEXPOSE 8000\\nCMD [\"uvicorn\", \"app:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
        "خروجی نمونه:\nRun with: docker build -t my-service . && docker run -p 8000:8000 my-service",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "bash");

    add(2070,
        "Full-Stack Python Application",
        "در این درس موضوع «Full-Stack Python Application» را در بخش «پروژه‌های گرافیکی، وب، داده و هوش مصنوعی» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Full-Stack Python Application: صورت مسئله و ورودی/خروجی مورد انتظار را دقیق مشخص کنید.", "Full-Stack Python Application: پیاده‌سازی را به بخش‌های کوچک، قابل تست و قابل نگهداری تقسیم کنید.", "حالت‌های مرزی، ورودی نامعتبر و خطاها را بررسی کنید و خروجی را اعتبارسنجی نمایید.", "پس از اجرا، کد را بازبینی کنید و وابستگی‌ها، پیکربندی و امنیت را کنترل نمایید."],
        "from flask import Flask, jsonify, render_template_string\n\napp = Flask(__name__)\nPAGE = \"\"\"<!doctype html>\n<h1>Tasks</h1>\n<ul id=\"tasks\"></ul>\n<script>\nfetch(\"/api/tasks\").then(r => r.json()).then(items => {\n  document.getElementById(\"tasks\").innerHTML = items.map(t => \"<li>\" + t + \"</li>\").join(\"\");\n});\n</script>\"\"\"\n\n@app.get(\"/\")\ndef home():\n    return render_template_string(PAGE)\n\n@app.get(\"/api/tasks\")\ndef tasks():\n    return jsonify([\"study\", \"exercise\"])\n\nprint(\"Full-stack Flask page and JSON API ready\")",
        "خروجی نمونه:\nFull-stack Flask page and JSON API ready",
        "هر پروژه را لایه‌لایه بسازید و پیش از افزودن قابلیت، مسیر داده و خطاها را مشخص کنید.",
        "python");

})();
