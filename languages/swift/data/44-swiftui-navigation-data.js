(function () {
    const add = swiftGroup("44. SwiftUI Navigation, Data Flow and UI Features");

    add(1584,
        "SwiftUI Navigation",
        "SwiftUI Navigation: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["SwiftUI Navigation: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "SwiftUI Navigation: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Navigation\nimport SwiftUI\\nstruct NavRoot: View {\\n    var body: some View { NavigationStack { NavigationLink(\"Detail\") { Text(\"Detail\") } } }\\n}\\nprint(\"Navigation ready\")",
        "Navigation ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «SwiftUI Navigation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1585,
        "NavigationStack",
        "NavigationStack: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["NavigationStack: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "NavigationStack: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// NavigationStack\nimport SwiftUI\\nstruct NavDemo: View {\\n    @State private var path = NavigationPath()\\n    var body: some View {\\n        NavigationStack(path: $path) {\\n            Text(\"Home\").navigationDestination(for: Int.self) { Text(\"\\($0)\") }\\n        }\\n    }\\n}\\nprint(\"NavigationStack path ready\")",
        "NavigationStack path ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «NavigationStack» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1586,
        "NavigationSplitView",
        "NavigationSplitView: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["NavigationSplitView: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "NavigationSplitView: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// NavigationSplitView\nimport SwiftUI\\nstruct SplitDemo: View {\\n    var body: some View { NavigationSplitView { Text(\"Sidebar\") } detail: { Text(\"Detail\") } }\\n}\\nprint(\"NavigationSplitView ready\")",
        "NavigationSplitView ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «NavigationSplitView» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1587,
        "NavigationLink",
        "NavigationLink: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["NavigationLink: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "NavigationLink: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// NavigationLink\nimport SwiftUI\\nstruct NavDemo: View {\\n    @State private var path = NavigationPath()\\n    var body: some View {\\n        NavigationStack(path: $path) {\\n            Text(\"Home\").navigationDestination(for: Int.self) { Text(\"\\($0)\") }\\n        }\\n    }\\n}\\nprint(\"NavigationStack path ready\")",
        "NavigationStack path ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «NavigationLink» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1588,
        "navigationDestination()",
        "navigationDestination(): این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["navigationDestination(): NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "navigationDestination(): State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// navigationDestination()\nimport SwiftUI\\nstruct NavDemo: View {\\n    @State private var path = NavigationPath()\\n    var body: some View {\\n        NavigationStack(path: $path) {\\n            Text(\"Home\").navigationDestination(for: Int.self) { Text(\"\\($0)\") }\\n        }\\n    }\\n}\\nprint(\"NavigationStack path ready\")",
        "NavigationStack path ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «navigationDestination()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1589,
        "Programmatic Navigation",
        "Programmatic Navigation: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Programmatic Navigation: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Programmatic Navigation: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Programmatic Navigation\nimport SwiftUI\\nstruct NavDemo: View {\\n    @State private var path = NavigationPath()\\n    var body: some View {\\n        NavigationStack(path: $path) {\\n            Text(\"Home\").navigationDestination(for: Int.self) { Text(\"\\($0)\") }\\n        }\\n    }\\n}\\nprint(\"NavigationStack path ready\")",
        "NavigationStack path ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Programmatic Navigation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1590,
        "Navigation Paths",
        "Navigation Paths: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Navigation Paths: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Navigation Paths: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Navigation Paths\nimport SwiftUI\\nstruct NavDemo: View {\\n    @State private var path = NavigationPath()\\n    var body: some View {\\n        NavigationStack(path: $path) {\\n            Text(\"Home\").navigationDestination(for: Int.self) { Text(\"\\($0)\") }\\n        }\\n    }\\n}\\nprint(\"NavigationStack path ready\")",
        "NavigationStack path ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Navigation Paths» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1591,
        "TabView",
        "TabView: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["TabView: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "TabView: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TabView\nimport SwiftUI\\nstruct Tabs: View {\\n    var body: some View { TabView { Text(\"Home\").tabItem { Label(\"Home\", systemImage: \"house\") } } }\\n}\\nprint(\"TabView ready\")",
        "TabView ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «TabView» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1592,
        "Sheets",
        "Sheets: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Sheets: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Sheets: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Sheets\nimport SwiftUI\\nstruct SheetDemo: View {\\n    @State private var shown = false\\n    var body: some View { Button(\"Open\") { shown = true }.sheet(isPresented: $shown) { Text(\"Sheet\") } }\\n}\\nprint(\"Sheet ready\")",
        "Sheet ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Sheets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1593,
        "sheet()",
        "sheet(): این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["sheet(): NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "sheet(): State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// sheet()\nimport SwiftUI\\nstruct SheetDemo: View {\\n    @State private var shown = false\\n    var body: some View { Button(\"Open\") { shown = true }.sheet(isPresented: $shown) { Text(\"Sheet\") } }\\n}\\nprint(\"Sheet ready\")",
        "Sheet ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «sheet()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1594,
        "Popovers",
        "Popovers: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Popovers: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Popovers: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Popovers\nimport SwiftUI\\nstruct CoverDemo: View {\\n    @State private var shown = false\\n    var body: some View { Button(\"Cover\") { shown = true }.fullScreenCover(isPresented: $shown) { Text(\"Cover\") } }\\n}\\nprint(\"Full-screen cover ready\")",
        "Full-screen cover ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Popovers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1595,
        "Full-Screen Covers",
        "Full-Screen Covers: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Full-Screen Covers: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Full-Screen Covers: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Full-Screen Covers\nimport SwiftUI\\nstruct CoverDemo: View {\\n    @State private var shown = false\\n    var body: some View { Button(\"Cover\") { shown = true }.fullScreenCover(isPresented: $shown) { Text(\"Cover\") } }\\n}\\nprint(\"Full-screen cover ready\")",
        "Full-screen cover ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Full-Screen Covers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1596,
        "Alerts",
        "Alerts: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Alerts: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Alerts: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Alerts\nimport SwiftUI\\nstruct AlertDemo: View {\\n    @State private var shown = false\\n    var body: some View { Button(\"Alert\") { shown = true }.alert(\"Title\", isPresented: $shown) { Button(\"OK\") {} } }\\n}\\nprint(\"Alert ready\")",
        "Alert ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Alerts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1597,
        "Confirmation Dialogs",
        "Confirmation Dialogs: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Confirmation Dialogs: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Confirmation Dialogs: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Confirmation Dialogs\nimport SwiftUI\\nstruct AlertDemo: View {\\n    @State private var shown = false\\n    var body: some View { Button(\"Alert\") { shown = true }.alert(\"Title\", isPresented: $shown) { Button(\"OK\") {} } }\\n}\\nprint(\"Alert ready\")",
        "Alert ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Confirmation Dialogs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1598,
        "Toolbars",
        "Toolbars: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Toolbars: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Toolbars: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Toolbars\nimport SwiftUI\\nstruct ToolbarDemo: View {\\n    var body: some View { Text(\"Screen\").toolbar { ToolbarItem { Button(\"Add\") {} } } }\\n}\\nprint(\"Toolbar ready\")",
        "Toolbar ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Toolbars» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1599,
        "Toolbar Items",
        "Toolbar Items: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Toolbar Items: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Toolbar Items: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Toolbar Items\nimport SwiftUI\\nstruct ToolbarDemo: View {\\n    var body: some View { Text(\"Screen\").toolbar { ToolbarItem { Button(\"Add\") {} } } }\\n}\\nprint(\"Toolbar ready\")",
        "Toolbar ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Toolbar Items» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1600,
        "Deep Linking",
        "Deep Linking: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Deep Linking: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Deep Linking: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Deep Linking\nimport Foundation\\nlet url = URL(string: \"myapp://profile/42\")!\\nprint(url.scheme ?? \"\", url.path)",
        "myapp /42",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Deep Linking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1601,
        "SwiftUI Data Flow",
        "SwiftUI Data Flow: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["SwiftUI Data Flow: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "SwiftUI Data Flow: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Data Flow\nimport SwiftUI\\nstruct CounterView: View {\\n    @State private var count = 0\\n    var body: some View { Button(\"\\(count)\") { count += 1 } }\\n}\\nprint(\"State ready\")",
        "State ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «SwiftUI Data Flow» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1602,
        "@State",
        "@State: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["@State: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "@State: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @State\nimport SwiftUI\\nstruct CounterView: View {\\n    @State private var count = 0\\n    var body: some View { Button(\"\\(count)\") { count += 1 } }\\n}\\nprint(\"State ready\")",
        "State ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «@State» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1603,
        "@Binding",
        "@Binding: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["@Binding: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "@Binding: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @Binding\nimport SwiftUI\\nstruct Child: View {\\n    @Binding var value: Int\\n    var body: some View { Text(\"\\(value)\") }\\n}\\nprint(\"Binding ready\")",
        "Binding ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «@Binding» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1604,
        "@StateObject",
        "@StateObject: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["@StateObject: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "@StateObject: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @StateObject\nimport SwiftUI\\nfinal class Store: ObservableObject { @Published var value = 0 }\\nstruct Root: View {\\n    @StateObject private var store = Store()\\n    var body: some View { Text(\"\\(store.value)\") }\\n}\\nprint(\"ObservableObject flow ready\")",
        "ObservableObject flow ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «@StateObject» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1605,
        "@ObservedObject",
        "@ObservedObject: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["@ObservedObject: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "@ObservedObject: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @ObservedObject\nimport SwiftUI\\nfinal class Store: ObservableObject { @Published var value = 0 }\\nstruct Root: View {\\n    @StateObject private var store = Store()\\n    var body: some View { Text(\"\\(store.value)\") }\\n}\\nprint(\"ObservableObject flow ready\")",
        "ObservableObject flow ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «@ObservedObject» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1606,
        "@EnvironmentObject",
        "@EnvironmentObject: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["@EnvironmentObject: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "@EnvironmentObject: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @EnvironmentObject\nimport SwiftUI\\nfinal class Store: ObservableObject { @Published var value = 0 }\\nstruct Root: View {\\n    @StateObject private var store = Store()\\n    var body: some View { Text(\"\\(store.value)\") }\\n}\\nprint(\"ObservableObject flow ready\")",
        "ObservableObject flow ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «@EnvironmentObject» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1607,
        "@Environment",
        "@Environment: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["@Environment: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "@Environment: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @Environment\nimport SwiftUI\\nstruct EnvView: View {\\n    @Environment(\\.colorScheme) private var scheme\\n    var body: some View { Text(\"\\(scheme)\") }\\n}\\nprint(\"Environment value ready\")",
        "Environment value ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «@Environment» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1608,
        "Observable",
        "Observable: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Observable: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Observable: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Observable\nimport SwiftUI\\nimport Observation\\n@Observable final class Model { var count = 0 }\\nstruct ViewWithModel: View { @State private var model = Model(); var body: some View { Text(\"\\(model.count)\") } }\\nprint(\"Observation framework ready\")",
        "Observation framework ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Observable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1609,
        "@Observable",
        "@Observable: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["@Observable: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "@Observable: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @Observable\nimport SwiftUI\\nimport Observation\\n@Observable final class Model { var count = 0 }\\nstruct ViewWithModel: View { @State private var model = Model(); var body: some View { Text(\"\\(model.count)\") } }\\nprint(\"Observation framework ready\")",
        "Observation framework ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «@Observable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1610,
        "@Bindable",
        "@Bindable: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["@Bindable: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "@Bindable: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @Bindable\nimport SwiftUI\\nimport Observation\\n@Observable final class Model { var count = 0 }\\nstruct ViewWithModel: View { @State private var model = Model(); var body: some View { Text(\"\\(model.count)\") } }\\nprint(\"Observation framework ready\")",
        "Observation framework ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «@Bindable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1611,
        "Observation Framework",
        "Observation Framework: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Observation Framework: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Observation Framework: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Observation Framework\nimport SwiftUI\\nimport Observation\\n@Observable final class Model { var count = 0 }\\nstruct ViewWithModel: View { @State private var model = Model(); var body: some View { Text(\"\\(model.count)\") } }\\nprint(\"Observation framework ready\")",
        "Observation framework ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Observation Framework» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1612,
        "ObservableObject",
        "ObservableObject: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["ObservableObject: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "ObservableObject: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ObservableObject\nimport SwiftUI\\nfinal class ViewModel: ObservableObject {\\n    @Published var title = \"Home\"\\n}\\nprint(\"State management ready\")",
        "State management ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «ObservableObject» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1613,
        "Published",
        "Published: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Published: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Published: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Published\nimport SwiftUI\\nfinal class ViewModel: ObservableObject {\\n    @Published var title = \"Home\"\\n}\\nprint(\"State management ready\")",
        "State management ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Published» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1614,
        "@Published",
        "@Published: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["@Published: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "@Published: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @Published\nimport SwiftUI\\nfinal class ViewModel: ObservableObject {\\n    @Published var title = \"Home\"\\n}\\nprint(\"State management ready\")",
        "State management ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «@Published» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1615,
        "State Management",
        "State Management: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["State Management: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "State Management: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// State Management\nimport SwiftUI\\nfinal class ViewModel: ObservableObject {\\n    @Published var title = \"Home\"\\n}\\nprint(\"State management ready\")",
        "State management ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «State Management» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1616,
        "Data Flow Architecture",
        "Data Flow Architecture: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Data Flow Architecture: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Data Flow Architecture: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Data Flow Architecture\nimport SwiftUI\\nfinal class ViewModel: ObservableObject {\\n    @Published var title = \"Home\"\\n}\\nprint(\"State management ready\")",
        "State management ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Data Flow Architecture» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1617,
        "SwiftUI Lists",
        "SwiftUI Lists: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["SwiftUI Lists: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "SwiftUI Lists: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Lists\nimport SwiftUI\\nstruct ListDemo: View {\\n    var body: some View { List { Section(\"Items\") { ForEach(1...3, id: \\.self) { Text(\"\\($0)\") } } } }\\n}\\nprint(\"List and section ready\")",
        "List and section ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «SwiftUI Lists» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1618,
        "List",
        "List: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["List: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "List: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// List\nimport SwiftUI\\nstruct ListDemo: View {\\n    var body: some View { List { Section(\"Items\") { ForEach(1...3, id: \\.self) { Text(\"\\($0)\") } } } }\\n}\\nprint(\"List and section ready\")",
        "List and section ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «List» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1619,
        "ForEach",
        "ForEach: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["ForEach: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "ForEach: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ForEach\nimport SwiftUI\\nstruct ListDemo: View {\\n    var body: some View { List { Section(\"Items\") { ForEach(1...3, id: \\.self) { Text(\"\\($0)\") } } } }\\n}\\nprint(\"List and section ready\")",
        "List and section ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «ForEach» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1620,
        "Section",
        "Section: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Section: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Section: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Section\nimport SwiftUI\\nstruct ListDemo: View {\\n    var body: some View { List { Section(\"Items\") { ForEach(1...3, id: \\.self) { Text(\"\\($0)\") } } } }\\n}\\nprint(\"List and section ready\")",
        "List and section ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Section» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1621,
        "Form",
        "Form: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Form: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Form: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Form\nimport SwiftUI\\nstruct FormDemo: View {\\n    @State private var name = \"\"\\n    var body: some View { Form { TextField(\"Name\", text: $name); SecureField(\"Password\", text: $name) } }\\n}\\nprint(\"Form inputs ready\")",
        "Form inputs ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Form» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1622,
        "TextField",
        "TextField: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["TextField: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "TextField: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TextField\nimport SwiftUI\\nstruct FormDemo: View {\\n    @State private var name = \"\"\\n    var body: some View { Form { TextField(\"Name\", text: $name); SecureField(\"Password\", text: $name) } }\\n}\\nprint(\"Form inputs ready\")",
        "Form inputs ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «TextField» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1623,
        "SecureField",
        "SecureField: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["SecureField: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "SecureField: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SecureField\nimport SwiftUI\\nstruct FormDemo: View {\\n    @State private var name = \"\"\\n    var body: some View { Form { TextField(\"Name\", text: $name); SecureField(\"Password\", text: $name) } }\\n}\\nprint(\"Form inputs ready\")",
        "Form inputs ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «SecureField» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1624,
        "TextEditor",
        "TextEditor: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["TextEditor: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "TextEditor: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TextEditor\nimport SwiftUI\\nstruct FormDemo: View {\\n    @State private var name = \"\"\\n    var body: some View { Form { TextField(\"Name\", text: $name); SecureField(\"Password\", text: $name) } }\\n}\\nprint(\"Form inputs ready\")",
        "Form inputs ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «TextEditor» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1625,
        "Toggle",
        "Toggle: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Toggle: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Toggle: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Toggle\nimport SwiftUI\\nstruct ControlsDemo: View {\\n    @State private var enabled = true\\n    @State private var amount = 0.5\\n    var body: some View { Form { Toggle(\"On\", isOn: $enabled); Slider(value: $amount) } }\\n}\\nprint(\"Controls ready\")",
        "Controls ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Toggle» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1626,
        "Picker",
        "Picker: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Picker: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Picker: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Picker\nimport SwiftUI\\nstruct ControlsDemo: View {\\n    @State private var enabled = true\\n    @State private var amount = 0.5\\n    var body: some View { Form { Toggle(\"On\", isOn: $enabled); Slider(value: $amount) } }\\n}\\nprint(\"Controls ready\")",
        "Controls ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Picker» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1627,
        "Slider",
        "Slider: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Slider: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Slider: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Slider\nimport SwiftUI\\nstruct ControlsDemo: View {\\n    @State private var enabled = true\\n    @State private var amount = 0.5\\n    var body: some View { Form { Toggle(\"On\", isOn: $enabled); Slider(value: $amount) } }\\n}\\nprint(\"Controls ready\")",
        "Controls ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Slider» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1628,
        "Stepper",
        "Stepper: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Stepper: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Stepper: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Stepper\nimport SwiftUI\\nstruct ControlsDemo: View {\\n    @State private var enabled = true\\n    @State private var amount = 0.5\\n    var body: some View { Form { Toggle(\"On\", isOn: $enabled); Slider(value: $amount) } }\\n}\\nprint(\"Controls ready\")",
        "Controls ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Stepper» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1629,
        "DatePicker",
        "DatePicker: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["DatePicker: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "DatePicker: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// DatePicker\nimport SwiftUI\\nstruct ControlsDemo: View {\\n    @State private var enabled = true\\n    @State private var amount = 0.5\\n    var body: some View { Form { Toggle(\"On\", isOn: $enabled); Slider(value: $amount) } }\\n}\\nprint(\"Controls ready\")",
        "Controls ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «DatePicker» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1630,
        "ProgressView",
        "ProgressView: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["ProgressView: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "ProgressView: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ProgressView\nimport SwiftUI\\nstruct ProgressDemo: View {\\n    var body: some View { ProgressView(value: 0.5).listStyle(.insetGrouped) }\\n}\\nprint(\"Progress and list features ready\")",
        "Progress and list features ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «ProgressView» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1631,
        "Menu",
        "Menu: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Menu: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Menu: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Menu\nimport SwiftUI\\nstruct ProgressDemo: View {\\n    var body: some View { ProgressView(value: 0.5).listStyle(.insetGrouped) }\\n}\\nprint(\"Progress and list features ready\")",
        "Progress and list features ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Menu» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1632,
        "ContextMenu",
        "ContextMenu: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["ContextMenu: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "ContextMenu: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ContextMenu\nimport SwiftUI\\nstruct ProgressDemo: View {\\n    var body: some View { ProgressView(value: 0.5).listStyle(.insetGrouped) }\\n}\\nprint(\"Progress and list features ready\")",
        "Progress and list features ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «ContextMenu» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1633,
        "Swipe Actions",
        "Swipe Actions: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Swipe Actions: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Swipe Actions: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swipe Actions\nimport SwiftUI\\nstruct ProgressDemo: View {\\n    var body: some View { ProgressView(value: 0.5).listStyle(.insetGrouped) }\\n}\\nprint(\"Progress and list features ready\")",
        "Progress and list features ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Swipe Actions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1634,
        "List Editing",
        "List Editing: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["List Editing: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "List Editing: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// List Editing\nimport SwiftUI\\nstruct ProgressDemo: View {\\n    var body: some View { ProgressView(value: 0.5).listStyle(.insetGrouped) }\\n}\\nprint(\"Progress and list features ready\")",
        "Progress and list features ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «List Editing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1635,
        "List Styles",
        "List Styles: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["List Styles: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "List Styles: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// List Styles\nimport SwiftUI\\nstruct ProgressDemo: View {\\n    var body: some View { ProgressView(value: 0.5).listStyle(.insetGrouped) }\\n}\\nprint(\"Progress and list features ready\")",
        "Progress and list features ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «List Styles» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1636,
        "Searchable Views",
        "Searchable Views: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Searchable Views: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Searchable Views: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Searchable Views\nimport SwiftUI\\nstruct SearchDemo: View {\\n    @State private var query = \"\"\\n    var body: some View { List { Text(\"Item\") }.searchable(text: $query) }\\n}\\nprint(\"Search and focus ready\")",
        "Search and focus ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Searchable Views» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1637,
        "Focus Management",
        "Focus Management: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Focus Management: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Focus Management: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Focus Management\nimport SwiftUI\\nstruct SearchDemo: View {\\n    @State private var query = \"\"\\n    var body: some View { List { Text(\"Item\") }.searchable(text: $query) }\\n}\\nprint(\"Search and focus ready\")",
        "Search and focus ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Focus Management» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1638,
        "FocusState",
        "FocusState: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["FocusState: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "FocusState: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// FocusState\nimport SwiftUI\\nstruct SearchDemo: View {\\n    @State private var query = \"\"\\n    var body: some View { List { Text(\"Item\") }.searchable(text: $query) }\\n}\\nprint(\"Search and focus ready\")",
        "Search and focus ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «FocusState» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1639,
        "Keyboard Management",
        "Keyboard Management: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["Keyboard Management: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "Keyboard Management: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Keyboard Management\nimport SwiftUI\\nstruct SearchDemo: View {\\n    @State private var query = \"\"\\n    var body: some View { List { Text(\"Item\") }.searchable(text: $query) }\\n}\\nprint(\"Search and focus ready\")",
        "Search and focus ready",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «Keyboard Management» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1640,
        "SwiftUI UI Best Practices",
        "SwiftUI UI Best Practices: این بخش ناوبری، مدیریت state و کنترل‌های ورودی/نمایش SwiftUI را پوشش می‌دهد.",
        ["SwiftUI UI Best Practices: NavigationStack، NavigationLink، navigationDestination و NavigationSplitView ناوبری را مدیریت می‌کنند و sheet، alert، popover و toolbar لایه‌های نمایشی می‌سازند.", "SwiftUI UI Best Practices: State، Binding، StateObject، ObservedObject، EnvironmentObject و Observation Framework جریان داده را تعریف می‌کنند؛ List، Form، TextField، Toggle، Picker، Slider و DatePicker ورودی و نمایش را می‌سازند.", "این درس بخشی از «44. SwiftUI Navigation, Data Flow and UI Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI UI Best Practices\nlet rules = [\"small views\", \"single source of truth\", \"accessible controls\"]\\nprint(rules.count)",
        "3",
        "state را در نزدیک‌ترین مالک لازم نگه دار و با @Observable و @State/@Binding جریان داده را ساده و قابل‌ردیابی کن. (تمرین «SwiftUI UI Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
