(function () {
    const add = javaGroup("48. Java Database Programming");

    add(1525,
        "Java Database Connectivity",
        "در این درس «Java Database Connectivity» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Database Connectivity: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Java Database Connectivity: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (Connection c = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n             Statement st = c.createStatement()) {\n            st.execute(\"CREATE TABLE t(id INTEGER)\");\n            System.out.println(\"جدول ساخته شد\");\n        }\n    }\n}\n// Java lesson 1525: Java Database Connectivity",
        "خروجی نمونه:\nجدول ساخته شد\nتوضیح: استفاده امن از JDBC با try-with-resources.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1526,
        "JDBC",
        "در این درس «JDBC» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["JDBC: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "JDBC: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (Connection c = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n             Statement st = c.createStatement()) {\n            st.execute(\"CREATE TABLE t(id INTEGER)\");\n            System.out.println(\"جدول ساخته شد\");\n        }\n    }\n}\n// Java lesson 1526: JDBC",
        "خروجی نمونه:\nجدول ساخته شد\nتوضیح: استفاده امن از JDBC با try-with-resources.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1527,
        "JDBC Architecture",
        "در این درس «JDBC Architecture» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["JDBC Architecture: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "JDBC Architecture: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "JDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\n# Java lesson 1527: JDBC Architecture",
        "خروجی نمونه:\nJDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\nتوضیح: معماری JDBC و انواع Statement.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1528,
        "JDBC Drivers",
        "در این درس «JDBC Drivers» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["JDBC Drivers: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "JDBC Drivers: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "JDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\n# Java lesson 1528: JDBC Drivers",
        "خروجی نمونه:\nJDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\nتوضیح: معماری JDBC و انواع Statement.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1529,
        "JDBC Driver Types",
        "در این درس «JDBC Driver Types» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["JDBC Driver Types: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "JDBC Driver Types: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "JDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\n# Java lesson 1529: JDBC Driver Types",
        "خروجی نمونه:\nJDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\nتوضیح: معماری JDBC و انواع Statement.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1530,
        "Database Connections",
        "در این درس «Database Connections» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Database Connections: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Database Connections: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        System.out.println(connection.isClosed());\n        connection.close();\n    }\n}\n// Java lesson 1530: Database Connections",
        "خروجی نمونه:\nfalse\nتوضیح: اتصال به پایگاه داده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1531,
        "DriverManager",
        "در این درس «DriverManager» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["DriverManager: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "DriverManager: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        System.out.println(connection.isClosed());\n        connection.close();\n    }\n}\n// Java lesson 1531: DriverManager",
        "خروجی نمونه:\nfalse\nتوضیح: اتصال به پایگاه داده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1532,
        "Connection Interface",
        "در این درس «Connection Interface» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Connection Interface: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Connection Interface: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        System.out.println(connection.isClosed());\n        connection.close();\n    }\n}\n// Java lesson 1532: Connection Interface",
        "خروجی نمونه:\nfalse\nتوضیح: اتصال به پایگاه داده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1533,
        "Statement Interface",
        "در این درس «Statement Interface» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Statement Interface: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Statement Interface: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "JDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\n# Java lesson 1533: Statement Interface",
        "خروجی نمونه:\nJDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\nتوضیح: معماری JDBC و انواع Statement.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1534,
        "PreparedStatement",
        "در این درس «PreparedStatement» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["PreparedStatement: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "PreparedStatement: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String sql = \"SELECT * FROM users WHERE name = ?\";\n        System.out.println(sql + \" پارامترها با setString مقداردهی می‌شوند.\");\n    }\n}\n// Java lesson 1534: PreparedStatement",
        "خروجی نمونه:\nSELECT * FROM users WHERE name = ? پارامترها با setString مقداردهی می‌شوند.\nتوضیح: جلوگیری از SQL Injection با PreparedStatement.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1535,
        "CallableStatement",
        "در این درس «CallableStatement» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["CallableStatement: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "CallableStatement: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "JDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\n# Java lesson 1535: CallableStatement",
        "خروجی نمونه:\nJDBC API → DriverManager → JDBC Driver → Database\nStatement برای SQL ساده، PreparedStatement برای پارامتر، CallableStatement برای Stored Procedure\nتوضیح: معماری JDBC و انواع Statement.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1536,
        "ResultSet",
        "در این درس «ResultSet» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ResultSet: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "ResultSet: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        Statement st = connection.createStatement();\n        st.executeUpdate(\"CREATE TABLE users(id INTEGER, name TEXT)\");\n        st.executeUpdate(\"INSERT INTO users VALUES(1, 'Ali')\");\n        ResultSet rs = st.executeQuery(\"SELECT name FROM users\");\n        if (rs.next()) System.out.println(rs.getString(\"name\"));\n        connection.close();\n    }\n}\n// Java lesson 1536: ResultSet",
        "خروجی نمونه:\nAli\nتوضیح: اجرای دستور SQL و خواندن ResultSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1537,
        "ResultSetMetaData",
        "در این درس «ResultSetMetaData» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ResultSetMetaData: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "ResultSetMetaData: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        Statement st = connection.createStatement();\n        st.executeUpdate(\"CREATE TABLE users(id INTEGER, name TEXT)\");\n        st.executeUpdate(\"INSERT INTO users VALUES(1, 'Ali')\");\n        ResultSet rs = st.executeQuery(\"SELECT name FROM users\");\n        if (rs.next()) System.out.println(rs.getString(\"name\"));\n        connection.close();\n    }\n}\n// Java lesson 1537: ResultSetMetaData",
        "خروجی نمونه:\nAli\nتوضیح: اجرای دستور SQL و خواندن ResultSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1538,
        "DatabaseMetaData",
        "در این درس «DatabaseMetaData» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["DatabaseMetaData: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "DatabaseMetaData: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        Statement st = connection.createStatement();\n        st.executeUpdate(\"CREATE TABLE users(id INTEGER, name TEXT)\");\n        st.executeUpdate(\"INSERT INTO users VALUES(1, 'Ali')\");\n        ResultSet rs = st.executeQuery(\"SELECT name FROM users\");\n        if (rs.next()) System.out.println(rs.getString(\"name\"));\n        connection.close();\n    }\n}\n// Java lesson 1538: DatabaseMetaData",
        "خروجی نمونه:\nAli\nتوضیح: اجرای دستور SQL و خواندن ResultSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1539,
        "Executing SQL Queries",
        "در این درس «Executing SQL Queries» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Executing SQL Queries: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Executing SQL Queries: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        Statement st = connection.createStatement();\n        st.executeUpdate(\"CREATE TABLE users(id INTEGER, name TEXT)\");\n        st.executeUpdate(\"INSERT INTO users VALUES(1, 'Ali')\");\n        ResultSet rs = st.executeQuery(\"SELECT name FROM users\");\n        if (rs.next()) System.out.println(rs.getString(\"name\"));\n        connection.close();\n    }\n}\n// Java lesson 1539: Executing SQL Queries",
        "خروجی نمونه:\nAli\nتوضیح: اجرای دستور SQL و خواندن ResultSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1540,
        "Executing SQL Updates",
        "در این درس «Executing SQL Updates» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Executing SQL Updates: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Executing SQL Updates: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        Statement st = connection.createStatement();\n        st.executeUpdate(\"CREATE TABLE users(id INTEGER, name TEXT)\");\n        st.executeUpdate(\"INSERT INTO users VALUES(1, 'Ali')\");\n        ResultSet rs = st.executeQuery(\"SELECT name FROM users\");\n        if (rs.next()) System.out.println(rs.getString(\"name\"));\n        connection.close();\n    }\n}\n// Java lesson 1540: Executing SQL Updates",
        "خروجی نمونه:\nAli\nتوضیح: اجرای دستور SQL و خواندن ResultSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1541,
        "Reading Query Results",
        "در این درس «Reading Query Results» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Reading Query Results: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Reading Query Results: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        Statement st = connection.createStatement();\n        st.executeUpdate(\"CREATE TABLE users(id INTEGER, name TEXT)\");\n        st.executeUpdate(\"INSERT INTO users VALUES(1, 'Ali')\");\n        ResultSet rs = st.executeQuery(\"SELECT name FROM users\");\n        if (rs.next()) System.out.println(rs.getString(\"name\"));\n        connection.close();\n    }\n}\n// Java lesson 1541: Reading Query Results",
        "خروجی نمونه:\nAli\nتوضیح: اجرای دستور SQL و خواندن ResultSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1542,
        "Inserting Records",
        "در این درس «Inserting Records» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Inserting Records: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Inserting Records: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        Statement st = connection.createStatement();\n        st.executeUpdate(\"CREATE TABLE users(id INTEGER, name TEXT)\");\n        st.executeUpdate(\"INSERT INTO users VALUES(1, 'Ali')\");\n        ResultSet rs = st.executeQuery(\"SELECT name FROM users\");\n        if (rs.next()) System.out.println(rs.getString(\"name\"));\n        connection.close();\n    }\n}\n// Java lesson 1542: Inserting Records",
        "خروجی نمونه:\nAli\nتوضیح: اجرای دستور SQL و خواندن ResultSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1543,
        "Updating Records",
        "در این درس «Updating Records» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Updating Records: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Updating Records: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        Statement st = connection.createStatement();\n        st.executeUpdate(\"CREATE TABLE users(id INTEGER, name TEXT)\");\n        st.executeUpdate(\"INSERT INTO users VALUES(1, 'Ali')\");\n        ResultSet rs = st.executeQuery(\"SELECT name FROM users\");\n        if (rs.next()) System.out.println(rs.getString(\"name\"));\n        connection.close();\n    }\n}\n// Java lesson 1543: Updating Records",
        "خروجی نمونه:\nAli\nتوضیح: اجرای دستور SQL و خواندن ResultSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1544,
        "Deleting Records",
        "در این درس «Deleting Records» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Deleting Records: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Deleting Records: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        Statement st = connection.createStatement();\n        st.executeUpdate(\"CREATE TABLE users(id INTEGER, name TEXT)\");\n        st.executeUpdate(\"INSERT INTO users VALUES(1, 'Ali')\");\n        ResultSet rs = st.executeQuery(\"SELECT name FROM users\");\n        if (rs.next()) System.out.println(rs.getString(\"name\"));\n        connection.close();\n    }\n}\n// Java lesson 1544: Deleting Records",
        "خروجی نمونه:\nAli\nتوضیح: اجرای دستور SQL و خواندن ResultSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1545,
        "Prepared Statements",
        "در این درس «Prepared Statements» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Prepared Statements: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Prepared Statements: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String sql = \"SELECT * FROM users WHERE name = ?\";\n        System.out.println(sql + \" پارامترها با setString مقداردهی می‌شوند.\");\n    }\n}\n// Java lesson 1545: Prepared Statements",
        "خروجی نمونه:\nSELECT * FROM users WHERE name = ? پارامترها با setString مقداردهی می‌شوند.\nتوضیح: جلوگیری از SQL Injection با PreparedStatement.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1546,
        "SQL Injection Prevention",
        "در این درس «SQL Injection Prevention» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["SQL Injection Prevention: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "SQL Injection Prevention: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String sql = \"SELECT * FROM users WHERE name = ?\";\n        System.out.println(sql + \" پارامترها با setString مقداردهی می‌شوند.\");\n    }\n}\n// Java lesson 1546: SQL Injection Prevention",
        "خروجی نمونه:\nSELECT * FROM users WHERE name = ? پارامترها با setString مقداردهی می‌شوند.\nتوضیح: جلوگیری از SQL Injection با PreparedStatement.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1547,
        "Batch Processing",
        "در این درس «Batch Processing» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Batch Processing: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Batch Processing: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"addBatch() و executeBatch() چند دستور را یکجا اجرا می‌کنند.\");\n    }\n}\n// Java lesson 1547: Batch Processing",
        "خروجی نمونه:\naddBatch() و executeBatch() چند دستور را یکجا اجرا می‌کنند.\nتوضیح: پردازش دسته‌ای JDBC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1548,
        "Transactions",
        "در این درس «Transactions» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Transactions: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Transactions: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        connection.setAutoCommit(false);\n        try (Statement st = connection.createStatement()) {\n            st.executeUpdate(\"CREATE TABLE t(id INTEGER)\");\n            connection.commit();\n            System.out.println(\"تراکنش ثبت شد\");\n        }\n        connection.close();\n    }\n}\n// Java lesson 1548: Transactions",
        "خروجی نمونه:\nتراکنش ثبت شد\nتوضیح: مدیریت تراکنش در JDBC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1549,
        "Commit",
        "در این درس «Commit» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Commit: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Commit: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        connection.setAutoCommit(false);\n        try (Statement st = connection.createStatement()) {\n            st.executeUpdate(\"CREATE TABLE t(id INTEGER)\");\n            connection.commit();\n            System.out.println(\"تراکنش ثبت شد\");\n        }\n        connection.close();\n    }\n}\n// Java lesson 1549: Commit",
        "خروجی نمونه:\nتراکنش ثبت شد\nتوضیح: مدیریت تراکنش در JDBC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1550,
        "Rollback",
        "در این درس «Rollback» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Rollback: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Rollback: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        connection.setAutoCommit(false);\n        try (Statement st = connection.createStatement()) {\n            st.executeUpdate(\"CREATE TABLE t(id INTEGER)\");\n            connection.commit();\n            System.out.println(\"تراکنش ثبت شد\");\n        }\n        connection.close();\n    }\n}\n// Java lesson 1550: Rollback",
        "خروجی نمونه:\nتراکنش ثبت شد\nتوضیح: مدیریت تراکنش در JDBC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1551,
        "Savepoints",
        "در این درس «Savepoints» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Savepoints: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Savepoints: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        connection.setAutoCommit(false);\n        try (Statement st = connection.createStatement()) {\n            st.executeUpdate(\"CREATE TABLE t(id INTEGER)\");\n            connection.commit();\n            System.out.println(\"تراکنش ثبت شد\");\n        }\n        connection.close();\n    }\n}\n// Java lesson 1551: Savepoints",
        "خروجی نمونه:\nتراکنش ثبت شد\nتوضیح: مدیریت تراکنش در JDBC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1552,
        "Auto-Commit",
        "در این درس «Auto-Commit» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Auto-Commit: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Auto-Commit: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        connection.setAutoCommit(false);\n        try (Statement st = connection.createStatement()) {\n            st.executeUpdate(\"CREATE TABLE t(id INTEGER)\");\n            connection.commit();\n            System.out.println(\"تراکنش ثبت شد\");\n        }\n        connection.close();\n    }\n}\n// Java lesson 1552: Auto-Commit",
        "خروجی نمونه:\nتراکنش ثبت شد\nتوضیح: مدیریت تراکنش در JDBC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1553,
        "Transaction Isolation",
        "در این درس «Transaction Isolation» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Transaction Isolation: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Transaction Isolation: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        connection.setAutoCommit(false);\n        try (Statement st = connection.createStatement()) {\n            st.executeUpdate(\"CREATE TABLE t(id INTEGER)\");\n            connection.commit();\n            System.out.println(\"تراکنش ثبت شد\");\n        }\n        connection.close();\n    }\n}\n// Java lesson 1553: Transaction Isolation",
        "خروجی نمونه:\nتراکنش ثبت شد\nتوضیح: مدیریت تراکنش در JDBC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1554,
        "Connection Pooling",
        "در این درس «Connection Pooling» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Connection Pooling: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Connection Pooling: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        System.out.println(connection.isClosed());\n        connection.close();\n    }\n}\n// Java lesson 1554: Connection Pooling",
        "خروجی نمونه:\nfalse\nتوضیح: اتصال به پایگاه داده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1555,
        "DataSource",
        "در این درس «DataSource» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["DataSource: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "DataSource: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        System.out.println(connection.isClosed());\n        connection.close();\n    }\n}\n// Java lesson 1555: DataSource",
        "خروجی نمونه:\nfalse\nتوضیح: اتصال به پایگاه داده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1556,
        "Database Connection Management",
        "در این درس «Database Connection Management» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Database Connection Management: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "Database Connection Management: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        System.out.println(connection.isClosed());\n        connection.close();\n    }\n}\n// Java lesson 1556: Database Connection Management",
        "خروجی نمونه:\nfalse\nتوضیح: اتصال به پایگاه داده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1557,
        "JDBC and MySQL",
        "در این درس «JDBC and MySQL» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["JDBC and MySQL: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "JDBC and MySQL: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -cp mysql-connector-j.jar:app.jar com.example.Main\n# Java lesson 1557: JDBC and MySQL",
        "خروجی نمونه:\nConnection به MySQL برقرار شد.\nتوضیح: اجرای برنامه JDBC با درایور MySQL.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1558,
        "JDBC and PostgreSQL",
        "در این درس «JDBC and PostgreSQL» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["JDBC and PostgreSQL: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "JDBC and PostgreSQL: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -cp postgresql.jar:app.jar com.example.Main\n# Java lesson 1558: JDBC and PostgreSQL",
        "خروجی نمونه:\nConnection به PostgreSQL برقرار شد.\nتوضیح: اجرای برنامه JDBC با درایور PostgreSQL.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1559,
        "JDBC and SQLite",
        "در این درس «JDBC and SQLite» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["JDBC and SQLite: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "JDBC and SQLite: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Connection connection = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n        System.out.println(connection.getMetaData().getDatabaseProductName());\n        connection.close();\n    }\n}\n// Java lesson 1559: JDBC and SQLite",
        "خروجی نمونه:\nSQLite\nتوضیح: اتصال به SQLite از طریق JDBC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1560,
        "JDBC and Oracle Database",
        "در این درس «JDBC and Oracle Database» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["JDBC and Oracle Database: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "JDBC and Oracle Database: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -cp ojdbc.jar:app.jar com.example.Main\n# Java lesson 1560: JDBC and Oracle Database",
        "خروجی نمونه:\nConnection به Oracle برقرار شد.\nتوضیح: اجرای برنامه JDBC با درایور Oracle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1561,
        "JDBC Best Practices",
        "در این درس «JDBC Best Practices» را بررسی می‌کنیم. در ادامه برنامه‌نویسی پایگاه داده (JDBC) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["JDBC Best Practices: شناخت مفاهیم بنیادی برنامه‌نویسی پایگاه داده (JDBC) و تفاوت آن با مفاهیم نزدیک.", "JDBC Best Practices: الگوهای درست استفاده از برنامه‌نویسی پایگاه داده (JDBC) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین برنامه‌نویسی پایگاه داده (JDBC) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.sql.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (Connection c = DriverManager.getConnection(\"jdbc:sqlite::memory:\");\n             Statement st = c.createStatement()) {\n            st.execute(\"CREATE TABLE t(id INTEGER)\");\n            System.out.println(\"جدول ساخته شد\");\n        }\n    }\n}\n// Java lesson 1561: JDBC Best Practices",
        "خروجی نمونه:\nجدول ساخته شد\nتوضیح: استفاده امن از JDBC با try-with-resources.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار برنامه‌نویسی پایگاه داده (JDBC) را با ورودی‌های مختلف بسنجید.",
        "java");

})();
