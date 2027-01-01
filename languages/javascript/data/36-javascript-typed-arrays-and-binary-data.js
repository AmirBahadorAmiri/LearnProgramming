(function () {
    const add = jsGroup("36. JavaScript Typed Arrays and Binary Data");

    add(1271,
        "Introduction to Binary Data",
        "این درس به موضوع «Introduction to Binary Data» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Introduction to Binary Data: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Binary Data: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const buffer = new ArrayBuffer(8);\nconsole.log(buffer.byteLength);\nconst view = new Uint8Array(buffer);\nview[0] = 255;\nconsole.log(view[0]);\n// JavaScript lesson 1271: Introduction to Binary Data",
        "خروجی نمونه:\n8\n255\nنکته: خروجی مثال درس «Introduction to Binary Data» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1272,
        "ArrayBuffer",
        "این درس به موضوع «ArrayBuffer» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["ArrayBuffer: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "ArrayBuffer: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const buffer = new ArrayBuffer(8);\nconsole.log(buffer.byteLength);\nconst view = new Uint8Array(buffer);\nview[0] = 255;\nconsole.log(view[0]);\n// JavaScript lesson 1272: ArrayBuffer",
        "خروجی نمونه:\n8\n255\nنکته: خروجی مثال درس «ArrayBuffer» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1273,
        "SharedArrayBuffer",
        "این درس به موضوع «SharedArrayBuffer» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["SharedArrayBuffer: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "SharedArrayBuffer: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const buffer = new ArrayBuffer(8);\nconsole.log(buffer.byteLength);\nconst view = new Uint8Array(buffer);\nview[0] = 255;\nconsole.log(view[0]);\n// JavaScript lesson 1273: SharedArrayBuffer",
        "خروجی نمونه:\n8\n255\nنکته: خروجی مثال درس «SharedArrayBuffer» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1274,
        "Typed Arrays",
        "این درس به موضوع «Typed Arrays» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Typed Arrays: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Typed Arrays: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const bytes = new Uint8Array([10, 20, 30]);\nconsole.log(bytes);\nconsole.log(bytes.buffer.byteLength);\n// JavaScript lesson 1274: Typed Arrays",
        "خروجی نمونه:\nUint8Array(3) [ 10, 20, 30 ]\n3\nنکته: خروجی مثال درس «Typed Arrays» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1275,
        "Int8Array",
        "این درس به موضوع «Int8Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Int8Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Int8Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new Int8Array([1, 2, 3]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1275: Int8Array",
        "خروجی نمونه:\n[1, 2, 3]\n1\nنکته: خروجی مثال درس «Int8Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1276,
        "Uint8Array",
        "این درس به موضوع «Uint8Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Uint8Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Uint8Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new Uint8Array([1, 2, 3]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1276: Uint8Array",
        "خروجی نمونه:\n[1, 2, 3]\n1\nنکته: خروجی مثال درس «Uint8Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1277,
        "Uint8ClampedArray",
        "این درس به موضوع «Uint8ClampedArray» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Uint8ClampedArray: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Uint8ClampedArray: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new Uint8ClampedArray([255, 300, -5]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1277: Uint8ClampedArray",
        "خروجی نمونه:\n[255, 300, -5]\n1\nنکته: خروجی مثال درس «Uint8ClampedArray» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1278,
        "Int16Array",
        "این درس به موضوع «Int16Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Int16Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Int16Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new Int16Array([1, 2, 3]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1278: Int16Array",
        "خروجی نمونه:\n[1, 2, 3]\n2\nنکته: خروجی مثال درس «Int16Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1279,
        "Uint16Array",
        "این درس به موضوع «Uint16Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Uint16Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Uint16Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new Uint16Array([1, 2, 3]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1279: Uint16Array",
        "خروجی نمونه:\n[1, 2, 3]\n2\nنکته: خروجی مثال درس «Uint16Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1280,
        "Int32Array",
        "این درس به موضوع «Int32Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Int32Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Int32Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new Int32Array([1, 2, 3]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1280: Int32Array",
        "خروجی نمونه:\n[1, 2, 3]\n4\nنکته: خروجی مثال درس «Int32Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1281,
        "Uint32Array",
        "این درس به موضوع «Uint32Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Uint32Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Uint32Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new Uint32Array([1, 2, 3]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1281: Uint32Array",
        "خروجی نمونه:\n[1, 2, 3]\n4\nنکته: خروجی مثال درس «Uint32Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1282,
        "Float32Array",
        "این درس به موضوع «Float32Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Float32Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Float32Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new Float32Array([1.5, 2.5, 3.5]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1282: Float32Array",
        "خروجی نمونه:\n[1.5, 2.5, 3.5]\n4\nنکته: خروجی مثال درس «Float32Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1283,
        "Float64Array",
        "این درس به موضوع «Float64Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Float64Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Float64Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new Float64Array([1.5, 2.5, 3.5]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1283: Float64Array",
        "خروجی نمونه:\n[1.5, 2.5, 3.5]\n8\nنکته: خروجی مثال درس «Float64Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1284,
        "BigInt64Array",
        "این درس به موضوع «BigInt64Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["BigInt64Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "BigInt64Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new BigInt64Array([1n, 2n, 3n]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1284: BigInt64Array",
        "خروجی نمونه:\n[1n, 2n, 3n]\n8\nنکته: خروجی مثال درس «BigInt64Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1285,
        "BigUint64Array",
        "این درس به موضوع «BigUint64Array» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["BigUint64Array: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "BigUint64Array: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const typed = new BigUint64Array([1, 2, 3]);\nconsole.log(typed);\nconsole.log(typed.BYTES_PER_ELEMENT);\n// JavaScript lesson 1285: BigUint64Array",
        "خروجی نمونه:\n[1, 2, 3]\n1\nنکته: خروجی مثال درس «BigUint64Array» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1286,
        "DataView",
        "این درس به موضوع «DataView» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["DataView: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "DataView: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const buffer = new ArrayBuffer(8);\nconst view = new DataView(buffer);\nview.setInt32(0, 100);\nview.setFloat32(4, 1.5);\nconsole.log(view.getInt32(0), view.getFloat32(4));\n// JavaScript lesson 1286: DataView",
        "خروجی نمونه:\n100 1.5\nنکته: خروجی مثال درس «DataView» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1287,
        "Endianness",
        "این درس به موضوع «Endianness» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Endianness: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Endianness: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const buffer = new ArrayBuffer(2);\nconst view = new DataView(buffer);\nview.setUint16(0, 0x1234, true);\nconsole.log(view.getUint8(0).toString(16), view.getUint8(1).toString(16));\nconsole.log(view.getUint16(0, false).toString(16));\n// JavaScript lesson 1287: Endianness",
        "خروجی نمونه:\n34 12\n3412\nنکته: خروجی مثال درس «Endianness» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1288,
        "Binary Data Conversion",
        "این درس به موضوع «Binary Data Conversion» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Binary Data Conversion: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Binary Data Conversion: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const text = 'Hello';\nconst bytes = new TextEncoder().encode(text);\nconsole.log(bytes);\nconsole.log(new TextDecoder().decode(bytes));\n// JavaScript lesson 1288: Binary Data Conversion",
        "خروجی نمونه:\nUint8Array(5) [ 72, 101, 108, 108, 111 ]\nHello\nنکته: خروجی مثال درس «Binary Data Conversion» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1289,
        "Buffer Concepts",
        "این درس به موضوع «Buffer Concepts» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Buffer Concepts: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Buffer Concepts: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const buffer = Buffer.from('hello', 'utf8');\nconsole.log(buffer.toString('hex'));\nconsole.log(buffer.toString('utf8'));\n// JavaScript lesson 1289: Buffer Concepts",
        "خروجی نمونه:\n68656c6c6f\nhello\nنکته: خروجی مثال درس «Buffer Concepts» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1290,
        "Atomics Object",
        "این درس به موضوع «Atomics Object» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Atomics Object: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Atomics Object: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const shared = new Int32Array(new SharedArrayBuffer(4));\nAtomics.store(shared, 0, 5);\nAtomics.add(shared, 0, 3);\nconsole.log(Atomics.load(shared, 0));\n// JavaScript lesson 1290: Atomics Object",
        "خروجی نمونه:\n8\nنکته: خروجی مثال درس «Atomics Object» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1291,
        "Shared Memory",
        "این درس به موضوع «Shared Memory» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Shared Memory: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Shared Memory: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const shared = new SharedArrayBuffer(4);\nconst view = new Int32Array(shared);\nview[0] = 42;\nconsole.log(Atomics.load(view, 0));\n// JavaScript lesson 1291: Shared Memory",
        "خروجی نمونه:\n42\nنکته: خروجی مثال درس «Shared Memory» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

    add(1292,
        "Binary Data Processing",
        "این درس به موضوع «Binary Data Processing» در بخش آرایه‌های تایپ‌شده و داده دودویی می‌پردازد. ArrayBuffer، TypedArrayها، DataView، endianness، Buffer و Atomics را می‌شناسید.",
        ["Binary Data Processing: ساختار دودویی موردنظر را با بافر و نوع داده مشخص بسازید. در قالب مثال درس جاری تمرین می‌شود.", "Binary Data Processing: به اندازه هر نوع و ترتیب بایت‌ها (endianness) توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک ArrayBuffer بسازید و با Uint8Array و DataView بخوانید."],
        "const bytes = new Uint8Array([0x48, 0x69]);\nconst text = String.fromCharCode(...bytes);\nconsole.log(text);\nconst encoded = new TextEncoder().encode(text);\nconsole.log(encoded.join(','));\n// JavaScript lesson 1292: Binary Data Processing",
        "خروجی نمونه:\nHi\n72,105\nنکته: خروجی مثال درس «Binary Data Processing» را با مفهوم آن مقایسه کنید.",
        "برای داده باینری از TypedArrayها استفاده کنید و مرز و اندازه بافر را دقیق کنترل نمایید.",
        "javascript");

})();
