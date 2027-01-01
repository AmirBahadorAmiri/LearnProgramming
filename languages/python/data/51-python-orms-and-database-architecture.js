(function () {
    const add = pythonGroup("51. Python ORMs and Database Architecture");

    add(1501,
        "Object-Relational Mapping",
        "در این درس موضوع «Object-Relational Mapping» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Object-Relational Mapping: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Object-Relational Mapping: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine\n\nengine = create_engine(\"sqlite:///:memory:\")\nprint(engine.dialect.name)\nwith engine.connect() as connection:\n    print(connection.execute(__import__(\"sqlalchemy\").text(\"SELECT 1\")).scalar())",
        "خروجی نمونه:\nsqlite\n1",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1502,
        "ORM Fundamentals",
        "در این درس موضوع «ORM Fundamentals» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["ORM Fundamentals: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "ORM Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine\n\nengine = create_engine(\"sqlite:///:memory:\")\nprint(engine.dialect.name)\nwith engine.connect() as connection:\n    print(connection.execute(__import__(\"sqlalchemy\").text(\"SELECT 1\")).scalar())",
        "خروجی نمونه:\nsqlite\n1",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1503,
        "SQLAlchemy",
        "در این درس موضوع «SQLAlchemy» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine\n\nengine = create_engine(\"sqlite:///:memory:\")\nprint(engine.dialect.name)\nwith engine.connect() as connection:\n    print(connection.execute(__import__(\"sqlalchemy\").text(\"SELECT 1\")).scalar())",
        "خروجی نمونه:\nsqlite\n1",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1504,
        "SQLAlchemy Engine",
        "در این درس موضوع «SQLAlchemy Engine» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy Engine: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy Engine: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine\n\nengine = create_engine(\"sqlite:///:memory:\")\nprint(engine.dialect.name)\nwith engine.connect() as connection:\n    print(connection.execute(__import__(\"sqlalchemy\").text(\"SELECT 1\")).scalar())",
        "خروجی نمونه:\nsqlite\n1",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1505,
        "SQLAlchemy Connections",
        "در این درس موضوع «SQLAlchemy Connections» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy Connections: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy Connections: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine\n\nengine = create_engine(\"sqlite:///:memory:\")\nprint(engine.dialect.name)\nwith engine.connect() as connection:\n    print(connection.execute(__import__(\"sqlalchemy\").text(\"SELECT 1\")).scalar())",
        "خروجی نمونه:\nsqlite\n1",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1506,
        "SQLAlchemy Core",
        "در این درس موضوع «SQLAlchemy Core» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy Core: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy Core: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine, text\n\nengine = create_engine(\"sqlite:///:memory:\")\nwith engine.connect() as connection:\n    result = connection.execute(text(\"SELECT 2 + 3\"))\n    print(result.scalar())",
        "خروجی نمونه:\n5",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1507,
        "SQLAlchemy ORM",
        "در این درس موضوع «SQLAlchemy ORM» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy ORM: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy ORM: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column\n\nclass Base(DeclarativeBase):\n    pass\n\nclass User(Base):\n    __tablename__ = \"users\"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str]\n\nengine = create_engine(\"sqlite:///:memory:\")\nBase.metadata.create_all(engine)\nwith Session(engine) as session:\n    session.add(User(name=\"Sara\"))\n    session.commit()\n    print(session.query(User).count())",
        "خروجی نمونه:\n1",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1508,
        "SQLAlchemy Models",
        "در این درس موضوع «SQLAlchemy Models» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy Models: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy Models: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column\n\nclass Base(DeclarativeBase):\n    pass\n\nclass User(Base):\n    __tablename__ = \"users\"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str]\n\nengine = create_engine(\"sqlite:///:memory:\")\nBase.metadata.create_all(engine)\nwith Session(engine) as session:\n    session.add(User(name=\"Sara\"))\n    session.commit()\n    print(session.query(User).count())",
        "خروجی نمونه:\n1",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1509,
        "SQLAlchemy Sessions",
        "در این درس موضوع «SQLAlchemy Sessions» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy Sessions: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy Sessions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column\n\nclass Base(DeclarativeBase):\n    pass\n\nclass User(Base):\n    __tablename__ = \"users\"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str]\n\nengine = create_engine(\"sqlite:///:memory:\")\nBase.metadata.create_all(engine)\nwith Session(engine) as session:\n    session.add(User(name=\"Sara\"))\n    session.commit()\n    print(session.query(User).count())",
        "خروجی نمونه:\n1",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1510,
        "SQLAlchemy Relationships",
        "در این درس موضوع «SQLAlchemy Relationships» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy Relationships: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy Relationships: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import ForeignKey\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship\n\nclass Base(DeclarativeBase):\n    pass\n\nclass User(Base):\n    __tablename__ = \"users\"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str]\n    orders: Mapped[list[\"Order\"]] = relationship(back_populates=\"user\")\n\nclass Order(Base):\n    __tablename__ = \"orders\"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    user_id: Mapped[int] = mapped_column(ForeignKey(\"users.id\"))\n    user: Mapped[User] = relationship(back_populates=\"orders\")\n\nprint(User.__tablename__, Order.__tablename__)",
        "خروجی نمونه:\nusers orders",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1511,
        "SQLAlchemy Queries",
        "در این درس موضوع «SQLAlchemy Queries» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy Queries: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy Queries: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import select\n# inside an initialized session:\n# users = session.scalars(select(User).where(User.name == \"Sara\")).all()\nprint(\"select(User).where(User.name == 'Sara')\")",
        "خروجی نمونه:\nselect(User).where(User.name == 'Sara')",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1512,
        "SQLAlchemy Transactions",
        "در این درس موضوع «SQLAlchemy Transactions» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLAlchemy Transactions: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "SQLAlchemy Transactions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# with Session(engine) as session:\n#     with session.begin():\n#         session.add(User(name=\"Sara\"))\nprint(\"session.begin() commits or rolls back atomically\")",
        "خروجی نمونه:\nsession.begin() commits or rolls back atomically",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1513,
        "Django ORM",
        "در این درس موضوع «Django ORM» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django ORM: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Django ORM: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# In a Django models.py file:\n# from django.db import models\n#\n# class Author(models.Model):\n#     name = models.CharField(max_length=100)\n#\n# class Book(models.Model):\n#     title = models.CharField(max_length=200)\n#     author = models.ForeignKey(Author, on_delete=models.CASCADE, related_name=\"books\")\n#\n# Query: Book.objects.filter(author__name=\"Sara\").select_related(\"author\")\nprint(\"Django models map classes to database tables.\")\nprint(\"QuerySet evaluates lazily and supports filter, order_by and select_related.\")",
        "خروجی نمونه:\nDjango models map classes to database tables.\nQuerySet evaluates lazily and supports filter, order_by and select_related.",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1514,
        "Django Models",
        "در این درس موضوع «Django Models» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django Models: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Django Models: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# In a Django models.py file:\n# from django.db import models\n#\n# class Author(models.Model):\n#     name = models.CharField(max_length=100)\n#\n# class Book(models.Model):\n#     title = models.CharField(max_length=200)\n#     author = models.ForeignKey(Author, on_delete=models.CASCADE, related_name=\"books\")\n#\n# Query: Book.objects.filter(author__name=\"Sara\").select_related(\"author\")\nprint(\"Django models map classes to database tables.\")\nprint(\"QuerySet evaluates lazily and supports filter, order_by and select_related.\")",
        "خروجی نمونه:\nDjango models map classes to database tables.\nQuerySet evaluates lazily and supports filter, order_by and select_related.",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1515,
        "Django QuerySets",
        "در این درس موضوع «Django QuerySets» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django QuerySets: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Django QuerySets: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# In a Django models.py file:\n# from django.db import models\n#\n# class Author(models.Model):\n#     name = models.CharField(max_length=100)\n#\n# class Book(models.Model):\n#     title = models.CharField(max_length=200)\n#     author = models.ForeignKey(Author, on_delete=models.CASCADE, related_name=\"books\")\n#\n# Query: Book.objects.filter(author__name=\"Sara\").select_related(\"author\")\nprint(\"Django models map classes to database tables.\")\nprint(\"QuerySet evaluates lazily and supports filter, order_by and select_related.\")",
        "خروجی نمونه:\nDjango models map classes to database tables.\nQuerySet evaluates lazily and supports filter, order_by and select_related.",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1516,
        "Model Relationships",
        "در این درس موضوع «Model Relationships» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Model Relationships: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Model Relationships: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# In a Django models.py file:\n# from django.db import models\n#\n# class Author(models.Model):\n#     name = models.CharField(max_length=100)\n#\n# class Book(models.Model):\n#     title = models.CharField(max_length=200)\n#     author = models.ForeignKey(Author, on_delete=models.CASCADE, related_name=\"books\")\n#\n# Query: Book.objects.filter(author__name=\"Sara\").select_related(\"author\")\nprint(\"Django models map classes to database tables.\")\nprint(\"QuerySet evaluates lazily and supports filter, order_by and select_related.\")",
        "خروجی نمونه:\nDjango models map classes to database tables.\nQuerySet evaluates lazily and supports filter, order_by and select_related.",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1517,
        "Database Migrations",
        "در این درس موضوع «Database Migrations» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Migrations: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Database Migrations: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# alembic init migrations\n# edit sqlalchemy.url in alembic.ini\nalembic revision --autogenerate -m \"create users\"\nalembic upgrade head",
        "خروجی نمونه:\nRunning upgrade -> create users",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "bash");

    add(1518,
        "Alembic",
        "در این درس موضوع «Alembic» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Alembic: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Alembic: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# alembic init migrations\n# edit sqlalchemy.url in alembic.ini\nalembic revision --autogenerate -m \"create users\"\nalembic upgrade head",
        "خروجی نمونه:\nRunning upgrade -> create users",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "bash");

    add(1519,
        "Database Schema Design",
        "در این درس موضوع «Database Schema Design» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Schema Design: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Database Schema Design: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.executescript(\"\"\"\n        CREATE TABLE users (\n            id INTEGER PRIMARY KEY,\n            email TEXT UNIQUE NOT NULL\n        );\n        CREATE TABLE orders (\n            id INTEGER PRIMARY KEY,\n            user_id INTEGER NOT NULL REFERENCES users(id),\n            total REAL NOT NULL\n        );\n        CREATE INDEX idx_orders_user_id ON orders(user_id);\n    \"\"\")\n    print(connection.execute(\"SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'\").fetchall())",
        "خروجی نمونه:\n[('idx_orders_user_id',)]",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1520,
        "Primary Keys",
        "در این درس موضوع «Primary Keys» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Primary Keys: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Primary Keys: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.executescript(\"\"\"\n        CREATE TABLE users (\n            id INTEGER PRIMARY KEY,\n            email TEXT UNIQUE NOT NULL\n        );\n        CREATE TABLE orders (\n            id INTEGER PRIMARY KEY,\n            user_id INTEGER NOT NULL REFERENCES users(id),\n            total REAL NOT NULL\n        );\n        CREATE INDEX idx_orders_user_id ON orders(user_id);\n    \"\"\")\n    print(connection.execute(\"SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'\").fetchall())",
        "خروجی نمونه:\n[('idx_orders_user_id',)]",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1521,
        "Foreign Keys",
        "در این درس موضوع «Foreign Keys» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Foreign Keys: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Foreign Keys: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.executescript(\"\"\"\n        CREATE TABLE users (\n            id INTEGER PRIMARY KEY,\n            email TEXT UNIQUE NOT NULL\n        );\n        CREATE TABLE orders (\n            id INTEGER PRIMARY KEY,\n            user_id INTEGER NOT NULL REFERENCES users(id),\n            total REAL NOT NULL\n        );\n        CREATE INDEX idx_orders_user_id ON orders(user_id);\n    \"\"\")\n    print(connection.execute(\"SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'\").fetchall())",
        "خروجی نمونه:\n[('idx_orders_user_id',)]",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1522,
        "Unique Constraints",
        "در این درس موضوع «Unique Constraints» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Unique Constraints: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Unique Constraints: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.executescript(\"\"\"\n        CREATE TABLE users (\n            id INTEGER PRIMARY KEY,\n            email TEXT UNIQUE NOT NULL\n        );\n        CREATE TABLE orders (\n            id INTEGER PRIMARY KEY,\n            user_id INTEGER NOT NULL REFERENCES users(id),\n            total REAL NOT NULL\n        );\n        CREATE INDEX idx_orders_user_id ON orders(user_id);\n    \"\"\")\n    print(connection.execute(\"SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'\").fetchall())",
        "خروجی نمونه:\n[('idx_orders_user_id',)]",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1523,
        "Database Indexes",
        "در این درس موضوع «Database Indexes» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Indexes: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Database Indexes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.executescript(\"\"\"\n        CREATE TABLE users (\n            id INTEGER PRIMARY KEY,\n            email TEXT UNIQUE NOT NULL\n        );\n        CREATE TABLE orders (\n            id INTEGER PRIMARY KEY,\n            user_id INTEGER NOT NULL REFERENCES users(id),\n            total REAL NOT NULL\n        );\n        CREATE INDEX idx_orders_user_id ON orders(user_id);\n    \"\"\")\n    print(connection.execute(\"SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'\").fetchall())",
        "خروجی نمونه:\n[('idx_orders_user_id',)]",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1524,
        "Database Normalization",
        "در این درس موضوع «Database Normalization» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Normalization: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Database Normalization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.executescript(\"\"\"\n        CREATE TABLE users (\n            id INTEGER PRIMARY KEY,\n            email TEXT UNIQUE NOT NULL\n        );\n        CREATE TABLE orders (\n            id INTEGER PRIMARY KEY,\n            user_id INTEGER NOT NULL REFERENCES users(id),\n            total REAL NOT NULL\n        );\n        CREATE INDEX idx_orders_user_id ON orders(user_id);\n    \"\"\")\n    print(connection.execute(\"SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'\").fetchall())",
        "خروجی نمونه:\n[('idx_orders_user_id',)]",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1525,
        "Connection Pooling",
        "در این درس موضوع «Connection Pooling» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Connection Pooling: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Connection Pooling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from sqlalchemy import create_engine\n\nengine = create_engine(\"postgresql+psycopg://app:secret@localhost/app\", pool_size=5, max_overflow=10)\nprint(engine.pool.size())\nengine.dispose()",
        "خروجی نمونه:\n5",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1526,
        "Database Transactions",
        "در این درس موضوع «Database Transactions» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Transactions: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Database Transactions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE accounts (id INTEGER PRIMARY KEY, balance INTEGER)\")\n    connection.execute(\"INSERT INTO accounts VALUES (1, 100)\")\n    with connection:\n        connection.execute(\"UPDATE accounts SET balance = balance - 30 WHERE id = 1\")\n    print(connection.execute(\"SELECT balance FROM accounts\").fetchone()[0])",
        "خروجی نمونه:\n70",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1527,
        "Repository Pattern",
        "در این درس موضوع «Repository Pattern» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Repository Pattern: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Repository Pattern: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nclass UserRepository:\n    def __init__(self, connection):\n        self.connection = connection\n    def add(self, name):\n        self.connection.execute(\"INSERT INTO users (name) VALUES (?)\", (name,))\n        return self.connection.execute(\"SELECT last_insert_rowid()\").fetchone()[0]\n    def list_all(self):\n        return self.connection.execute(\"SELECT name FROM users ORDER BY id\").fetchall()\n\nconnection = sqlite3.connect(\":memory:\")\nconnection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nrepository = UserRepository(connection)\nrepository.add(\"Sara\")\nprint(repository.list_all())",
        "خروجی نمونه:\n[('Sara',)]",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1528,
        "Database Abstraction",
        "در این درس موضوع «Database Abstraction» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Abstraction: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Database Abstraction: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nclass UserRepository:\n    def __init__(self, connection):\n        self.connection = connection\n    def add(self, name):\n        self.connection.execute(\"INSERT INTO users (name) VALUES (?)\", (name,))\n        return self.connection.execute(\"SELECT last_insert_rowid()\").fetchone()[0]\n    def list_all(self):\n        return self.connection.execute(\"SELECT name FROM users ORDER BY id\").fetchall()\n\nconnection = sqlite3.connect(\":memory:\")\nconnection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nrepository = UserRepository(connection)\nrepository.add(\"Sara\")\nprint(repository.list_all())",
        "خروجی نمونه:\n[('Sara',)]",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1529,
        "Query Optimization",
        "در این درس موضوع «Query Optimization» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Query Optimization: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Query Optimization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.executescript(\"CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT); CREATE INDEX idx_email ON users(email);\")\n    plan = connection.execute(\"EXPLAIN QUERY PLAN SELECT * FROM users WHERE email = ?\", (\"a@b.com\",)).fetchall()\n    print(plan[0][-1])",
        "خروجی نمونه:\nSEARCH users USING INDEX idx_email (email=?)",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

    add(1530,
        "Database Security",
        "در این درس موضوع «Database Security» را در بخش «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Security: جایگاه و کاربرد این موضوع را در «SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده» تشخیص دهید.", "Database Security: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: SQLAlchemy، Django ORM، مهاجرت و طراحی پایگاه‌داده را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# Least privilege, parameterized queries and encrypted connections.\nquery = \"SELECT * FROM users WHERE email = ?\"\nprint(query)\nprint(\"Never concatenate user input into SQL strings.\")",
        "خروجی نمونه:\nSELECT * FROM users WHERE email = ?\nNever concatenate user input into SQL strings.",
        "مدل‌های ORM را ساده نگه دارید، N+1 را با eager loading کنترل کنید و مهاجرت‌ها را نسخه‌بندی نمایید.",
        "python");

})();
