(function () {
    const add = pythonGroup("38. Python Inheritance, Polymorphism and Abstraction");

    add(1111,
        "Introduction to Inheritance",
        "در این درس موضوع «Introduction to Inheritance» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Inheritance: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Introduction to Inheritance: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f\"{self.name} makes a sound\"\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed\n    def speak(self):\n        return f\"{self.name} barks\"\n\ndog = Dog(\"Rex\", \"Labrador\")\nprint(dog.speak(), dog.breed)\nprint(isinstance(dog, Animal), issubclass(Dog, Animal))",
        "خروجی نمونه:\nRex barks Labrador\nTrue True",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1112,
        "Base Classes",
        "در این درس موضوع «Base Classes» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Base Classes: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Base Classes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f\"{self.name} makes a sound\"\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed\n    def speak(self):\n        return f\"{self.name} barks\"\n\ndog = Dog(\"Rex\", \"Labrador\")\nprint(dog.speak(), dog.breed)\nprint(isinstance(dog, Animal), issubclass(Dog, Animal))",
        "خروجی نمونه:\nRex barks Labrador\nTrue True",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1113,
        "Derived Classes",
        "در این درس موضوع «Derived Classes» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Derived Classes: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Derived Classes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f\"{self.name} makes a sound\"\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed\n    def speak(self):\n        return f\"{self.name} barks\"\n\ndog = Dog(\"Rex\", \"Labrador\")\nprint(dog.speak(), dog.breed)\nprint(isinstance(dog, Animal), issubclass(Dog, Animal))",
        "خروجی نمونه:\nRex barks Labrador\nTrue True",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1114,
        "Single Inheritance",
        "در این درس موضوع «Single Inheritance» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Single Inheritance: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Single Inheritance: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f\"{self.name} makes a sound\"\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed\n    def speak(self):\n        return f\"{self.name} barks\"\n\ndog = Dog(\"Rex\", \"Labrador\")\nprint(dog.speak(), dog.breed)\nprint(isinstance(dog, Animal), issubclass(Dog, Animal))",
        "خروجی نمونه:\nRex barks Labrador\nTrue True",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1115,
        "Multiple Inheritance",
        "در این درس موضوع «Multiple Inheritance» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Multiple Inheritance: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Multiple Inheritance: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class A:\n    def label(self):\n        return \"A\"\nclass B(A):\n    def label(self):\n        return \"B\"\nclass C(A):\n    def label(self):\n        return \"C\"\nclass D(B, C):\n    pass\n\nprint(D().label())\nprint([cls.__name__ for cls in D.__mro__])",
        "خروجی نمونه:\nB\n['D', 'B', 'C', 'A', 'object']",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1116,
        "Multilevel Inheritance",
        "در این درس موضوع «Multilevel Inheritance» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Multilevel Inheritance: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Multilevel Inheritance: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class A:\n    def label(self):\n        return \"A\"\nclass B(A):\n    def label(self):\n        return \"B\"\nclass C(A):\n    def label(self):\n        return \"C\"\nclass D(B, C):\n    pass\n\nprint(D().label())\nprint([cls.__name__ for cls in D.__mro__])",
        "خروجی نمونه:\nB\n['D', 'B', 'C', 'A', 'object']",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1117,
        "Hierarchical Inheritance",
        "در این درس موضوع «Hierarchical Inheritance» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Hierarchical Inheritance: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Hierarchical Inheritance: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class A:\n    def label(self):\n        return \"A\"\nclass B(A):\n    def label(self):\n        return \"B\"\nclass C(A):\n    def label(self):\n        return \"C\"\nclass D(B, C):\n    pass\n\nprint(D().label())\nprint([cls.__name__ for cls in D.__mro__])",
        "خروجی نمونه:\nB\n['D', 'B', 'C', 'A', 'object']",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1118,
        "Hybrid Inheritance",
        "در این درس موضوع «Hybrid Inheritance» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Hybrid Inheritance: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Hybrid Inheritance: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class A:\n    def label(self):\n        return \"A\"\nclass B(A):\n    def label(self):\n        return \"B\"\nclass C(A):\n    def label(self):\n        return \"C\"\nclass D(B, C):\n    pass\n\nprint(D().label())\nprint([cls.__name__ for cls in D.__mro__])",
        "خروجی نمونه:\nB\n['D', 'B', 'C', 'A', 'object']",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1119,
        "super() Function",
        "در این درس موضوع «super() Function» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["super() Function: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "super() Function: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f\"{self.name} makes a sound\"\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed\n    def speak(self):\n        return f\"{self.name} barks\"\n\ndog = Dog(\"Rex\", \"Labrador\")\nprint(dog.speak(), dog.breed)\nprint(isinstance(dog, Animal), issubclass(Dog, Animal))",
        "خروجی نمونه:\nRex barks Labrador\nTrue True",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1120,
        "Method Overriding",
        "در این درس موضوع «Method Overriding» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Method Overriding: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Method Overriding: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f\"{self.name} makes a sound\"\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed\n    def speak(self):\n        return f\"{self.name} barks\"\n\ndog = Dog(\"Rex\", \"Labrador\")\nprint(dog.speak(), dog.breed)\nprint(isinstance(dog, Animal), issubclass(Dog, Animal))",
        "خروجی نمونه:\nRex barks Labrador\nTrue True",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1121,
        "Attribute Overriding",
        "در این درس موضوع «Attribute Overriding» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Attribute Overriding: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Attribute Overriding: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f\"{self.name} makes a sound\"\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed\n    def speak(self):\n        return f\"{self.name} barks\"\n\ndog = Dog(\"Rex\", \"Labrador\")\nprint(dog.speak(), dog.breed)\nprint(isinstance(dog, Animal), issubclass(Dog, Animal))",
        "خروجی نمونه:\nRex barks Labrador\nTrue True",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1122,
        "Constructor Inheritance",
        "در این درس موضوع «Constructor Inheritance» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Constructor Inheritance: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Constructor Inheritance: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f\"{self.name} makes a sound\"\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed\n    def speak(self):\n        return f\"{self.name} barks\"\n\ndog = Dog(\"Rex\", \"Labrador\")\nprint(dog.speak(), dog.breed)\nprint(isinstance(dog, Animal), issubclass(Dog, Animal))",
        "خروجی نمونه:\nRex barks Labrador\nTrue True",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1123,
        "Method Resolution Order",
        "در این درس موضوع «Method Resolution Order» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Method Resolution Order: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Method Resolution Order: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class A:\n    def label(self):\n        return \"A\"\nclass B(A):\n    def label(self):\n        return \"B\"\nclass C(A):\n    def label(self):\n        return \"C\"\nclass D(B, C):\n    pass\n\nprint(D().label())\nprint([cls.__name__ for cls in D.__mro__])",
        "خروجی نمونه:\nB\n['D', 'B', 'C', 'A', 'object']",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1124,
        "MRO",
        "در این درس موضوع «MRO» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["MRO: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "MRO: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class A:\n    def label(self):\n        return \"A\"\nclass B(A):\n    def label(self):\n        return \"B\"\nclass C(A):\n    def label(self):\n        return \"C\"\nclass D(B, C):\n    pass\n\nprint(D().label())\nprint([cls.__name__ for cls in D.__mro__])",
        "خروجی نمونه:\nB\n['D', 'B', 'C', 'A', 'object']",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1125,
        "Polymorphism",
        "در این درس موضوع «Polymorphism» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Polymorphism: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Polymorphism: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Cat:\n    def speak(self):\n        return \"meow\"\nclass Robot:\n    def speak(self):\n        return \"beep\"\n\nfor entity in (Cat(), Robot()):\n    print(entity.speak())",
        "خروجی نمونه:\nmeow\nbeep",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1126,
        "Duck Typing",
        "در این درس موضوع «Duck Typing» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Duck Typing: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Duck Typing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Cat:\n    def speak(self):\n        return \"meow\"\nclass Robot:\n    def speak(self):\n        return \"beep\"\n\nfor entity in (Cat(), Robot()):\n    print(entity.speak())",
        "خروجی نمونه:\nmeow\nbeep",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1127,
        "Operator Polymorphism",
        "در این درس موضوع «Operator Polymorphism» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Operator Polymorphism: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Operator Polymorphism: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n    def __repr__(self):\n        return f\"Vector({self.x}, {self.y})\"\n\nprint(Vector(1, 2) + Vector(3, 4))",
        "خروجی نمونه:\nVector(4, 6)",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1128,
        "Method Polymorphism",
        "در این درس موضوع «Method Polymorphism» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Method Polymorphism: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Method Polymorphism: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Cat:\n    def speak(self):\n        return \"meow\"\nclass Robot:\n    def speak(self):\n        return \"beep\"\n\nfor entity in (Cat(), Robot()):\n    print(entity.speak())",
        "خروجی نمونه:\nmeow\nbeep",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1129,
        "Encapsulation",
        "در این درس موضوع «Encapsulation» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Encapsulation: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Encapsulation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width, self.height = width, height\n    def area(self):\n        return self.width * self.height\n\nprint(Rectangle(4, 5).area())\ntry:\n    Shape()\nexcept TypeError:\n    print(\"Shape is abstract\")",
        "خروجی نمونه:\n20\nShape is abstract",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1130,
        "Abstraction",
        "در این درس موضوع «Abstraction» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Abstraction: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Abstraction: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width, self.height = width, height\n    def area(self):\n        return self.width * self.height\n\nprint(Rectangle(4, 5).area())\ntry:\n    Shape()\nexcept TypeError:\n    print(\"Shape is abstract\")",
        "خروجی نمونه:\n20\nShape is abstract",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1131,
        "Abstract Base Classes",
        "در این درس موضوع «Abstract Base Classes» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Abstract Base Classes: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Abstract Base Classes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width, self.height = width, height\n    def area(self):\n        return self.width * self.height\n\nprint(Rectangle(4, 5).area())\ntry:\n    Shape()\nexcept TypeError:\n    print(\"Shape is abstract\")",
        "خروجی نمونه:\n20\nShape is abstract",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1132,
        "abc Module",
        "در این درس موضوع «abc Module» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["abc Module: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "abc Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width, self.height = width, height\n    def area(self):\n        return self.width * self.height\n\nprint(Rectangle(4, 5).area())\ntry:\n    Shape()\nexcept TypeError:\n    print(\"Shape is abstract\")",
        "خروجی نمونه:\n20\nShape is abstract",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1133,
        "ABC Class",
        "در این درس موضوع «ABC Class» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["ABC Class: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "ABC Class: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width, self.height = width, height\n    def area(self):\n        return self.width * self.height\n\nprint(Rectangle(4, 5).area())\ntry:\n    Shape()\nexcept TypeError:\n    print(\"Shape is abstract\")",
        "خروجی نمونه:\n20\nShape is abstract",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1134,
        "abstractmethod",
        "در این درس موضوع «abstractmethod» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["abstractmethod: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "abstractmethod: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width, self.height = width, height\n    def area(self):\n        return self.width * self.height\n\nprint(Rectangle(4, 5).area())\ntry:\n    Shape()\nexcept TypeError:\n    print(\"Shape is abstract\")",
        "خروجی نمونه:\n20\nShape is abstract",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1135,
        "Interface Design",
        "در این درس موضوع «Interface Design» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Interface Design: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Interface Design: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width, self.height = width, height\n    def area(self):\n        return self.width * self.height\n\nprint(Rectangle(4, 5).area())\ntry:\n    Shape()\nexcept TypeError:\n    print(\"Shape is abstract\")",
        "خروجی نمونه:\n20\nShape is abstract",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1136,
        "Protocol Classes",
        "در این درس موضوع «Protocol Classes» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Protocol Classes: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Protocol Classes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from typing import Protocol\n\nclass Runnable(Protocol):\n    def run(self) -> str: ...\n\nclass Job:\n    def run(self) -> str:\n        return \"done\"\n\ndef execute(item: Runnable) -> str:\n    return item.run()\n\nprint(execute(Job()))",
        "خروجی نمونه:\ndone",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1137,
        "Composition",
        "در این درس موضوع «Composition» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Composition: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Composition: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Engine:\n    def start(self):\n        return \"engine started\"\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n    def start(self):\n        return self.engine.start()\n\nclass LoggingMixin:\n    def log(self, message):\n        return f\"[LOG] {message}\"\n\nclass Service(LoggingMixin):\n    pass\n\nprint(Car().start())\nprint(Service().log(\"ready\"))",
        "خروجی نمونه:\nengine started\n[LOG] ready",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1138,
        "Aggregation",
        "در این درس موضوع «Aggregation» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Aggregation: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Aggregation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Engine:\n    def start(self):\n        return \"engine started\"\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n    def start(self):\n        return self.engine.start()\n\nclass LoggingMixin:\n    def log(self, message):\n        return f\"[LOG] {message}\"\n\nclass Service(LoggingMixin):\n    pass\n\nprint(Car().start())\nprint(Service().log(\"ready\"))",
        "خروجی نمونه:\nengine started\n[LOG] ready",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1139,
        "Mixins",
        "در این درس موضوع «Mixins» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Mixins: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Mixins: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Engine:\n    def start(self):\n        return \"engine started\"\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n    def start(self):\n        return self.engine.start()\n\nclass LoggingMixin:\n    def log(self, message):\n        return f\"[LOG] {message}\"\n\nclass Service(LoggingMixin):\n    pass\n\nprint(Car().start())\nprint(Service().log(\"ready\"))",
        "خروجی نمونه:\nengine started\n[LOG] ready",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

    add(1140,
        "Inheritance Best Practices",
        "در این درس موضوع «Inheritance Best Practices» را در بخش «ارث‌بری، چندریختی، انتزاع و ترکیب» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Inheritance Best Practices: جایگاه و کاربرد این موضوع را در «ارث‌بری، چندریختی، انتزاع و ترکیب» تشخیص دهید.", "Inheritance Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: ارث‌بری، چندریختی، انتزاع و ترکیب را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n    def yearly(self):\n        return self.salary * 12\n\nprint(Employee(\"Sara\", 5000).yearly())",
        "خروجی نمونه:\n60000",
        "ترکیب را بر ارث‌بری عمیق ترجیح دهید و برای قراردادها از Protocol یا ABC استفاده کنید.",
        "python");

})();
