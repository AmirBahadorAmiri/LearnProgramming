(function () {
    const add = javaGroup("67. Java Desktop GUI Development");

    add(2203,
        "Java GUI Development",
        "در این درس «Java GUI Development» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java GUI Development: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Java GUI Development: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Demo\");\n            frame.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);\n            frame.add(new JLabel(\"سلام Swing\"));\n            frame.setSize(250, 120);\n            frame.setVisible(true);\n        });\n    }\n}\n// Java lesson 2203: Java GUI Development",
        "خروجی نمونه:\nپنجره Swing نمایش داده شد.\nتوضیح: ساخت پنجره Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2204,
        "Abstract Window Toolkit",
        "در این درس «Abstract Window Toolkit» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Abstract Window Toolkit: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Abstract Window Toolkit: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "JFrame frame = new JFrame(\"GUI\");\nframe.setSize(300, 200);\nframe.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);\nframe.setVisible(true);\n# Java lesson 2204: Abstract Window Toolkit",
        "خروجی نمونه:\nپنجره نمونه نمایش داده شد.\nتوضیح: نمونه‌ای از GUI دسکتاپ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2205,
        "AWT",
        "در این درس «AWT» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["AWT: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "AWT: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Frame frame = new Frame(\"AWT Demo\");\nframe.setLayout(new FlowLayout());\nframe.add(new Label(\"سلام AWT\"));\nframe.add(new Button(\"کلیک\"));\nframe.setSize(250, 150);\nframe.setVisible(true);\n# Java lesson 2205: AWT",
        "خروجی نمونه:\nپنجره AWT نمایش داده شد.\nتوضیح: رابط گرافیکی با AWT.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2206,
        "AWT Components",
        "در این درس «AWT Components» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["AWT Components: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "AWT Components: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Frame frame = new Frame(\"AWT Demo\");\nframe.setLayout(new FlowLayout());\nframe.add(new Label(\"سلام AWT\"));\nframe.add(new Button(\"کلیک\"));\nframe.setSize(250, 150);\nframe.setVisible(true);\n# Java lesson 2206: AWT Components",
        "خروجی نمونه:\nپنجره AWT نمایش داده شد.\nتوضیح: رابط گرافیکی با AWT.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2207,
        "AWT Containers",
        "در این درس «AWT Containers» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["AWT Containers: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "AWT Containers: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Frame frame = new Frame(\"AWT Demo\");\nframe.setLayout(new FlowLayout());\nframe.add(new Label(\"سلام AWT\"));\nframe.add(new Button(\"کلیک\"));\nframe.setSize(250, 150);\nframe.setVisible(true);\n# Java lesson 2207: AWT Containers",
        "خروجی نمونه:\nپنجره AWT نمایش داده شد.\nتوضیح: رابط گرافیکی با AWT.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2208,
        "AWT Layout Managers",
        "در این درس «AWT Layout Managers» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["AWT Layout Managers: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "AWT Layout Managers: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Frame frame = new Frame(\"AWT Demo\");\nframe.setLayout(new FlowLayout());\nframe.add(new Label(\"سلام AWT\"));\nframe.add(new Button(\"کلیک\"));\nframe.setSize(250, 150);\nframe.setVisible(true);\n# Java lesson 2208: AWT Layout Managers",
        "خروجی نمونه:\nپنجره AWT نمایش داده شد.\nتوضیح: رابط گرافیکی با AWT.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2209,
        "AWT Events",
        "در این درس «AWT Events» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["AWT Events: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "AWT Events: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2209: AWT Events",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2210,
        "Event Delegation Model",
        "در این درس «Event Delegation Model» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Event Delegation Model: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Event Delegation Model: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Frame frame = new Frame(\"AWT Demo\");\nframe.setLayout(new FlowLayout());\nframe.add(new Label(\"سلام AWT\"));\nframe.add(new Button(\"کلیک\"));\nframe.setSize(250, 150);\nframe.setVisible(true);\n# Java lesson 2210: Event Delegation Model",
        "خروجی نمونه:\nپنجره AWT نمایش داده شد.\nتوضیح: رابط گرافیکی با AWT.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2211,
        "Swing",
        "در این درس «Swing» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Swing: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Swing: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Demo\");\n            frame.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);\n            frame.add(new JLabel(\"سلام Swing\"));\n            frame.setSize(250, 120);\n            frame.setVisible(true);\n        });\n    }\n}\n// Java lesson 2211: Swing",
        "خروجی نمونه:\nپنجره Swing نمایش داده شد.\nتوضیح: ساخت پنجره Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2212,
        "Swing Components",
        "در این درس «Swing Components» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Swing Components: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Swing Components: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Demo\");\n            frame.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);\n            frame.add(new JLabel(\"سلام Swing\"));\n            frame.setSize(250, 120);\n            frame.setVisible(true);\n        });\n    }\n}\n// Java lesson 2212: Swing Components",
        "خروجی نمونه:\nپنجره Swing نمایش داده شد.\nتوضیح: ساخت پنجره Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2213,
        "JFrame",
        "در این درس «JFrame» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JFrame: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JFrame: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Demo\");\n            frame.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);\n            frame.setSize(300, 200);\n            frame.setVisible(true);\n        });\n    }\n}\n// Java lesson 2213: JFrame",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JFrame در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2214,
        "JPanel",
        "در این درس «JPanel» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JPanel: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JPanel: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JPanel panel = new JPanel(new FlowLayout());\n            panel.add(new JLabel(\"سلام\"));\n            JOptionPane.showMessageDialog(null, panel);\n        });\n    }\n}\n// Java lesson 2214: JPanel",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JPanel در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2215,
        "JLabel",
        "در این درس «JLabel» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JLabel: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JLabel: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JOptionPane.showMessageDialog(null, new JLabel(\"سلام JLabel\"));\n        });\n    }\n}\n// Java lesson 2215: JLabel",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JLabel در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2216,
        "JButton",
        "در این درس «JButton» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JButton: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JButton: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JButton button = new JButton(\"کلیک\");\n            button.addActionListener(e -> System.out.println(\"کلیک شد\"));\n            JOptionPane.showMessageDialog(null, button);\n        });\n    }\n}\n// Java lesson 2216: JButton",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JButton در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2217,
        "JTextField",
        "در این درس «JTextField» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JTextField: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JTextField: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JTextField field = new JTextField(\"متن\", 10);\n            JOptionPane.showMessageDialog(null, field);\n        });\n    }\n}\n// Java lesson 2217: JTextField",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JTextField در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2218,
        "JTextArea",
        "در این درس «JTextArea» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JTextArea: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JTextArea: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JTextArea area = new JTextArea(\"متن\\nچندخطی\", 5, 20);\n            JOptionPane.showMessageDialog(null, new JScrollPane(area));\n        });\n    }\n}\n// Java lesson 2218: JTextArea",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JTextArea در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2219,
        "JCheckBox",
        "در این درس «JCheckBox» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JCheckBox: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JCheckBox: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JCheckBox box = new JCheckBox(\"فعال\");\n            JOptionPane.showMessageDialog(null, box);\n        });\n    }\n}\n// Java lesson 2219: JCheckBox",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JCheckBox در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2220,
        "JRadioButton",
        "در این درس «JRadioButton» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JRadioButton: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JRadioButton: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JRadioButton r1 = new JRadioButton(\"اول\", true);\n            JRadioButton r2 = new JRadioButton(\"دوم\");\n            ButtonGroup group = new ButtonGroup();\n            group.add(r1); group.add(r2);\n            JOptionPane.showMessageDialog(null, new JPanel() {{ add(r1); add(r2); }});\n        });\n    }\n}\n// Java lesson 2220: JRadioButton",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JRadioButton در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2221,
        "JComboBox",
        "در این درس «JComboBox» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JComboBox: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JComboBox: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JComboBox<String> combo = new JComboBox<>(new String[]{\"A\", \"B\"});\n            JOptionPane.showMessageDialog(null, combo);\n        });\n    }\n}\n// Java lesson 2221: JComboBox",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JComboBox در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2222,
        "JTable",
        "در این درس «JTable» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JTable: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JTable: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            String[][] data = {{\"1\", \"Ali\"}};\n            String[] cols = {\"id\", \"name\"};\n            JTable table = new JTable(data, cols);\n            JOptionPane.showMessageDialog(null, new JScrollPane(table));\n        });\n    }\n}\n// Java lesson 2222: JTable",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JTable در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2223,
        "JList",
        "در این درس «JList» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JList: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JList: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JList<String> list = new JList<>(new String[]{\"A\", \"B\"});\n            JOptionPane.showMessageDialog(null, new JScrollPane(list));\n        });\n    }\n}\n// Java lesson 2223: JList",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JList در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2224,
        "JScrollPane",
        "در این درس «JScrollPane» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JScrollPane: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JScrollPane: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JTextArea area = new JTextArea(5, 20);\n            JOptionPane.showMessageDialog(null, new JScrollPane(area));\n        });\n    }\n}\n// Java lesson 2224: JScrollPane",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JScrollPane در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2225,
        "JMenu",
        "در این درس «JMenu» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JMenu: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JMenu: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JMenu menu = new JMenu(\"فایل\");\n            menu.add(new JMenuItem(\"باز کردن\"));\n            JOptionPane.showMessageDialog(null, new JMenuBar() {{ add(menu); }});\n        });\n    }\n}\n// Java lesson 2225: JMenu",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JMenu در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2226,
        "JMenuBar",
        "در این درس «JMenuBar» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JMenuBar: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JMenuBar: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JMenuBar bar = new JMenuBar();\n            bar.add(new JMenu(\"فایل\"));\n            JOptionPane.showMessageDialog(null, bar);\n        });\n    }\n}\n// Java lesson 2226: JMenuBar",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JMenuBar در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2227,
        "JDialog",
        "در این درس «JDialog» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JDialog: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JDialog: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JDialog dialog = new JDialog((Frame) null, \"پیام\", true);\n            dialog.setSize(200, 100);\n            dialog.add(new JLabel(\"سلام JDialog\"));\n            dialog.setVisible(true);\n        });\n    }\n}\n// Java lesson 2227: JDialog",
        "خروجی نمونه:\nرابط Swing ساخته شد.\nتوضیح: نمونه‌ای از JDialog در Swing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2228,
        "Swing Layout Managers",
        "در این درس «Swing Layout Managers» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Swing Layout Managers: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Swing Layout Managers: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Frame frame = new Frame(\"AWT Demo\");\nframe.setLayout(new FlowLayout());\nframe.add(new Label(\"سلام AWT\"));\nframe.add(new Button(\"کلیک\"));\nframe.setSize(250, 150);\nframe.setVisible(true);\n# Java lesson 2228: Swing Layout Managers",
        "خروجی نمونه:\nپنجره AWT نمایش داده شد.\nتوضیح: رابط گرافیکی با AWT.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2229,
        "Swing Event Handling",
        "در این درس «Swing Event Handling» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Swing Event Handling: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Swing Event Handling: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingWorker<String, Void> worker = new SwingWorker<>() {\n            protected String doInBackground() { return \"نتیجه\"; }\n            protected void done() {\n                try { System.out.println(get()); } catch (Exception e) { e.printStackTrace(); }\n            }\n        };\n        worker.execute();\n    }\n}\n// Java lesson 2229: Swing Event Handling",
        "خروجی نمونه:\nنتیجه\nتوضیح: اجرای کار پس‌زمینه و به‌روزرسانی UI در EDT.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2230,
        "Event Dispatch Thread",
        "در این درس «Event Dispatch Thread» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Event Dispatch Thread: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Event Dispatch Thread: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingWorker<String, Void> worker = new SwingWorker<>() {\n            protected String doInBackground() { return \"نتیجه\"; }\n            protected void done() {\n                try { System.out.println(get()); } catch (Exception e) { e.printStackTrace(); }\n            }\n        };\n        worker.execute();\n    }\n}\n// Java lesson 2230: Event Dispatch Thread",
        "خروجی نمونه:\nنتیجه\nتوضیح: اجرای کار پس‌زمینه و به‌روزرسانی UI در EDT.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2231,
        "SwingWorker",
        "در این درس «SwingWorker» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["SwingWorker: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "SwingWorker: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SwingWorker<String, Void> worker = new SwingWorker<>() {\n            protected String doInBackground() { return \"نتیجه\"; }\n            protected void done() {\n                try { System.out.println(get()); } catch (Exception e) { e.printStackTrace(); }\n            }\n        };\n        worker.execute();\n    }\n}\n// Java lesson 2231: SwingWorker",
        "خروجی نمونه:\nنتیجه\nتوضیح: اجرای کار پس‌زمینه و به‌روزرسانی UI در EDT.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2232,
        "JavaFX",
        "در این درس «JavaFX» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2232: JavaFX",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2233,
        "JavaFX Application Lifecycle",
        "در این درس «JavaFX Application Lifecycle» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Application Lifecycle: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Application Lifecycle: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2233: JavaFX Application Lifecycle",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2234,
        "Stage",
        "در این درس «Stage» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Stage: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Stage: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2234: Stage",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2235,
        "Scene",
        "در این درس «Scene» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Scene: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Scene: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2235: Scene",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2236,
        "Nodes",
        "در این درس «Nodes» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Nodes: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Nodes: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2236: Nodes",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2237,
        "JavaFX Controls",
        "در این درس «JavaFX Controls» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Controls: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Controls: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2237: JavaFX Controls",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2238,
        "JavaFX Layouts",
        "در این درس «JavaFX Layouts» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Layouts: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Layouts: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2238: JavaFX Layouts",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2239,
        "JavaFX CSS",
        "در این درس «JavaFX CSS» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX CSS: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX CSS: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        ".button {\n    -fx-background-color: #2d6cdf;\n    -fx-text-fill: white;\n}\n# Java lesson 2239: JavaFX CSS",
        "خروجی نمونه:\nاستایل CSS روی کنترل‌های JavaFX اعمال شد.\nتوضیح: استایل‌دهی JavaFX با CSS.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2240,
        "FXML",
        "در این درس «FXML» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["FXML: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "FXML: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<?import javafx.scene.layout.VBox?>\n<?import javafx.scene.control.Label?>\n<VBox xmlns:fx=\"http://javafx.com/fxml\">\n    <Label text=\"سلام FXML\"/>\n</VBox>\n<!-- Java lesson 2240: FXML -->",
        "خروجی نمونه:\nفایل FXML بارگذاری شد.\nتوضیح: طراحی رابط با FXML.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "xml");

    add(2241,
        "JavaFX Scene Builder",
        "در این درس «JavaFX Scene Builder» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Scene Builder: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Scene Builder: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2241: JavaFX Scene Builder",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2242,
        "JavaFX Events",
        "در این درس «JavaFX Events» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Events: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Events: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2242: JavaFX Events",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2243,
        "JavaFX Properties",
        "در این درس «JavaFX Properties» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Properties: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Properties: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2243: JavaFX Properties",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2244,
        "JavaFX Binding",
        "در این درس «JavaFX Binding» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Binding: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Binding: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2244: JavaFX Binding",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2245,
        "JavaFX Collections",
        "در این درس «JavaFX Collections» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Collections: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Collections: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2245: JavaFX Collections",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2246,
        "JavaFX Animation",
        "در این درس «JavaFX Animation» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Animation: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Animation: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "TranslateTransition animation = new TranslateTransition(Duration.millis(500), node);\nanimation.setByX(100);\nanimation.play();\n# Java lesson 2246: JavaFX Animation",
        "خروجی نمونه:\nانیمیشن جابه‌جایی اجرا شد.\nتوضیح: انیمیشن در JavaFX.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2247,
        "JavaFX Concurrency",
        "در این درس «JavaFX Concurrency» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Concurrency: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Concurrency: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2247: JavaFX Concurrency",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2248,
        "JavaFX Accessibility",
        "در این درس «JavaFX Accessibility» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaFX Accessibility: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "JavaFX Accessibility: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2248: JavaFX Accessibility",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2249,
        "Swing vs JavaFX",
        "در این درس «Swing vs JavaFX» را بررسی می‌کنیم. در این بخش GUI دسکتاپ را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Swing vs JavaFX: مفاهیم اصلی GUI دسکتاپ و قواعد پایه آن در Java.", "Swing vs JavaFX: نکات عملی GUI دسکتاپ برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین GUI دسکتاپ با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class App extends Application {\n    @Override\n    public void start(Stage stage) {\n        stage.setTitle(\"JavaFX Demo\");\n        stage.setScene(new Scene(new VBox(new Label(\"سلام JavaFX\")), 300, 200));\n        stage.show();\n    }\n    public static void main(String[] args) { launch(args); }\n}\n# Java lesson 2249: Swing vs JavaFX",
        "خروجی نمونه:\nپنجره JavaFX نمایش داده شد.\nتوضیح: برنامه JavaFX ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار GUI دسکتاپ را با ورودی‌های مختلف بسنجید.",
        "text");

})();
