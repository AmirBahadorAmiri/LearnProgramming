(function () {
    const add = csharpGroup("39. File Handling and Streams");

    add(861,
        "File Handling in C#",
        "در این درس «File Handling in C#» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["File Handling in C#: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "File Handling in C#: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-io-demo.txt\");\nFile.WriteAllText(path, \"hello file\");\nConsole.WriteLine(File.ReadAllText(path));\nFile.Delete(path);",
        "hello file",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(862,
        "System.IO Namespace",
        "در این درس «System.IO Namespace» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["System.IO Namespace: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "System.IO Namespace: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "// Focus: System.IO Namespace\nusing System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-io-demo.txt\");\nFile.WriteAllText(path, \"hello file\");\nConsole.WriteLine(File.ReadAllText(path));\nFile.Delete(path);",
        "hello file",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(863,
        "File Class",
        "در این درس «File Class» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["File Class: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "File Class: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-file-class.txt\");\nFile.WriteAllText(path, \"content\");\nConsole.WriteLine(File.Exists(path));\nFile.Delete(path);",
        "True",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(864,
        "Directory Class",
        "در این درس «Directory Class» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Directory Class: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Directory Class: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring dir = Path.Combine(Path.GetTempPath(), \"csharp-dir-demo\");\nDirectory.CreateDirectory(dir);\nConsole.WriteLine(Directory.Exists(dir));\nDirectory.Delete(dir);",
        "True",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(865,
        "FileInfo",
        "در این درس «FileInfo» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["FileInfo: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "FileInfo: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-fileinfo.txt\");\nFile.WriteAllText(path, \"abc\");\nvar info = new FileInfo(path);\nConsole.WriteLine($\"{info.Name} {info.Length}\");\nFile.Delete(path);",
        "csharp-fileinfo.txt 3",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(866,
        "DirectoryInfo",
        "در این درس «DirectoryInfo» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["DirectoryInfo: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "DirectoryInfo: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring dir = Path.Combine(Path.GetTempPath(), \"csharp-dirinfo\");\nDirectory.CreateDirectory(dir);\nvar info = new DirectoryInfo(dir);\nConsole.WriteLine(info.Exists);\nDirectory.Delete(dir);",
        "True",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(867,
        "Path Class",
        "در این درس «Path Class» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Path Class: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Path Class: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(\"data\", \"reports\", \"report.txt\");\nConsole.WriteLine(Path.GetFileName(path));\nConsole.WriteLine(Path.GetExtension(path));",
        "report.txt\n.txt",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(868,
        "File and Directory Existence",
        "در این درس «File and Directory Existence» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["File and Directory Existence: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "File and Directory Existence: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-missing.txt\");\nConsole.WriteLine($\"{File.Exists(path)} {Directory.Exists(Path.GetDirectoryName(path))}\");",
        "False True",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(869,
        "Creating Files",
        "در این درس «Creating Files» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Creating Files: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Creating Files: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-create.txt\");\nusing (File.Create(path)) { }\nConsole.WriteLine(File.Exists(path));\nFile.Delete(path);",
        "True",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(870,
        "Reading Files",
        "در این درس «Reading Files» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Reading Files: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Reading Files: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-read.txt\");\nFile.WriteAllText(path, \"read me\");\nConsole.WriteLine(File.ReadAllText(path));\nFile.Delete(path);",
        "read me",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(871,
        "Writing Files",
        "در این درس «Writing Files» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Writing Files: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Writing Files: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-write.txt\");\nFile.WriteAllLines(path, new[] { \"line1\", \"line2\" });\nConsole.WriteLine(File.ReadAllLines(path).Length);\nFile.Delete(path);",
        "2",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(872,
        "Appending to Files",
        "در این درس «Appending to Files» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Appending to Files: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Appending to Files: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-append.txt\");\nFile.WriteAllText(path, \"a\");\nFile.AppendAllText(path, \"b\");\nConsole.WriteLine(File.ReadAllText(path));\nFile.Delete(path);",
        "ab",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(873,
        "Copying Files",
        "در این درس «Copying Files» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Copying Files: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Copying Files: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring src = Path.Combine(Path.GetTempPath(), \"csharp-src.txt\");\nstring dst = Path.Combine(Path.GetTempPath(), \"csharp-dst.txt\");\nFile.WriteAllText(src, \"copy\");\nFile.Copy(src, dst, true);\nConsole.WriteLine(File.ReadAllText(dst));\nFile.Delete(src); File.Delete(dst);",
        "copy",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(874,
        "Moving Files",
        "در این درس «Moving Files» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Moving Files: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Moving Files: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring src = Path.Combine(Path.GetTempPath(), \"csharp-move-a.txt\");\nstring dst = Path.Combine(Path.GetTempPath(), \"csharp-move-b.txt\");\nFile.WriteAllText(src, \"move\");\nFile.Move(src, dst, true);\nConsole.WriteLine(File.Exists(dst));\nFile.Delete(dst);",
        "True",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(875,
        "Deleting Files",
        "در این درس «Deleting Files» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Deleting Files: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Deleting Files: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-delete.txt\");\nFile.WriteAllText(path, \"x\");\nFile.Delete(path);\nConsole.WriteLine(File.Exists(path));",
        "False",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(876,
        "File Streams",
        "در این درس «File Streams» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["File Streams: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "File Streams: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-stream.bin\");\nusing (var fs = new FileStream(path, FileMode.Create, FileAccess.Write)) { fs.WriteByte(65); }\nConsole.WriteLine(new FileInfo(path).Length);\nFile.Delete(path);",
        "1",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(877,
        "FileStream",
        "در این درس «FileStream» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["FileStream: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "FileStream: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-filestream.txt\");\nusing (var fs = new FileStream(path, FileMode.Create)) { var bytes = System.Text.Encoding.UTF8.GetBytes(\"stream\"); fs.Write(bytes); }\nConsole.WriteLine(File.ReadAllText(path));\nFile.Delete(path);",
        "stream",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(878,
        "MemoryStream",
        "در این درس «MemoryStream» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["MemoryStream: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "MemoryStream: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing var ms = new MemoryStream();\nms.Write(new byte[] { 1, 2, 3 });\nConsole.WriteLine(ms.Length);",
        "3",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(879,
        "BufferedStream",
        "در این درس «BufferedStream» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["BufferedStream: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "BufferedStream: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing var ms = new MemoryStream();\nusing var buffered = new BufferedStream(ms);\nbuffered.WriteByte(42);\nbuffered.Flush();\nConsole.WriteLine(ms.Length);",
        "1",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(880,
        "StreamReader",
        "در این درس «StreamReader» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["StreamReader: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "StreamReader: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing var ms = new MemoryStream(System.Text.Encoding.UTF8.GetBytes(\"line1\\nline2\"));\nusing var reader = new StreamReader(ms);\nConsole.WriteLine(reader.ReadLine());",
        "line1",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(881,
        "StreamWriter",
        "در این درس «StreamWriter» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["StreamWriter: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "StreamWriter: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing var ms = new MemoryStream();\nusing (var writer = new StreamWriter(ms, leaveOpen: true)) { writer.Write(\"saved\"); }\nConsole.WriteLine(System.Text.Encoding.UTF8.GetString(ms.ToArray()));",
        "saved",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(882,
        "BinaryReader",
        "در این درس «BinaryReader» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["BinaryReader: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "BinaryReader: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing var ms = new MemoryStream();\nusing (var writer = new BinaryWriter(ms, System.Text.Encoding.UTF8, true)) { writer.Write(42); }\nms.Position = 0;\nusing var reader = new BinaryReader(ms);\nConsole.WriteLine(reader.ReadInt32());",
        "42",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(883,
        "BinaryWriter",
        "در این درس «BinaryWriter» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["BinaryWriter: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "BinaryWriter: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing var ms = new MemoryStream();\nusing (var writer = new BinaryWriter(ms, System.Text.Encoding.UTF8, true)) { writer.Write(7); writer.Write(\"ok\"); }\nConsole.WriteLine(ms.Length > 0);",
        "True",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(884,
        "Stream Compression",
        "در این درس «Stream Compression» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Stream Compression: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Stream Compression: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing var output = new MemoryStream();\nusing (var gzip = new System.IO.Compression.GZipStream(output, System.IO.Compression.CompressionLevel.SmallestSize, true))\n{\n    var data = System.Text.Encoding.UTF8.GetBytes(\"hello compression\");\n    gzip.Write(data);\n}\nConsole.WriteLine(output.Length > 0);",
        "True",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

    add(885,
        "Asynchronous File I/O",
        "در این درس «Asynchronous File I/O» را بررسی می‌کنیم؛ System.IO و streamها خواندن، نوشتن و مدیریت فایل‌ها را ممکن می‌کنند.",
        ["Asynchronous File I/O: File، Directory، Path و FileInfo عملیات رایج فایل‌سیستم را ساده می‌کنند.", "Asynchronous File I/O: FileStream، MemoryStream و StreamReader/Writer جریان داده را مدیریت می‌کنند.", "کاربرد عملی: برای فایل‌های بزرگ از I/O غیرهمزمان و using استفاده کنید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-async.txt\");\nawait File.WriteAllTextAsync(path, \"async file\");\nConsole.WriteLine(await File.ReadAllTextAsync(path));\nFile.Delete(path);",
        "async file",
        "مسیرها را با Path.Combine بسازید تا وابسته به سیستم‌عامل نباشند.",
        "csharp");

})();
