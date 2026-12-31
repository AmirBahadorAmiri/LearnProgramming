(function () {
    const add = cppGroup("46. External Libraries and Application Frameworks");

    add(1286,
        "C++ External Libraries Overview",
        "در این درس «C++ External Libraries Overview» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["C++ External Libraries Overview: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "C++ External Libraries Overview: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"External libraries extend C++ with networking, GUI, graphics, databases, and more.\";\n}\n",
        "External libraries extend C++ with networking, GUI, graphics, databases, and more.",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1287,
        "Boost Libraries",
        "در این درس «Boost Libraries» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Boost Libraries: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Boost Libraries: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <boost/version.hpp>\n#include <iostream>\nint main() { std::cout << (BOOST_VERSION > 0); }\n",
        "1",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1288,
        "Boost.Asio",
        "در این درس «Boost.Asio» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Boost.Asio: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Boost.Asio: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <boost/asio.hpp>\n#include <iostream>\nint main() { boost::asio::io_context io; std::cout << (!io.stopped()); }\n",
        "1",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1289,
        "Boost.Filesystem",
        "در این درس «Boost.Filesystem» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Boost.Filesystem: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Boost.Filesystem: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <boost/filesystem.hpp>\n#include <iostream>\nint main() { boost::filesystem::path p(\"dir/file.txt\"); std::cout << p.filename().string(); }\n",
        "file.txt",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1290,
        "Boost.Test",
        "در این درس «Boost.Test» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Boost.Test: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Boost.Test: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#define BOOST_TEST_MODULE demo\n#include <boost/test/included/unit_test.hpp>\nBOOST_AUTO_TEST_CASE(math) { BOOST_TEST(2 + 2 == 4); }\n",
        "*** No errors detected",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1291,
        "OpenSSL",
        "در این درس «OpenSSL» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["OpenSSL: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "OpenSSL: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <openssl/sha.h>\n#include <iostream>\nint main() { unsigned char out[SHA256_DIGEST_LENGTH]; SHA256(reinterpret_cast<const unsigned char*>(\"abc\"), 3, out); std::cout << std::hex << static_cast<int>(out[0]); }\n",
        "ba",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1292,
        "Qt Framework",
        "در این درس «Qt Framework» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Qt Framework: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Qt Framework: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <QCoreApplication>\n#include <iostream>\nint main(int argc, char** argv) { QCoreApplication app(argc, argv); std::cout << \"Qt core application\"; }\n",
        "Qt core application",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1293,
        "Qt Widgets",
        "در این درس «Qt Widgets» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Qt Widgets: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Qt Widgets: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <QApplication>\n#include <QPushButton>\nint main(int argc, char** argv) { QApplication app(argc, argv); QPushButton button(\"Click\"); button.show(); return app.exec(); }\n",
        "displays a Qt button window",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1294,
        "Qt Quick and QML",
        "در این درس «Qt Quick and QML» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Qt Quick and QML: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Qt Quick and QML: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <QGuiApplication>\n#include <QQmlApplicationEngine>\nint main(int argc, char** argv) { QGuiApplication app(argc, argv); QQmlApplicationEngine engine; engine.load(QUrl(\"qrc:/main.qml\")); return app.exec(); }\n",
        "loads a QML user interface",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1295,
        "wxWidgets",
        "در این درس «wxWidgets» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["wxWidgets: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "wxWidgets: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <wx/wx.h>\nclass App : public wxApp { public: bool OnInit() override { wxFrame* f = new wxFrame(nullptr, wxID_ANY, \"wx\"); f->Show(); return true; } };\nwxIMPLEMENT_APP(App);\n",
        "opens a wxWidgets window",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1296,
        "Dear ImGui",
        "در این درس «Dear ImGui» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Dear ImGui: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Dear ImGui: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include \"imgui.h\"\nvoid frame() { ImGui::NewFrame(); ImGui::Begin(\"Demo\"); ImGui::Text(\"Hello\"); ImGui::End(); ImGui::Render(); }\n",
        "renders an ImGui frame",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1297,
        "SDL",
        "در این درس «SDL» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["SDL: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "SDL: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <SDL2/SDL.h>\n#include <iostream>\nint main() { if (SDL_Init(SDL_INIT_VIDEO) == 0) { std::cout << \"SDL initialized\"; SDL_Quit(); } }\n",
        "SDL initialized",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1298,
        "SFML",
        "در این درس «SFML» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["SFML: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "SFML: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <SFML/Graphics.hpp>\nint main() { sf::RenderWindow window(sf::VideoMode(640, 480), \"SFML\"); while (window.isOpen()) { sf::Event e; while (window.pollEvent(e)) if (e.type == sf::Event::Closed) window.close(); } }\n",
        "opens an SFML window",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1299,
        "GLFW",
        "در این درس «GLFW» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["GLFW: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "GLFW: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <GLFW/glfw3.h>\n#include <iostream>\nint main() { if (glfwInit()) { std::cout << \"GLFW initialized\"; glfwTerminate(); } }\n",
        "GLFW initialized",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1300,
        "OpenGL",
        "در این درس «OpenGL» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["OpenGL: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "OpenGL: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <GLFW/glfw3.h>\nint main() { glfwInit(); GLFWwindow* w = glfwCreateWindow(640, 480, \"GL\", nullptr, nullptr); while (!glfwWindowShouldClose(w)) { glClear(GL_COLOR_BUFFER_BIT); glfwSwapBuffers(w); glfwPollEvents(); } glfwTerminate(); }\n",
        "renders an OpenGL window",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1301,
        "Vulkan",
        "در این درس «Vulkan» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Vulkan: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Vulkan: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <vulkan/vulkan.h>\n#include <iostream>\nint main() { VkInstance instance{}; VkInstanceCreateInfo info{VK_STRUCTURE_TYPE_INSTANCE_CREATE_INFO}; if (vkCreateInstance(&info, nullptr, &instance) == VK_SUCCESS) { std::cout << \"Vulkan instance\"; vkDestroyInstance(instance, nullptr); } }\n",
        "Vulkan instance",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1302,
        "DirectX",
        "در این درس «DirectX» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["DirectX: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "DirectX: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <d3d11.h>\nint main() { ID3D11Device* device = nullptr; D3D_FEATURE_LEVEL level; D3D11CreateDevice(nullptr, D3D_DRIVER_TYPE_HARDWARE, nullptr, 0, nullptr, 0, D3D11_SDK_VERSION, &device, &level, nullptr); if (device) device->Release(); }\n",
        "creates a Direct3D 11 device",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1303,
        "OpenCV",
        "در این درس «OpenCV» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["OpenCV: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "OpenCV: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <opencv2/opencv.hpp>\n#include <iostream>\nint main() { cv::Mat image = cv::Mat::zeros(100, 100, CV_8UC3); std::cout << image.rows; }\n",
        "100",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1304,
        "Eigen",
        "در این درس «Eigen» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Eigen: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Eigen: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <Eigen/Dense>\n#include <iostream>\nint main() { Eigen::Matrix2d a; a << 1, 2, 3, 4; Eigen::Vector2d v(1, 1); std::cout << (a * v).sum(); }\n",
        "10",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1305,
        "Armadillo",
        "در این درس «Armadillo» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Armadillo: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Armadillo: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <armadillo>\n#include <iostream>\nint main() { arma::mat m = { {1, 2}, {3, 4} }; std::cout << arma::accu(m); }\n",
        "10",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1306,
        "gRPC",
        "در این درس «gRPC» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["gRPC: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "gRPC: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <grpcpp/grpcpp.h>\nint main() { auto channel = grpc::CreateChannel(\"localhost:50051\", grpc::InsecureChannelCredentials()); return channel ? 0 : 1; }\n",
        "creates an insecure gRPC channel",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1307,
        "Protocol Buffers",
        "در این درس «Protocol Buffers» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Protocol Buffers: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Protocol Buffers: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <string>\n#include \"message.pb.h\"\n#include <iostream>\nint main() { demo::Person p; p.set_name(\"Ali\"); std::string bytes; p.SerializeToString(&bytes); std::cout << (bytes.size() > 0); }\n",
        "1",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1308,
        "Google Abseil",
        "در این درس «Google Abseil» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Google Abseil: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Google Abseil: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <string>\n#include \"absl/strings/str_cat.h\"\n#include <iostream>\nint main() { std::string s = absl::StrCat(\"C++\", 23); std::cout << s; }\n",
        "C++23",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1309,
        "Asio",
        "در این درس «Asio» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Asio: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Asio: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <asio.hpp>\n#include <iostream>\nint main() { asio::io_context io; std::cout << (!io.stopped()); }\n",
        "1",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1310,
        "SQLite",
        "در این درس «SQLite» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["SQLite: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "SQLite: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <sqlite3.h>\n#include <iostream>\nint main() { sqlite3* db = nullptr; if (sqlite3_open(\":memory:\", &db) == SQLITE_OK) { std::cout << \"SQLite in-memory database\"; sqlite3_close(db); } }\n",
        "SQLite in-memory database",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1311,
        "Database Libraries",
        "در این درس «Database Libraries» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Database Libraries: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Database Libraries: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++ database access commonly uses SQLite, PostgreSQL, MySQL, ODBC, or ORM wrappers.\";\n}\n",
        "C++ database access commonly uses SQLite, PostgreSQL, MySQL, ODBC, or ORM wrappers.",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

    add(1312,
        "Library Selection and Integration",
        "در این درس «Library Selection and Integration» را بررسی می‌کنیم؛ کتابخانه‌ها و فریم‌ورک‌های خارجی دامنهٔ C++ را در گرافیک، شبکه، رابط کاربری و علم داده گسترش می‌دهند.",
        ["Library Selection and Integration: Boost، OpenSSL، Qt، SDL، OpenGL/Vulkan، OpenCV، Eigen، gRPC و SQLite از کتابخانه‌های شناخته‌شده هستند.", "Library Selection and Integration: انتخاب کتابخانه به مجوز، نگهداری، پشتیبانی پلتفرم و هزینهٔ یکپارچه‌سازی بستگی دارد.", "کاربرد عملی: کتابخانه‌ها را با بسته‌بندی مناسب و نسخهٔ ثابت وابستگی‌ها مدیریت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Choose libraries by license, maintenance, platform support, API quality, and size.\";\n}\n",
        "Choose libraries by license, maintenance, platform support, API quality, and size.",
        "پیش از افزودن وابستگی سنگین، جایگزین‌های سبک و نیازهای واقعی را بسنجید.",
        "cpp");

})();
