(function () {
    const add = swiftGroup("45. SwiftUI Animation, Gestures, Accessibility and Styling");

    add(1641,
        "SwiftUI Animations",
        "SwiftUI Animations: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["SwiftUI Animations: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "SwiftUI Animations: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Animations\nimport SwiftUI\\nstruct AnimatedView: View {\\n    @State private var enlarged = false\\n    var body: some View {\\n        Text(\"Hello\")\\n            .scaleEffect(enlarged ? 1.5 : 1)\\n            .animation(.spring(), value: enlarged)\\n            .onTapGesture { withAnimation { enlarged.toggle() } }\\n    }\\n}\\nprint(\"Animation ready\")",
        "Animation ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «SwiftUI Animations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1642,
        "Implicit Animations",
        "Implicit Animations: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Implicit Animations: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Implicit Animations: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Implicit Animations\nimport SwiftUI\\nstruct AnimatedView: View {\\n    @State private var enlarged = false\\n    var body: some View {\\n        Text(\"Hello\")\\n            .scaleEffect(enlarged ? 1.5 : 1)\\n            .animation(.spring(), value: enlarged)\\n            .onTapGesture { withAnimation { enlarged.toggle() } }\\n    }\\n}\\nprint(\"Animation ready\")",
        "Animation ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Implicit Animations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1643,
        "Explicit Animations",
        "Explicit Animations: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Explicit Animations: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Explicit Animations: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Explicit Animations\nimport SwiftUI\\nstruct AnimatedView: View {\\n    @State private var enlarged = false\\n    var body: some View {\\n        Text(\"Hello\")\\n            .scaleEffect(enlarged ? 1.5 : 1)\\n            .animation(.spring(), value: enlarged)\\n            .onTapGesture { withAnimation { enlarged.toggle() } }\\n    }\\n}\\nprint(\"Animation ready\")",
        "Animation ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Explicit Animations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1644,
        "withAnimation()",
        "withAnimation(): SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["withAnimation(): withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "withAnimation(): TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// withAnimation()\nimport SwiftUI\\nstruct AnimatedView: View {\\n    @State private var enlarged = false\\n    var body: some View {\\n        Text(\"Hello\")\\n            .scaleEffect(enlarged ? 1.5 : 1)\\n            .animation(.spring(), value: enlarged)\\n            .onTapGesture { withAnimation { enlarged.toggle() } }\\n    }\\n}\\nprint(\"Animation ready\")",
        "Animation ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «withAnimation()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1645,
        "Animation Modifiers",
        "Animation Modifiers: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Animation Modifiers: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Animation Modifiers: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Animation Modifiers\nimport SwiftUI\\nstruct AnimatedView: View {\\n    @State private var enlarged = false\\n    var body: some View {\\n        Text(\"Hello\")\\n            .scaleEffect(enlarged ? 1.5 : 1)\\n            .animation(.spring(), value: enlarged)\\n            .onTapGesture { withAnimation { enlarged.toggle() } }\\n    }\\n}\\nprint(\"Animation ready\")",
        "Animation ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Animation Modifiers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1646,
        "Animation Curves",
        "Animation Curves: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Animation Curves: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Animation Curves: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Animation Curves\nimport SwiftUI\\nstruct AnimatedView: View {\\n    @State private var enlarged = false\\n    var body: some View {\\n        Text(\"Hello\")\\n            .scaleEffect(enlarged ? 1.5 : 1)\\n            .animation(.spring(), value: enlarged)\\n            .onTapGesture { withAnimation { enlarged.toggle() } }\\n    }\\n}\\nprint(\"Animation ready\")",
        "Animation ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Animation Curves» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1647,
        "Spring Animations",
        "Spring Animations: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Spring Animations: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Spring Animations: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Spring Animations\nimport SwiftUI\\nstruct AnimatedView: View {\\n    @State private var enlarged = false\\n    var body: some View {\\n        Text(\"Hello\")\\n            .scaleEffect(enlarged ? 1.5 : 1)\\n            .animation(.spring(), value: enlarged)\\n            .onTapGesture { withAnimation { enlarged.toggle() } }\\n    }\\n}\\nprint(\"Animation ready\")",
        "Animation ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Spring Animations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1648,
        "Transitions",
        "Transitions: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Transitions: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Transitions: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Transitions\nimport SwiftUI\\nstruct TransitionDemo: View {\\n    @State private var shown = true\\n    var body: some View { if shown { Text(\"Visible\").transition(.opacity) } }\\n}\\nprint(\"Transition ready\")",
        "Transition ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Transitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1649,
        "Matched Geometry Effect",
        "Matched Geometry Effect: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Matched Geometry Effect: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Matched Geometry Effect: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Matched Geometry Effect\nimport SwiftUI\\nstruct MatchedDemo: View {\\n    @Namespace private var ns\\n    var body: some View { Text(\"Card\").matchedGeometryEffect(id: \"card\", in: ns) }\\n}\\nprint(\"Matched geometry ready\")",
        "Matched geometry ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Matched Geometry Effect» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1650,
        "matchedGeometryEffect()",
        "matchedGeometryEffect(): SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["matchedGeometryEffect(): withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "matchedGeometryEffect(): TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// matchedGeometryEffect()\nimport SwiftUI\\nstruct MatchedDemo: View {\\n    @Namespace private var ns\\n    var body: some View { Text(\"Card\").matchedGeometryEffect(id: \"card\", in: ns) }\\n}\\nprint(\"Matched geometry ready\")",
        "Matched geometry ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «matchedGeometryEffect()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1651,
        "Phase Animations",
        "Phase Animations: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Phase Animations: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Phase Animations: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Phase Animations\nimport SwiftUI\\nstruct PhaseDemo: View {\\n    var body: some View { Text(\"Phase\").phaseAnimator([0, 1]) { content, phase in content.opacity(phase == 0 ? 0.5 : 1) } }\\n}\\nprint(\"Phase animation ready\")",
        "Phase animation ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Phase Animations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1652,
        "Keyframe Animations",
        "Keyframe Animations: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Keyframe Animations: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Keyframe Animations: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Keyframe Animations\nimport SwiftUI\\nstruct PhaseDemo: View {\\n    var body: some View { Text(\"Phase\").phaseAnimator([0, 1]) { content, phase in content.opacity(phase == 0 ? 0.5 : 1) } }\\n}\\nprint(\"Phase animation ready\")",
        "Phase animation ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Keyframe Animations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1653,
        "TimelineView",
        "TimelineView: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["TimelineView: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "TimelineView: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TimelineView\nimport SwiftUI\\nstruct TimelineDemo: View {\\n    var body: some View { TimelineView(.animation) { context in Canvas { ctx, size in ctx.fill(Path(CGRect(origin: .zero, size: size)), with: .color(.blue)) } } }\\n}\\nprint(\"Timeline and Canvas ready\")",
        "Timeline and Canvas ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «TimelineView» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1654,
        "Canvas",
        "Canvas: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Canvas: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Canvas: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Canvas\nimport SwiftUI\\nstruct TimelineDemo: View {\\n    var body: some View { TimelineView(.animation) { context in Canvas { ctx, size in ctx.fill(Path(CGRect(origin: .zero, size: size)), with: .color(.blue)) } } }\\n}\\nprint(\"Timeline and Canvas ready\")",
        "Timeline and Canvas ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Canvas» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1655,
        "SwiftUI Gestures",
        "SwiftUI Gestures: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["SwiftUI Gestures: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "SwiftUI Gestures: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Gestures\nimport SwiftUI\\nstruct GestureDemo: View {\\n    @State private var offset: CGSize = .zero\\n    var body: some View { Circle().offset(offset).gesture(DragGesture().onChanged { value in offset = value.translation }) }\\n}\\nprint(\"Gesture ready\")",
        "Gesture ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «SwiftUI Gestures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1656,
        "TapGesture",
        "TapGesture: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["TapGesture: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "TapGesture: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TapGesture\nimport SwiftUI\\nstruct GestureDemo: View {\\n    @State private var offset: CGSize = .zero\\n    var body: some View { Circle().offset(offset).gesture(DragGesture().onChanged { value in offset = value.translation }) }\\n}\\nprint(\"Gesture ready\")",
        "Gesture ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «TapGesture» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1657,
        "LongPressGesture",
        "LongPressGesture: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["LongPressGesture: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "LongPressGesture: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// LongPressGesture\nimport SwiftUI\\nstruct GestureDemo: View {\\n    @State private var offset: CGSize = .zero\\n    var body: some View { Circle().offset(offset).gesture(DragGesture().onChanged { value in offset = value.translation }) }\\n}\\nprint(\"Gesture ready\")",
        "Gesture ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «LongPressGesture» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1658,
        "DragGesture",
        "DragGesture: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["DragGesture: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "DragGesture: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// DragGesture\nimport SwiftUI\\nstruct GestureDemo: View {\\n    @State private var offset: CGSize = .zero\\n    var body: some View { Circle().offset(offset).gesture(DragGesture().onChanged { value in offset = value.translation }) }\\n}\\nprint(\"Gesture ready\")",
        "Gesture ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «DragGesture» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1659,
        "MagnificationGesture",
        "MagnificationGesture: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["MagnificationGesture: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "MagnificationGesture: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// MagnificationGesture\nimport SwiftUI\\nstruct GestureDemo: View {\\n    @State private var offset: CGSize = .zero\\n    var body: some View { Circle().offset(offset).gesture(DragGesture().onChanged { value in offset = value.translation }) }\\n}\\nprint(\"Gesture ready\")",
        "Gesture ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «MagnificationGesture» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1660,
        "RotationGesture",
        "RotationGesture: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["RotationGesture: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "RotationGesture: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// RotationGesture\nimport SwiftUI\\nstruct GestureDemo: View {\\n    @State private var offset: CGSize = .zero\\n    var body: some View { Circle().offset(offset).gesture(DragGesture().onChanged { value in offset = value.translation }) }\\n}\\nprint(\"Gesture ready\")",
        "Gesture ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «RotationGesture» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1661,
        "SpatialTapGesture",
        "SpatialTapGesture: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["SpatialTapGesture: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "SpatialTapGesture: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SpatialTapGesture\nimport SwiftUI\\nstruct GestureDemo: View {\\n    @State private var offset: CGSize = .zero\\n    var body: some View { Circle().offset(offset).gesture(DragGesture().onChanged { value in offset = value.translation }) }\\n}\\nprint(\"Gesture ready\")",
        "Gesture ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «SpatialTapGesture» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1662,
        "Gesture Composition",
        "Gesture Composition: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Gesture Composition: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Gesture Composition: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Gesture Composition\nimport SwiftUI\\nstruct CustomGestureDemo: View {\\n    var body: some View { Circle().gesture(LongPressGesture().sequenced(before: DragGesture())) }\\n}\\nprint(\"Gesture composition ready\")",
        "Gesture composition ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Gesture Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1663,
        "Simultaneous Gestures",
        "Simultaneous Gestures: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Simultaneous Gestures: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Simultaneous Gestures: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Simultaneous Gestures\nimport SwiftUI\\nstruct CustomGestureDemo: View {\\n    var body: some View { Circle().gesture(LongPressGesture().sequenced(before: DragGesture())) }\\n}\\nprint(\"Gesture composition ready\")",
        "Gesture composition ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Simultaneous Gestures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1664,
        "Sequenced Gestures",
        "Sequenced Gestures: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Sequenced Gestures: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Sequenced Gestures: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Sequenced Gestures\nimport SwiftUI\\nstruct CustomGestureDemo: View {\\n    var body: some View { Circle().gesture(LongPressGesture().sequenced(before: DragGesture())) }\\n}\\nprint(\"Gesture composition ready\")",
        "Gesture composition ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Sequenced Gestures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1665,
        "Exclusive Gestures",
        "Exclusive Gestures: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Exclusive Gestures: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Exclusive Gestures: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Exclusive Gestures\nimport SwiftUI\\nstruct CustomGestureDemo: View {\\n    var body: some View { Circle().gesture(LongPressGesture().sequenced(before: DragGesture())) }\\n}\\nprint(\"Gesture composition ready\")",
        "Gesture composition ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Exclusive Gestures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1666,
        "Custom Gestures",
        "Custom Gestures: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Custom Gestures: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Custom Gestures: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Gestures\nimport SwiftUI\\nstruct CustomGestureDemo: View {\\n    var body: some View { Circle().gesture(LongPressGesture().sequenced(before: DragGesture())) }\\n}\\nprint(\"Gesture composition ready\")",
        "Gesture composition ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Custom Gestures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1667,
        "SwiftUI Modifiers",
        "SwiftUI Modifiers: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["SwiftUI Modifiers: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "SwiftUI Modifiers: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Modifiers\nimport SwiftUI\\nstruct CardModifier: ViewModifier {\\n    func body(content: Content) -> some View { content.padding().background(.thinMaterial).clipShape(RoundedRectangle(cornerRadius: 8)) }\\n}\\nextension View { func card() -> some View { modifier(CardModifier()) } }\\nprint(\"Custom modifier ready\")",
        "Custom modifier ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «SwiftUI Modifiers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1668,
        "Custom View Modifiers",
        "Custom View Modifiers: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Custom View Modifiers: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Custom View Modifiers: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom View Modifiers\nimport SwiftUI\\nstruct CardModifier: ViewModifier {\\n    func body(content: Content) -> some View { content.padding().background(.thinMaterial).clipShape(RoundedRectangle(cornerRadius: 8)) }\\n}\\nextension View { func card() -> some View { modifier(CardModifier()) } }\\nprint(\"Custom modifier ready\")",
        "Custom modifier ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Custom View Modifiers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1669,
        "ViewBuilder",
        "ViewBuilder: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["ViewBuilder: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "ViewBuilder: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ViewBuilder\nimport SwiftUI\\nstruct CardModifier: ViewModifier {\\n    func body(content: Content) -> some View { content.padding().background(.thinMaterial).clipShape(RoundedRectangle(cornerRadius: 8)) }\\n}\\nextension View { func card() -> some View { modifier(CardModifier()) } }\\nprint(\"Custom modifier ready\")",
        "Custom modifier ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «ViewBuilder» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1670,
        "@ViewBuilder",
        "@ViewBuilder: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["@ViewBuilder: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "@ViewBuilder: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @ViewBuilder\nimport SwiftUI\\nstruct CardModifier: ViewModifier {\\n    func body(content: Content) -> some View { content.padding().background(.thinMaterial).clipShape(RoundedRectangle(cornerRadius: 8)) }\\n}\\nextension View { func card() -> some View { modifier(CardModifier()) } }\\nprint(\"Custom modifier ready\")",
        "Custom modifier ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «@ViewBuilder» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1671,
        "Custom Containers",
        "Custom Containers: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Custom Containers: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Custom Containers: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Containers\nimport SwiftUI\\nstruct CardModifier: ViewModifier {\\n    func body(content: Content) -> some View { content.padding().background(.thinMaterial).clipShape(RoundedRectangle(cornerRadius: 8)) }\\n}\\nextension View { func card() -> some View { modifier(CardModifier()) } }\\nprint(\"Custom modifier ready\")",
        "Custom modifier ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Custom Containers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1672,
        "SwiftUI Previews",
        "SwiftUI Previews: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["SwiftUI Previews: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "SwiftUI Previews: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Previews\nimport SwiftUI\\nstruct PreviewDemo: View { var body: some View { Text(\"Preview\") } }\\n#Preview { PreviewDemo() }\\nprint(\"Preview defined\")",
        "Preview defined",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «SwiftUI Previews» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1673,
        "Preview Macros",
        "Preview Macros: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Preview Macros: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Preview Macros: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Preview Macros\nimport SwiftUI\\nstruct PreviewDemo: View { var body: some View { Text(\"Preview\") } }\\n#Preview { PreviewDemo() }\\nprint(\"Preview defined\")",
        "Preview defined",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Preview Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1674,
        "Preview Variants",
        "Preview Variants: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Preview Variants: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Preview Variants: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Preview Variants\nimport SwiftUI\\nstruct PreviewDemo: View { var body: some View { Text(\"Preview\") } }\\n#Preview { PreviewDemo() }\\nprint(\"Preview defined\")",
        "Preview defined",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Preview Variants» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1675,
        "Light and Dark Mode",
        "Light and Dark Mode: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Light and Dark Mode: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Light and Dark Mode: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Light and Dark Mode\nimport SwiftUI\\nstruct ThemeDemo: View {\\n    @Environment(\\.colorScheme) private var scheme\\n    var body: some View { Text(\"Theme: \\(scheme == .dark ? \"dark\" : \"light\")\") }\\n}\\nprint(\"Theme support ready\")",
        "Theme support ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Light and Dark Mode» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1676,
        "SwiftUI Styling",
        "SwiftUI Styling: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["SwiftUI Styling: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "SwiftUI Styling: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Styling\nimport SwiftUI\\nstruct ThemeDemo: View {\\n    @Environment(\\.colorScheme) private var scheme\\n    var body: some View { Text(\"Theme: \\(scheme == .dark ? \"dark\" : \"light\")\") }\\n}\\nprint(\"Theme support ready\")",
        "Theme support ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «SwiftUI Styling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1677,
        "Color Schemes",
        "Color Schemes: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Color Schemes: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Color Schemes: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Color Schemes\nimport SwiftUI\\nstruct ThemeDemo: View {\\n    @Environment(\\.colorScheme) private var scheme\\n    var body: some View { Text(\"Theme: \\(scheme == .dark ? \"dark\" : \"light\")\") }\\n}\\nprint(\"Theme support ready\")",
        "Theme support ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Color Schemes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1678,
        "Theming",
        "Theming: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Theming: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Theming: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Theming\nimport SwiftUI\\nstruct ThemeDemo: View {\\n    @Environment(\\.colorScheme) private var scheme\\n    var body: some View { Text(\"Theme: \\(scheme == .dark ? \"dark\" : \"light\")\") }\\n}\\nprint(\"Theme support ready\")",
        "Theme support ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Theming» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1679,
        "Custom Themes",
        "Custom Themes: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Custom Themes: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Custom Themes: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Themes\nimport SwiftUI\\nstruct ThemeDemo: View {\\n    @Environment(\\.colorScheme) private var scheme\\n    var body: some View { Text(\"Theme: \\(scheme == .dark ? \"dark\" : \"light\")\") }\\n}\\nprint(\"Theme support ready\")",
        "Theme support ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Custom Themes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1680,
        "Environment Values",
        "Environment Values: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Environment Values: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Environment Values: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Environment Values\nimport SwiftUI\\nstruct ThemeDemo: View {\\n    @Environment(\\.colorScheme) private var scheme\\n    var body: some View { Text(\"Theme: \\(scheme == .dark ? \"dark\" : \"light\")\") }\\n}\\nprint(\"Theme support ready\")",
        "Theme support ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Environment Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1681,
        "Accessibility",
        "Accessibility: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Accessibility: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Accessibility: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Accessibility\nimport SwiftUI\\nstruct AccessibleView: View {\\n    var body: some View { Image(systemName: \"heart\").accessibilityLabel(\"Favorite\").accessibilityHint(\"Adds to favorites\") }\\n}\\nprint(\"Accessibility ready\")",
        "Accessibility ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Accessibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1682,
        "Accessibility Labels",
        "Accessibility Labels: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Accessibility Labels: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Accessibility Labels: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Accessibility Labels\nimport SwiftUI\\nstruct AccessibleView: View {\\n    var body: some View { Image(systemName: \"heart\").accessibilityLabel(\"Favorite\").accessibilityHint(\"Adds to favorites\") }\\n}\\nprint(\"Accessibility ready\")",
        "Accessibility ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Accessibility Labels» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1683,
        "Accessibility Hints",
        "Accessibility Hints: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Accessibility Hints: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Accessibility Hints: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Accessibility Hints\nimport SwiftUI\\nstruct AccessibleView: View {\\n    var body: some View { Image(systemName: \"heart\").accessibilityLabel(\"Favorite\").accessibilityHint(\"Adds to favorites\") }\\n}\\nprint(\"Accessibility ready\")",
        "Accessibility ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Accessibility Hints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1684,
        "Accessibility Actions",
        "Accessibility Actions: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Accessibility Actions: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Accessibility Actions: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Accessibility Actions\nimport SwiftUI\\nstruct AccessibleView: View {\\n    var body: some View { Image(systemName: \"heart\").accessibilityLabel(\"Favorite\").accessibilityHint(\"Adds to favorites\") }\\n}\\nprint(\"Accessibility ready\")",
        "Accessibility ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Accessibility Actions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1685,
        "Dynamic Type",
        "Dynamic Type: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Dynamic Type: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Dynamic Type: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dynamic Type\nimport SwiftUI\\nstruct AccessibleView: View {\\n    var body: some View { Image(systemName: \"heart\").accessibilityLabel(\"Favorite\").accessibilityHint(\"Adds to favorites\") }\\n}\\nprint(\"Accessibility ready\")",
        "Accessibility ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Dynamic Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1686,
        "VoiceOver",
        "VoiceOver: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["VoiceOver: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "VoiceOver: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// VoiceOver\nimport SwiftUI\\nstruct AccessibleView: View {\\n    var body: some View { Image(systemName: \"heart\").accessibilityLabel(\"Favorite\").accessibilityHint(\"Adds to favorites\") }\\n}\\nprint(\"Accessibility ready\")",
        "Accessibility ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «VoiceOver» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1687,
        "Focus and Accessibility",
        "Focus and Accessibility: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Focus and Accessibility: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Focus and Accessibility: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Focus and Accessibility\nimport SwiftUI\\nstruct AccessibleView: View {\\n    var body: some View { Image(systemName: \"heart\").accessibilityLabel(\"Favorite\").accessibilityHint(\"Adds to favorites\") }\\n}\\nprint(\"Accessibility ready\")",
        "Accessibility ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Focus and Accessibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1688,
        "Accessibility Testing",
        "Accessibility Testing: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["Accessibility Testing: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "Accessibility Testing: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Accessibility Testing\nimport SwiftUI\\nstruct AccessibleView: View {\\n    var body: some View { Image(systemName: \"heart\").accessibilityLabel(\"Favorite\").accessibilityHint(\"Adds to favorites\") }\\n}\\nprint(\"Accessibility ready\")",
        "Accessibility ready",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «Accessibility Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1689,
        "SwiftUI Localization",
        "SwiftUI Localization: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["SwiftUI Localization: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "SwiftUI Localization: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Localization\nimport SwiftUI\\nlet key = \"welcome.title\"\\nprint(\"Localized key:\", key)",
        "Localized key: welcome.title",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «SwiftUI Localization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1690,
        "SwiftUI Best Practices",
        "SwiftUI Best Practices: SwiftUI با animation، transition، gesture، modifier سفارشی، preview و دسترس‌پذیری تجربه‌ای زنده و قابل‌استفاده می‌سازد.",
        ["SwiftUI Best Practices: withAnimation، انیمیشن‌های ضمنی/صریح، spring، transition و matchedGeometryEffect حرکت را کنترل می‌کنند؛ TimelineView و Canvas رسم زمان‌محور را ممکن می‌سازند.", "SwiftUI Best Practices: TapGesture، LongPressGesture، DragGesture، MagnificationGesture و RotationGesture ورودی را می‌گیرند و ViewBuilder، modifier سفارشی و کانتینر سفارشی ساختار را گسترش می‌دهند.", "این درس بخشی از «45. SwiftUI Animation, Gestures, Accessibility and Styling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Best Practices\nlet practices = [\"meaningful motion\", \"support Dynamic Type\", \"test VoiceOver\"]\\nprint(practices.count)",
        "3",
        "انیمیشن را کوتاه و معنادار نگه دار و دسترس‌پذیری، Dynamic Type، VoiceOver و کنتراست را از ابتدا در طراحی لحاظ کن. (تمرین «SwiftUI Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
