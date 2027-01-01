(function () {
    const add = sqlGroup("65. SQL Practical Projects");

    add(1281,
        "Student Management Database",
        "در این درس موضوع «Student Management Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Student Management Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Student Management Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE students (id INTEGER PRIMARY KEY, name VARCHAR(100) NOT NULL);\nCREATE TABLE enrollments (student_id INTEGER REFERENCES students (id), course_id INTEGER, grade NUMERIC);",
        "student\nstudent management database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1282,
        "Library Management Database",
        "در این درس موضوع «Library Management Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Library Management Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Library Management Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE books (id INTEGER PRIMARY KEY, title VARCHAR(200) NOT NULL);\nCREATE TABLE loans (id INTEGER PRIMARY KEY, book_id INTEGER REFERENCES books (id), member_id INTEGER, due_date DATE);",
        "library\nlibrary management database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1283,
        "Inventory Management Database",
        "در این درس موضوع «Inventory Management Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Inventory Management Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Inventory Management Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name VARCHAR(100), stock INTEGER CHECK (stock >= 0));\nCREATE TABLE stock_moves (id INTEGER PRIMARY KEY, product_id INTEGER REFERENCES products (id), quantity INTEGER, moved_at TIMESTAMP);",
        "inventory\ninventory management database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1284,
        "Employee Management Database",
        "در این درس موضوع «Employee Management Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Employee Management Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Employee Management Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE departments (id INTEGER PRIMARY KEY, name VARCHAR(100));\nCREATE TABLE employees (id INTEGER PRIMARY KEY, name VARCHAR(100), department_id INTEGER REFERENCES departments (id), salary NUMERIC);",
        "employee\nemployee management database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1285,
        "Hospital Management Database",
        "در این درس موضوع «Hospital Management Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Hospital Management Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Hospital Management Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE patients (id INTEGER PRIMARY KEY, name VARCHAR(100));\nCREATE TABLE appointments (id INTEGER PRIMARY KEY, patient_id INTEGER REFERENCES patients (id), doctor_id INTEGER, appointment_at TIMESTAMP);",
        "hospital\nhospital management database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1286,
        "School Management Database",
        "در این درس موضوع «School Management Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["School Management Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "School Management Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE classes (id INTEGER PRIMARY KEY, name VARCHAR(50));\nCREATE TABLE students (id INTEGER PRIMARY KEY, name VARCHAR(100), class_id INTEGER REFERENCES classes (id));",
        "school\nschool management database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1287,
        "University Management Database",
        "در این درس موضوع «University Management Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["University Management Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "University Management Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE faculties (id INTEGER PRIMARY KEY, name VARCHAR(100));\nCREATE TABLE courses (id INTEGER PRIMARY KEY, title VARCHAR(200), faculty_id INTEGER REFERENCES faculties (id), credits INTEGER);",
        "university\nuniversity management database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1288,
        "Banking Database",
        "در این درس موضوع «Banking Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Banking Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Banking Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE accounts (id INTEGER PRIMARY KEY, owner VARCHAR(100), balance NUMERIC(14, 2) CHECK (balance >= 0));\nCREATE TABLE transfers (id INTEGER PRIMARY KEY, from_account INTEGER REFERENCES accounts (id), to_account INTEGER REFERENCES accounts (id), amount NUMERIC(14, 2));",
        "banking\nbanking database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1289,
        "E-Commerce Database",
        "در این درس موضوع «E-Commerce Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["E-Commerce Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "E-Commerce Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE customers (id INTEGER PRIMARY KEY, name VARCHAR(100));\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers (id), ordered_at TIMESTAMP, status VARCHAR(20));",
        "ecommerce\ne-commerce database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1290,
        "Online Store Database",
        "در این درس موضوع «Online Store Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Online Store Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Online Store Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name VARCHAR(100), price NUMERIC(10, 2));\nCREATE TABLE cart_items (cart_id INTEGER, product_id INTEGER REFERENCES products (id), quantity INTEGER, PRIMARY KEY (cart_id, product_id));",
        "online_store\nonline store database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1291,
        "Hotel Reservation Database",
        "در این درس موضوع «Hotel Reservation Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Hotel Reservation Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Hotel Reservation Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE rooms (id INTEGER PRIMARY KEY, number VARCHAR(10) UNIQUE, price NUMERIC(10, 2));\nCREATE TABLE reservations (id INTEGER PRIMARY KEY, room_id INTEGER REFERENCES rooms (id), check_in DATE, check_out DATE, CHECK (check_out > check_in));",
        "hotel\nhotel reservation database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1292,
        "Restaurant Management Database",
        "در این درس موضوع «Restaurant Management Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Restaurant Management Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Restaurant Management Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE menu_items (id INTEGER PRIMARY KEY, name VARCHAR(100), price NUMERIC(10, 2));\nCREATE TABLE orders (id INTEGER PRIMARY KEY, table_no INTEGER, created_at TIMESTAMP);\nCREATE TABLE order_items (order_id INTEGER REFERENCES orders (id), item_id INTEGER REFERENCES menu_items (id), quantity INTEGER, PRIMARY KEY (order_id, item_id));",
        "restaurant\nrestaurant management database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1293,
        "Ticket Booking Database",
        "در این درس موضوع «Ticket Booking Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Ticket Booking Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Ticket Booking Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE events (id INTEGER PRIMARY KEY, name VARCHAR(150), starts_at TIMESTAMP);\nCREATE TABLE seats (id INTEGER PRIMARY KEY, event_id INTEGER REFERENCES events (id), label VARCHAR(10));\nCREATE TABLE tickets (id INTEGER PRIMARY KEY, seat_id INTEGER UNIQUE REFERENCES seats (id), buyer VARCHAR(100));",
        "ticket_booking\nticket booking database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1294,
        "Customer Relationship Database",
        "در این درس موضوع «Customer Relationship Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Customer Relationship Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Customer Relationship Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE customers (id INTEGER PRIMARY KEY, name VARCHAR(100), email VARCHAR(255));\nCREATE TABLE interactions (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers (id), channel VARCHAR(20), note TEXT, created_at TIMESTAMP);",
        "crm\ncustomer relationship database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1295,
        "Human Resources Database",
        "در این درس موضوع «Human Resources Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Human Resources Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Human Resources Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name VARCHAR(100), hire_date DATE, salary NUMERIC);\nCREATE TABLE leave_requests (id INTEGER PRIMARY KEY, employee_id INTEGER REFERENCES employees (id), from_date DATE, to_date DATE, approved BOOLEAN DEFAULT FALSE);",
        "hr\nhuman resources database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1296,
        "Sales and Finance Database",
        "در این درس موضوع «Sales and Finance Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Sales and Finance Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Sales and Finance Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE sales (id INTEGER PRIMARY KEY, sale_date DATE, amount NUMERIC(12, 2), region VARCHAR(50));\nCREATE TABLE expenses (id INTEGER PRIMARY KEY, expense_date DATE, amount NUMERIC(12, 2), category VARCHAR(50));",
        "sales_finance\nsales and finance database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1297,
        "Blogging Platform Database",
        "در این درس موضوع «Blogging Platform Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Blogging Platform Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Blogging Platform Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE posts (id INTEGER PRIMARY KEY, title VARCHAR(200), body TEXT, author_id INTEGER, published_at TIMESTAMP);\nCREATE TABLE comments (id INTEGER PRIMARY KEY, post_id INTEGER REFERENCES posts (id), body TEXT, created_at TIMESTAMP);",
        "blog\nblogging platform database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1298,
        "Social Network Database",
        "در این درس موضوع «Social Network Database» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Social Network Database: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Social Network Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE users (id INTEGER PRIMARY KEY, username VARCHAR(50) UNIQUE);\nCREATE TABLE follows (follower_id INTEGER REFERENCES users (id), followed_id INTEGER REFERENCES users (id), PRIMARY KEY (follower_id, followed_id));\nCREATE TABLE posts (id INTEGER PRIMARY KEY, user_id INTEGER REFERENCES users (id), body TEXT);",
        "social\nsocial network database",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1299,
        "Data Warehouse Project",
        "در این درس موضوع «Data Warehouse Project» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Data Warehouse Project: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Data Warehouse Project: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE fact_orders (order_id INTEGER PRIMARY KEY, date_id INTEGER, customer_id INTEGER, product_id INTEGER, quantity INTEGER, amount NUMERIC);\nCREATE TABLE dim_date (date_id INTEGER PRIMARY KEY, full_date DATE, year INTEGER, month INTEGER);",
        "dw_project\ndata warehouse project",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

    add(1300,
        "Complete Database Design Project",
        "در این درس موضوع «Complete Database Design Project» را در بخش «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Complete Database Design Project: مفهوم اصلی و کاربرد آن را در «طراحی و پیاده‌سازی پروژه‌های کاربردی پایگاه‌داده» مشخص کنید.", "Complete Database Design Project: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Put requirements, ERD, constraints, indexes and sample queries together.\nCREATE TABLE projects (id INTEGER PRIMARY KEY, name VARCHAR(150) NOT NULL, owner_id INTEGER, status VARCHAR(20) DEFAULT 'planned', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);",
        "complete_design\ncomplete database design project",
        "پروژه را از طرح موجودیت‌ها و کلیدها شروع کنید و سپس پرس‌وجوهای کاربردی را بسازید.",
        "sql");

})();
