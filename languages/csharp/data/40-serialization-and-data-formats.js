(function () {
    const add = csharpGroup("40. Serialization and Data Formats");

    add(886,
        "Introduction to Serialization",
        "در این درس «Introduction to Serialization» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["Introduction to Serialization: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "Introduction to Serialization: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\nstring json = JsonSerializer.Serialize(new Item(\"book\", 12));\nvar item = JsonSerializer.Deserialize<Item>(json)!;\nConsole.WriteLine($\"{item.Name}:{item.Price}\");\nrecord Item(string Name, decimal Price);",
        "book:12",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(887,
        "Serialization and Deserialization",
        "در این درس «Serialization and Deserialization» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["Serialization and Deserialization: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "Serialization and Deserialization: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "// Focus: Serialization and Deserialization\nusing System;\nusing System.Text.Json;\n\nstring json = JsonSerializer.Serialize(new Item(\"book\", 12));\nvar item = JsonSerializer.Deserialize<Item>(json)!;\nConsole.WriteLine($\"{item.Name}:{item.Price}\");\nrecord Item(string Name, decimal Price);",
        "book:12",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(888,
        "System.Text.Json",
        "در این درس «System.Text.Json» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["System.Text.Json: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "System.Text.Json: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\nvar json = JsonSerializer.Serialize(new { Id = 1, Name = \"C#\" });\nConsole.WriteLine(json);",
        "{\"Id\":1,\"Name\":\"C#\"}",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(889,
        "JSON Serialization",
        "در این درس «JSON Serialization» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["JSON Serialization: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "JSON Serialization: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\nstring json = JsonSerializer.Serialize(new { Name = \"Ali\", Age = 30 });\nConsole.WriteLine(json);",
        "{\"Name\":\"Ali\",\"Age\":30}",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(890,
        "JSON Deserialization",
        "در این درس «JSON Deserialization» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["JSON Deserialization: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "JSON Deserialization: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\nvar person = JsonSerializer.Deserialize<Person>(\"{\\\"Name\\\":\\\"Sara\\\",\\\"Age\\\":22}\")!;\nConsole.WriteLine($\"{person.Name} {person.Age}\");\nrecord Person(string Name, int Age);",
        "Sara 22",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(891,
        "JsonSerializerOptions",
        "در این درس «JsonSerializerOptions» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["JsonSerializerOptions: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "JsonSerializerOptions: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\nvar options = new JsonSerializerOptions { WriteIndented = true, PropertyNamingPolicy = JsonNamingPolicy.CamelCase };\nConsole.WriteLine(JsonSerializer.Serialize(new { Name = \"C#\" }, options));",
        "{\n  \"name\": \"C#\"\n}",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(892,
        "Custom JSON Converters",
        "در این درس «Custom JSON Converters» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["Custom JSON Converters: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "Custom JSON Converters: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Text.Json;\nusing System.Text.Json.Serialization;\n\nvar options = new JsonSerializerOptions();\noptions.Converters.Add(new UpperStringConverter());\nConsole.WriteLine(JsonSerializer.Serialize(new { Name = \"csharp\" }, options));\nclass UpperStringConverter : JsonConverter<string>\n{\n    public override string Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options) => reader.GetString()!.ToUpperInvariant();\n    public override void Write(Utf8JsonWriter writer, string value, JsonSerializerOptions options) => writer.WriteStringValue(value.ToUpperInvariant());\n}",
        "{\"Name\":\"CSHARP\"}",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(893,
        "JSON Attributes",
        "در این درس «JSON Attributes» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["JSON Attributes: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "JSON Attributes: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Text.Json;\nusing System.Text.Json.Serialization;\n\nvar json = JsonSerializer.Serialize(new Product(\"Book\", 15, \"secret\"));\nConsole.WriteLine(json);\nrecord Product([property: JsonPropertyName(\"title\")] string Name, decimal Price, [property: JsonIgnore] string InternalCode);",
        "{\"title\":\"Book\",\"Price\":15}",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(894,
        "JSON Source Generation",
        "در این درس «JSON Source Generation» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["JSON Source Generation: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "JSON Source Generation: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\n// In a real project, enable source generation with a partial context:\n// [JsonSerializable(typeof(Person))]\n// internal partial class AppJsonContext : JsonSerializerContext { }\nConsole.WriteLine(JsonSerializer.Serialize(new Person(\"Ali\", 30)));\nrecord Person(string Name, int Age);",
        "{\"Name\":\"Ali\",\"Age\":30}",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(895,
        "XML Serialization",
        "در این درس «XML Serialization» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["XML Serialization: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "XML Serialization: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.IO;\n\nvar serializer = new System.Xml.Serialization.XmlSerializer(typeof(Book));\nusing var writer = new StringWriter();\nserializer.Serialize(writer, new Book { Title = \"C#\", Pages = 300 });\nConsole.WriteLine(writer.ToString()!.Contains(\"<Title>C#</Title>\"));\npublic class Book { public string Title { get; set; } = \"\"; public int Pages { get; set; } }",
        "True",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(896,
        "XmlSerializer",
        "در این درس «XmlSerializer» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["XmlSerializer: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "XmlSerializer: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.IO;\n\nvar serializer = new System.Xml.Serialization.XmlSerializer(typeof(Book));\nusing var reader = new StringReader(\"<Book><Title>C#</Title><Pages>300</Pages></Book>\");\nvar book = (Book)serializer.Deserialize(reader)!;\nConsole.WriteLine($\"{book.Title} {book.Pages}\");\npublic class Book { public string Title { get; set; } = \"\"; public int Pages { get; set; } }",
        "C# 300",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(897,
        "XML Documents and LINQ to XML",
        "در این درس «XML Documents and LINQ to XML» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["XML Documents and LINQ to XML: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "XML Documents and LINQ to XML: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Linq;\nusing System.Xml.Linq;\n\nvar doc = System.Xml.Linq.XDocument.Parse(\"<books><book id=\\\"1\\\">C#</book><book id=\\\"2\\\">LINQ</book></books>\");\nvar titles = doc.Descendants(\"book\").Select(e => e.Value);\nConsole.WriteLine(string.Join(\",\", titles));",
        "C#,LINQ",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(898,
        "Data Contract Serialization",
        "در این درس «Data Contract Serialization» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["Data Contract Serialization: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "Data Contract Serialization: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\n\nvar contact = new Contact { Name = \"Sara\" };\nConsole.WriteLine(contact.Name);\n[System.Runtime.Serialization.DataContract]\npublic class Contact { [System.Runtime.Serialization.DataMember] public string Name { get; set; } = \"\"; }",
        "Sara",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(899,
        "Binary Serialization Concepts",
        "در این درس «Binary Serialization Concepts» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["Binary Serialization Concepts: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "Binary Serialization Concepts: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing var ms = new MemoryStream();\nusing (var writer = new BinaryWriter(ms, System.Text.Encoding.UTF8, true)) { writer.Write(1); writer.Write(\"data\"); }\nConsole.WriteLine(ms.Length > 0);",
        "True",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(900,
        "BinaryFormatter Security and Deprecation",
        "در این درس «BinaryFormatter Security and Deprecation» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["BinaryFormatter Security and Deprecation: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "BinaryFormatter Security and Deprecation: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\n\n// BinaryFormatter is obsolete and disabled in .NET 8+ because untrusted data can execute code.\n// Use System.Text.Json, Protobuf, or MessagePack instead.\nConsole.WriteLine(\"BinaryFormatter is unsafe and deprecated.\");",
        "BinaryFormatter is unsafe and deprecated.",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(901,
        "Protobuf and Protocol Buffers",
        "در این درس «Protobuf and Protocol Buffers» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["Protobuf and Protocol Buffers: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "Protobuf and Protocol Buffers: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\n\n// Add the Google.Protobuf package and define messages in a .proto file.\n// Protobuf produces compact, fast binary payloads with a stable schema.\nConsole.WriteLine(\"Protobuf schema example: message User { string name = 1; int32 age = 2; }\");",
        "Protobuf schema example: message User { string name = 1; int32 age = 2; }",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(902,
        "MessagePack",
        "در این درس «MessagePack» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["MessagePack: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "MessagePack: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\n\n// Add the MessagePack package for compact binary serialization.\n// var bytes = MessagePackSerializer.Serialize(new { Name = \"Ali\" });\nConsole.WriteLine(\"MessagePack is a compact binary format.\");",
        "MessagePack is a compact binary format.",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(903,
        "YAML Libraries",
        "در این درس «YAML Libraries» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["YAML Libraries: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "YAML Libraries: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\n\n// Add YamlDotNet to serialize and deserialize YAML documents.\n// var yaml = new SerializerBuilder().Build().Serialize(person);\nConsole.WriteLine(\"YAML is human-readable data serialization.\");",
        "YAML is human-readable data serialization.",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(904,
        "Serialization Versioning",
        "در این درس «Serialization Versioning» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["Serialization Versioning: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "Serialization Versioning: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\nvar options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };\nvar person = JsonSerializer.Deserialize<Person>(\"{\\\"name\\\":\\\"Ali\\\"}\", options)!;\nConsole.WriteLine($\"{person.Name} {person.Age}\");\nrecord Person(string Name, int Age = 18);",
        "Ali 18",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

    add(905,
        "Serialization Best Practices",
        "در این درس «Serialization Best Practices» را بررسی می‌کنیم؛ Serialization داده را به قالبی قابل ذخیره یا انتقال تبدیل می‌کند.",
        ["Serialization Best Practices: System.Text.Json برای JSON سریع و امن گزینهٔ پیش‌فرض است.", "Serialization Best Practices: XML، Protobuf و MessagePack برای سناریوهای خاص کاربرد دارند.", "کاربرد عملی: برای قرارداد پایدار از versioning و گزینه‌های صریح استفاده کنید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Text.Json;\n\nvar options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true, WriteIndented = false };\nstring json = JsonSerializer.Serialize(new { Id = 1, Name = \"Safe\" }, options);\nConsole.WriteLine(JsonSerializer.Deserialize<Dictionary<string, object>>(json)!.Count);",
        "2",
        "BinaryFormatter ناامن و منسوخ است و نباید استفاده شود.",
        "csharp");

})();
