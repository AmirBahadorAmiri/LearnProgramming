(function () {
    const add = pythonGroup("53. Python REST APIs and Modern Web Frameworks");

    add(1561,
        "REST Architecture",
        "در این درس موضوع «REST Architecture» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["REST Architecture: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "REST Architecture: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI()\n\nitems = {1: {\"name\": \"Book\", \"price\": 20}}\n\n@app.get(\"/items\")\ndef list_items():\n    return list(items.values())\n\n@app.get(\"/items/{item_id}\")\ndef get_item(item_id: int):\n    return items.get(item_id, {\"detail\": \"Not found\"})\n\nprint(\"REST routes defined: GET /items and GET /items/{item_id}\")",
        "خروجی نمونه:\nREST routes defined: GET /items and GET /items/{item_id}",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1562,
        "RESTful API Design",
        "در این درس موضوع «RESTful API Design» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["RESTful API Design: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "RESTful API Design: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI()\n\nitems = {1: {\"name\": \"Book\", \"price\": 20}}\n\n@app.get(\"/items\")\ndef list_items():\n    return list(items.values())\n\n@app.get(\"/items/{item_id}\")\ndef get_item(item_id: int):\n    return items.get(item_id, {\"detail\": \"Not found\"})\n\nprint(\"REST routes defined: GET /items and GET /items/{item_id}\")",
        "خروجی نمونه:\nREST routes defined: GET /items and GET /items/{item_id}",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1563,
        "API Endpoints",
        "در این درس موضوع «API Endpoints» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Endpoints: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "API Endpoints: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI()\n\nitems = {1: {\"name\": \"Book\", \"price\": 20}}\n\n@app.get(\"/items\")\ndef list_items():\n    return list(items.values())\n\n@app.get(\"/items/{item_id}\")\ndef get_item(item_id: int):\n    return items.get(item_id, {\"detail\": \"Not found\"})\n\nprint(\"REST routes defined: GET /items and GET /items/{item_id}\")",
        "خروجی نمونه:\nREST routes defined: GET /items and GET /items/{item_id}",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1564,
        "HTTP Methods in REST",
        "در این درس موضوع «HTTP Methods in REST» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["HTTP Methods in REST: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "HTTP Methods in REST: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI()\n\nitems = {1: {\"name\": \"Book\", \"price\": 20}}\n\n@app.get(\"/items\")\ndef list_items():\n    return list(items.values())\n\n@app.get(\"/items/{item_id}\")\ndef get_item(item_id: int):\n    return items.get(item_id, {\"detail\": \"Not found\"})\n\nprint(\"REST routes defined: GET /items and GET /items/{item_id}\")",
        "خروجی نمونه:\nREST routes defined: GET /items and GET /items/{item_id}",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1565,
        "JSON API Responses",
        "در این درس موضوع «JSON API Responses» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON API Responses: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "JSON API Responses: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI()\n\nitems = {1: {\"name\": \"Book\", \"price\": 20}}\n\n@app.get(\"/items\")\ndef list_items():\n    return list(items.values())\n\n@app.get(\"/items/{item_id}\")\ndef get_item(item_id: int):\n    return items.get(item_id, {\"detail\": \"Not found\"})\n\nprint(\"REST routes defined: GET /items and GET /items/{item_id}\")",
        "خروجی نمونه:\nREST routes defined: GET /items and GET /items/{item_id}",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1566,
        "API Request Validation",
        "در این درس موضوع «API Request Validation» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Request Validation: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "API Request Validation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)\n\napp = FastAPI()\n\n@app.post(\"/items\", response_model=Item)\ndef create_item(item: Item):\n    return item\n\nprint(Item(name=\"Book\", price=20))",
        "خروجی نمونه:\nname='Book' price=20.0",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1567,
        "API Authentication",
        "در این درس موضوع «API Authentication» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Authentication: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "API Authentication: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import Depends, FastAPI, HTTPException, Header\n\ndef require_token(authorization: str = Header(default=\"\")):\n    if not authorization.startswith(\"Bearer \"):\n        raise HTTPException(status_code=401, detail=\"missing token\")\n    return authorization[7:]\n\napp = FastAPI()\n\n@app.get(\"/me\")\ndef me(token: str = Depends(require_token)):\n    return {\"token_length\": len(token)}\nprint(\"Bearer token dependency ready\")",
        "خروجی نمونه:\nBearer token dependency ready",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1568,
        "API Authorization",
        "در این درس موضوع «API Authorization» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Authorization: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "API Authorization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import Depends, FastAPI, HTTPException, Header\n\ndef require_token(authorization: str = Header(default=\"\")):\n    if not authorization.startswith(\"Bearer \"):\n        raise HTTPException(status_code=401, detail=\"missing token\")\n    return authorization[7:]\n\napp = FastAPI()\n\n@app.get(\"/me\")\ndef me(token: str = Depends(require_token)):\n    return {\"token_length\": len(token)}\nprint(\"Bearer token dependency ready\")",
        "خروجی نمونه:\nBearer token dependency ready",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1569,
        "Token Authentication",
        "در این درس موضوع «Token Authentication» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Token Authentication: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Token Authentication: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import Depends, FastAPI, HTTPException, Header\n\ndef require_token(authorization: str = Header(default=\"\")):\n    if not authorization.startswith(\"Bearer \"):\n        raise HTTPException(status_code=401, detail=\"missing token\")\n    return authorization[7:]\n\napp = FastAPI()\n\n@app.get(\"/me\")\ndef me(token: str = Depends(require_token)):\n    return {\"token_length\": len(token)}\nprint(\"Bearer token dependency ready\")",
        "خروجی نمونه:\nBearer token dependency ready",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1570,
        "JWT Authentication",
        "در این درس موضوع «JWT Authentication» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JWT Authentication: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "JWT Authentication: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from datetime import datetime, timedelta, timezone\nimport jwt\n\npayload = {\"sub\": \"user-1\", \"exp\": datetime.now(timezone.utc) + timedelta(hours=1)}\ntoken = jwt.encode(payload, \"secret\", algorithm=\"HS256\")\ndecoded = jwt.decode(token, \"secret\", algorithms=[\"HS256\"])\nprint(decoded[\"sub\"])",
        "خروجی نمونه:\nuser-1",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1571,
        "API Versioning",
        "در این درس موضوع «API Versioning» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Versioning: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "API Versioning: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI()\nv1 = FastAPI()\n\n@v1.get(\"/users\")\ndef users():\n    return {\"version\": 1, \"users\": []}\n\napp.mount(\"/api/v1\", v1)\nprint(\"API mounted at /api/v1\")",
        "خروجی نمونه:\nAPI mounted at /api/v1",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1572,
        "API Documentation",
        "در این درس موضوع «API Documentation» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Documentation: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "API Documentation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI(title=\"Shop API\", version=\"1.0.0\")\n\n@app.get(\"/health\")\ndef health():\n    return {\"status\": \"ok\"}\n\nprint(\"Swagger UI: /docs\")\nprint(\"OpenAPI JSON: /openapi.json\")",
        "خروجی نمونه:\nSwagger UI: /docs\nOpenAPI JSON: /openapi.json",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1573,
        "OpenAPI Specification",
        "در این درس موضوع «OpenAPI Specification» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["OpenAPI Specification: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "OpenAPI Specification: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI(title=\"Shop API\", version=\"1.0.0\")\n\n@app.get(\"/health\")\ndef health():\n    return {\"status\": \"ok\"}\n\nprint(\"Swagger UI: /docs\")\nprint(\"OpenAPI JSON: /openapi.json\")",
        "خروجی نمونه:\nSwagger UI: /docs\nOpenAPI JSON: /openapi.json",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1574,
        "Swagger UI",
        "در این درس موضوع «Swagger UI» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Swagger UI: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Swagger UI: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI(title=\"Shop API\", version=\"1.0.0\")\n\n@app.get(\"/health\")\ndef health():\n    return {\"status\": \"ok\"}\n\nprint(\"Swagger UI: /docs\")\nprint(\"OpenAPI JSON: /openapi.json\")",
        "خروجی نمونه:\nSwagger UI: /docs\nOpenAPI JSON: /openapi.json",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1575,
        "FastAPI Introduction",
        "در این درس موضوع «FastAPI Introduction» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["FastAPI Introduction: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "FastAPI Introduction: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)\n\napp = FastAPI()\n\n@app.post(\"/items\", response_model=Item)\ndef create_item(item: Item):\n    return item\n\nprint(Item(name=\"Book\", price=20))",
        "خروجی نمونه:\nname='Book' price=20.0",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1576,
        "FastAPI Application Structure",
        "در این درس موضوع «FastAPI Application Structure» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["FastAPI Application Structure: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "FastAPI Application Structure: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)\n\napp = FastAPI()\n\n@app.post(\"/items\", response_model=Item)\ndef create_item(item: Item):\n    return item\n\nprint(Item(name=\"Book\", price=20))",
        "خروجی نمونه:\nname='Book' price=20.0",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1577,
        "FastAPI Routing",
        "در این درس موضوع «FastAPI Routing» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["FastAPI Routing: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "FastAPI Routing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)\n\napp = FastAPI()\n\n@app.post(\"/items\", response_model=Item)\ndef create_item(item: Item):\n    return item\n\nprint(Item(name=\"Book\", price=20))",
        "خروجی نمونه:\nname='Book' price=20.0",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1578,
        "Path Parameters",
        "در این درس موضوع «Path Parameters» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Path Parameters: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Path Parameters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)\n\napp = FastAPI()\n\n@app.post(\"/items\", response_model=Item)\ndef create_item(item: Item):\n    return item\n\nprint(Item(name=\"Book\", price=20))",
        "خروجی نمونه:\nname='Book' price=20.0",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1579,
        "Query Parameters",
        "در این درس موضوع «Query Parameters» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Query Parameters: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Query Parameters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)\n\napp = FastAPI()\n\n@app.post(\"/items\", response_model=Item)\ndef create_item(item: Item):\n    return item\n\nprint(Item(name=\"Book\", price=20))",
        "خروجی نمونه:\nname='Book' price=20.0",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1580,
        "Request Body",
        "در این درس موضوع «Request Body» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Request Body: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Request Body: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)\n\napp = FastAPI()\n\n@app.post(\"/items\", response_model=Item)\ndef create_item(item: Item):\n    return item\n\nprint(Item(name=\"Book\", price=20))",
        "خروجی نمونه:\nname='Book' price=20.0",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1581,
        "Pydantic Models",
        "در این درس موضوع «Pydantic Models» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pydantic Models: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Pydantic Models: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)\n\napp = FastAPI()\n\n@app.post(\"/items\", response_model=Item)\ndef create_item(item: Item):\n    return item\n\nprint(Item(name=\"Book\", price=20))",
        "خروجی نمونه:\nname='Book' price=20.0",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1582,
        "Response Models",
        "در این درس موضوع «Response Models» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Response Models: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Response Models: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\nclass Item(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)\n\napp = FastAPI()\n\n@app.post(\"/items\", response_model=Item)\ndef create_item(item: Item):\n    return item\n\nprint(Item(name=\"Book\", price=20))",
        "خروجی نمونه:\nname='Book' price=20.0",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1583,
        "Dependency Injection",
        "در این درس موضوع «Dependency Injection» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dependency Injection: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Dependency Injection: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import Depends, FastAPI\n\ndef get_db():\n    return {\"connected\": True}\n\napp = FastAPI()\n\n@app.get(\"/status\")\ndef status(db=Depends(get_db)):\n    return db\nprint(\"Dependency injection configured\")",
        "خروجی نمونه:\nDependency injection configured",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1584,
        "Async Endpoints",
        "در این درس موضوع «Async Endpoints» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Async Endpoints: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Async Endpoints: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get(\"/items/{item_id}\")\nasync def read_item(item_id: int):\n    return {\"item_id\": item_id}\nprint(\"Async endpoint defined\")",
        "خروجی نمونه:\nAsync endpoint defined",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1585,
        "Background Tasks",
        "در این درس موضوع «Background Tasks» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Background Tasks: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Background Tasks: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import BackgroundTasks, FastAPI\n\napp = FastAPI()\n\ndef write_log(message: str):\n    print(\"log:\", message)\n\n@app.post(\"/notify\")\ndef notify(background_tasks: BackgroundTasks):\n    background_tasks.add_task(write_log, \"new user\")\n    return {\"queued\": True}\nprint(\"Background task route ready\")",
        "خروجی نمونه:\nBackground task route ready",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1586,
        "WebSocket APIs",
        "در این درس موضوع «WebSocket APIs» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["WebSocket APIs: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "WebSocket APIs: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi import FastAPI, WebSocket\n\napp = FastAPI()\n\n@app.websocket(\"/ws\")\nasync def websocket_endpoint(websocket: WebSocket):\n    await websocket.accept()\n    await websocket.send_text(\"hello\")\n    await websocket.close()\nprint(\"WebSocket route ready\")",
        "خروجی نمونه:\nWebSocket route ready",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1587,
        "Django REST Framework",
        "در این درس موضوع «Django REST Framework» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django REST Framework: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Django REST Framework: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# serializers.py\n# from rest_framework import serializers\n# from .models import Book\n#\n# class BookSerializer(serializers.ModelSerializer):\n#     class Meta:\n#         model = Book\n#         fields = [\"id\", \"title\", \"author\"]\nprint(\"Django REST Framework serializer ready\")",
        "خروجی نمونه:\nDjango REST Framework serializer ready",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1588,
        "Flask REST APIs",
        "در این درس موضوع «Flask REST APIs» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Flask REST APIs: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "Flask REST APIs: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, jsonify, request\n\napp = Flask(__name__)\n\n@app.post(\"/api/items\")\ndef create_item():\n    data = request.get_json()\n    return jsonify({\"created\": data}), 201\nprint(\"Flask JSON endpoint ready\")",
        "خروجی نمونه:\nFlask JSON endpoint ready",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1589,
        "API Testing",
        "در این درس موضوع «API Testing» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Testing: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "API Testing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from fastapi.testclient import TestClient\nfrom fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get(\"/ping\")\ndef ping():\n    return {\"ok\": True}\n\nclient = TestClient(app)\nresponse = client.get(\"/ping\")\nprint(response.status_code, response.json())",
        "خروجی نمونه:\n200 {'ok': True}",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "python");

    add(1590,
        "API Deployment",
        "در این درس موضوع «API Deployment» را در بخش «REST، FastAPI، Pydantic، احراز هویت و استقرار» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Deployment: جایگاه و کاربرد این موضوع را در «REST، FastAPI، Pydantic، احراز هویت و استقرار» تشخیص دهید.", "API Deployment: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: REST، FastAPI، Pydantic، احراز هویت و استقرار را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "uvicorn app:app --host 0.0.0.0 --port 8000 --workers 2",
        "خروجی نمونه:\nUvicorn running on http://0.0.0.0:8000",
        "قرارداد API را مستند و نسخه‌بندی کنید، ورودی را با مدل اعتبارسنجی نمایید و خطاها را استاندارد برگردانید.",
        "bash");

})();
