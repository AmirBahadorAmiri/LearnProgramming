(function () {
    const add = csharpGroup("42. Database Programming");

    add(927,
        "Database Programming with C#",
        "در این درس «Database Programming with C#» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Database Programming with C#: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Database Programming with C#: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\nvar table = new DataTable(\"Users\");\ntable.Columns.Add(\"Id\", typeof(int));\ntable.Rows.Add(1);\nConsole.WriteLine($\"{table.TableName} rows={table.Rows.Count}\");",
        "Users rows=1",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(928,
        "ADO.NET",
        "در این درس «ADO.NET» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["ADO.NET: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "ADO.NET: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "// Focus: ADO.NET\nusing System;\nusing System.Data;\nusing System.Data.Common;\n\nvar table = new DataTable(\"Users\");\ntable.Columns.Add(\"Id\", typeof(int));\ntable.Rows.Add(1);\nConsole.WriteLine($\"{table.TableName} rows={table.Rows.Count}\");",
        "Users rows=1",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(929,
        "Database Connections",
        "در این درس «Database Connections» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Database Connections: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Database Connections: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\nvar builder = new DbConnectionStringBuilder();\nbuilder[\"Data Source\"] = \"app.db\";\nbuilder[\"Pooling\"] = true;\nConsole.WriteLine(builder.ConnectionString);",
        "Data Source=app.db;Pooling=True",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(930,
        "Connection Strings",
        "در این درس «Connection Strings» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Connection Strings: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Connection Strings: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "// Focus: Connection Strings\nusing System;\nusing System.Data;\nusing System.Data.Common;\n\nvar builder = new DbConnectionStringBuilder();\nbuilder[\"Data Source\"] = \"app.db\";\nbuilder[\"Pooling\"] = true;\nConsole.WriteLine(builder.ConnectionString);",
        "Data Source=app.db;Pooling=True",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(931,
        "DbConnection",
        "در این درس «DbConnection» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["DbConnection: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "DbConnection: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\nDbConnection? connection = null;\nConsole.WriteLine(connection is null ? \"DbConnection is an abstract base class\" : connection.State);",
        "DbConnection is an abstract base class",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(932,
        "DbCommand",
        "در این درس «DbCommand» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["DbCommand: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "DbCommand: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\nDbCommand? command = null;\nConsole.WriteLine(command is null ? \"Use provider command classes with DbCommand\" : command.CommandText);",
        "Use provider command classes with DbCommand",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(933,
        "DbParameter",
        "در این درس «DbParameter» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["DbParameter: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "DbParameter: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\nDbParameter? parameter = null;\nConsole.WriteLine(parameter is null ? \"DbParameter binds values safely\" : parameter.ParameterName);",
        "DbParameter binds values safely",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(934,
        "DbDataReader",
        "در این درس «DbDataReader» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["DbDataReader: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "DbDataReader: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\nDbDataReader? reader = null;\nConsole.WriteLine(reader is null ? \"DbDataReader streams rows forward-only\" : reader.FieldCount);",
        "DbDataReader streams rows forward-only",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(935,
        "DataTable and DataSet",
        "در این درس «DataTable and DataSet» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["DataTable and DataSet: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "DataTable and DataSet: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\nvar set = new DataSet(\"Shop\");\nvar products = new DataTable(\"Products\");\nproducts.Columns.Add(\"Name\", typeof(string));\nproducts.Rows.Add(\"Book\");\nset.Tables.Add(products);\nConsole.WriteLine($\"{set.Tables.Count} {set.Tables[\"Products\"]!.Rows.Count}\");",
        "1 1",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(936,
        "SQL Server Integration",
        "در این درس «SQL Server Integration» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["SQL Server Integration: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "SQL Server Integration: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\n// Add Microsoft.Data.SqlClient for SqlConnection and SqlCommand.\nvar builder = new DbConnectionStringBuilder();\nbuilder[\"Data Source\"] = \"localhost\";\nbuilder[\"Initial Catalog\"] = \"Shop\";\nbuilder[\"Integrated Security\"] = true;\nConsole.WriteLine(builder[\"Initial Catalog\"]);",
        "Shop",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(937,
        "SQLite Integration",
        "در این درس «SQLite Integration» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["SQLite Integration: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "SQLite Integration: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\n// Add Microsoft.Data.Sqlite for SqliteConnection.\nvar builder = new DbConnectionStringBuilder();\nbuilder[\"Data Source\"] = \"shop.db\";\nConsole.WriteLine(builder.ConnectionString);",
        "Data Source=shop.db",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(938,
        "PostgreSQL Integration",
        "در این درس «PostgreSQL Integration» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["PostgreSQL Integration: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "PostgreSQL Integration: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\n// Add Npgsql for PostgreSQL connections.\nvar builder = new DbConnectionStringBuilder();\nbuilder[\"Host\"] = \"localhost\";\nbuilder[\"Database\"] = \"shop\";\nConsole.WriteLine(builder[\"Database\"]);",
        "shop",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(939,
        "MySQL Integration",
        "در این درس «MySQL Integration» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["MySQL Integration: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "MySQL Integration: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\n// Add MySqlConnector or MySql.Data for MySQL connections.\nvar builder = new DbConnectionStringBuilder();\nbuilder[\"Server\"] = \"localhost\";\nbuilder[\"Database\"] = \"shop\";\nConsole.WriteLine(builder[\"Database\"]);",
        "shop",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(940,
        "Parameterized Queries",
        "در این درس «Parameterized Queries» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Parameterized Queries: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Parameterized Queries: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\n\nstring sql = \"SELECT * FROM Users WHERE Id = @id\";\nConsole.WriteLine(sql);\nConsole.WriteLine(\"Bind @id with a DbParameter instead of string concatenation.\");",
        "SELECT * FROM Users WHERE Id = @id\nBind @id with a DbParameter instead of string concatenation.",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(941,
        "Transactions",
        "در این درس «Transactions» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Transactions: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Transactions: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\n\n// Begin a transaction on a DbConnection, run commands, then Commit or Rollback.\nConsole.WriteLine(\"Transactions keep multiple operations atomic.\");",
        "Transactions keep multiple operations atomic.",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(942,
        "Connection Pooling",
        "در این درس «Connection Pooling» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Connection Pooling: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Connection Pooling: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Data;\nusing System.Data.Common;\n\nvar builder = new DbConnectionStringBuilder();\nbuilder[\"Data Source\"] = \"app.db\";\nbuilder[\"Pooling\"] = true;\nbuilder[\"Max Pool Size\"] = 100;\nConsole.WriteLine($\"{builder[\"Pooling\"]} {builder[\"Max Pool Size\"]}\");",
        "True 100",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(943,
        "Entity Framework Core",
        "در این درس «Entity Framework Core» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Entity Framework Core: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Entity Framework Core: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\n\n// Add Microsoft.EntityFrameworkCore and a provider package.\n// using var db = new AppDbContext();\n// var products = await db.Products.Where(p => p.Price > 10).ToListAsync();\nConsole.WriteLine(\"EF Core maps C# objects to database tables.\");",
        "EF Core maps C# objects to database tables.",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(944,
        "DbContext",
        "در این درس «DbContext» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["DbContext: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "DbContext: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\n\n// EF Core example:\n// public class AppDbContext : DbContext\n// {\n//     public DbSet<Product> Products => Set<Product>();\n// }\nConsole.WriteLine(\"DbContext manages the database session.\");",
        "DbContext manages the database session.",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(945,
        "DbSet",
        "در این درس «DbSet» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["DbSet: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "DbSet: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\n\n// EF Core example: db.Products.Add(product); await db.SaveChangesAsync();\nConsole.WriteLine(\"DbSet<T> represents a table in the model.\");",
        "DbSet<T> represents a table in the model.",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(946,
        "Entity Models",
        "در این درس «Entity Models» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Entity Models: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Entity Models: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\n\nvar product = new Product(1, \"Book\", 12m);\nConsole.WriteLine($\"{product.Id}:{product.Name}:{product.Price}\");\nrecord Product(int Id, string Name, decimal Price);",
        "1:Book:12",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(947,
        "Code-First",
        "در این درس «Code-First» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Code-First: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Code-First: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\n\n// Define entity classes first, then let EF Core create or update the database.\nvar product = new Product(1, \"Book\", 12m);\nConsole.WriteLine(product.Name);\nrecord Product(int Id, string Name, decimal Price);",
        "Book",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(948,
        "Database Migrations",
        "در این درس «Database Migrations» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Database Migrations: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Database Migrations: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "dotnet ef migrations add InitialCreate\ndotnet ef database update",
        "Build succeeded.\nApplying migration '20260101000000_InitialCreate'.",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "bash");

    add(949,
        "LINQ to Entities",
        "در این درس «LINQ to Entities» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["LINQ to Entities: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "LINQ to Entities: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "// Focus: LINQ to Entities\nusing System;\n\nConsole.WriteLine(\"EF Core translates LINQ expressions into SQL queries.\");",
        "EF Core translates LINQ expressions into SQL queries.",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(950,
        "Relationships and Navigation Properties",
        "در این درس «Relationships and Navigation Properties» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Relationships and Navigation Properties: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Relationships and Navigation Properties: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Linq;\n\nvar order = new Order(1, \"Ali\", new[] { new Product(\"Book\", 12m), new Product(\"Pen\", 2m) });\nConsole.WriteLine($\"{order.Customer} total={order.Products.Sum(p => p.Price)}\");\nrecord Product(string Name, decimal Price);\nrecord Order(int Id, string Customer, Product[] Products);",
        "Ali total=14",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(951,
        "Tracking and No-Tracking Queries",
        "در این درس «Tracking and No-Tracking Queries» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Tracking and No-Tracking Queries: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Tracking and No-Tracking Queries: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\n\n// EF Core: db.Products.AsNoTracking() reads rows without change tracking.\nConsole.WriteLine(\"Use AsNoTracking for read-only queries.\");",
        "Use AsNoTracking for read-only queries.",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

    add(952,
        "Repository Pattern and Data Access",
        "در این درس «Repository Pattern and Data Access» را بررسی می‌کنیم؛ C# با ADO.NET و Entity Framework Core به بانک اطلاعاتی متصل می‌شود.",
        ["Repository Pattern and Data Access: DbConnection، DbCommand و DbDataReader پایهٔ ADO.NET هستند.", "Repository Pattern and Data Access: EF Core با DbContext، DbSet و LINQ کار با داده را ساده می‌کند.", "کاربرد عملی: همیشه از پارامترها استفاده کنید تا SQL Injection رخ ندهد."],
        "using System;\nusing System.Collections.Generic;\n\nvar repo = new ProductRepository();\nrepo.Add(\"Book\");\nConsole.WriteLine(string.Join(\",\", repo.All()));\nclass ProductRepository\n{\n    private readonly List<string> _items = new();\n    public void Add(string name) => _items.Add(name);\n    public IReadOnlyList<string> All() => _items;\n}",
        "Book",
        "برای queryهای فقط‌خواندنی AsNoTracking را در نظر بگیرید.",
        "csharp");

})();
