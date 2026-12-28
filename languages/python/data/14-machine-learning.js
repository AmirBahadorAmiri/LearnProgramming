COURSE_LESSONS.push(
    {
        id: 'py-machine-learning',
        num: '98',
        title: 'Machine Learning Getting Started',
        group: 'Machine Learning',
        summary: 'یادگیری ماشین شاخه‌ای از هوش مصنوعی است که به برنامه اجازه می‌دهد از داده الگو یاد بگیرد و بدون برنامه‌نویسی صریح پیش‌بینی یا تصمیم بگیرد. پایتون با scikit-learn، NumPy و Pandas چرخهٔ آماده‌سازی داده، آموزش مدل، ارزیابی و بهبود آن را پوشش می‌دهد.',
        points: [
            'انواع یادگیری: یادگیری نظارت‌شده (Supervised) با دادهٔ برچسب‌دار برای طبقه‌بندی (Classification) و رگرسیون (Regression)؛ یادگیری بدون نظارت (Unsupervised) برای خوشه‌بندی (Clustering) و کاهش ابعاد؛ و یادگیری تقویتی (Reinforcement) بر پایهٔ پاداش و تعامل.',
            'چرخهٔ پروژه: تعریف مسئله و معیار موفقیت، جمع‌آوری داده، پاک‌سازی و مهندسی ویژگی، تقسیم داده به آموزش/آزمون، انتخاب و آموزش مدل، ارزیابی با معیار درست، تنظیم ابرپارامترها و در نهایت استقرار و پایش مدل.',
            'کتابخانه‌ها: NumPy برای محاسبات عددی، Pandas برای جدول و پاک‌سازی، Matplotlib/Seaborn برای مصورسازی، SciPy برای الگوریتم‌های علمی و scikit-learn برای مدل‌های کلاسیک یادگیری ماشین. TensorFlow و PyTorch برای شبکه‌های عصبی و یادگیری عمیق به کار می‌روند.',
            'ویژگی و برچسب: X ماتریس ویژگی‌ها (Features) و y بردار هدف (Target/Label) است. scikit-learn انتظار آرایه‌های دوبعدی برای X و آرایهٔ یک‌بعدی برای y دارد؛ مقادیر گمشده و دسته‌ای باید پیش از آموزش مدیریت و کدگذاری شوند.',
            'تقسیم داده: train_test_split(X, y, test_size=0.2, random_state=42, stratify=y) داده را به آموزش و آزمون جدا می‌کند؛ stratify توزیع کلاس‌ها را حفظ می‌کند. برای سری‌های زمانی نباید داده را تصادفی تقسیم کرد و باید تقسیم زمانی انجام شود.',
            'پیش‌پردازش: StandardScaler برای مقیاس‌کردن ویژگی‌های عددی، MinMaxScaler برای بازهٔ ۰ تا ۱، OneHotEncoder برای ویژگی‌های دسته‌ای و SimpleImputer برای مقادیر گمشده. اسکیلر باید فقط روی دادهٔ آموزش fit شود و با Pipeline استفاده شود تا نشت داده (Data Leakage) رخ ندهد.',
            'مدل‌های رایج scikit-learn: LinearRegression و LogisticRegression، KNeighborsClassifier، DecisionTreeClassifier/Regressor، RandomForestClassifier، SVC/SVR و KMeans. همهٔ آن‌ها رابط یکسان fit(X_train, y_train)، predict(X) و score(X, y) دارند.',
            'ارزیابی طبقه‌بندی: accuracy برای داده‌های متعادل مناسب است؛ برای داده‌های نامتعادل از precision، recall، F1-score و ROC-AUC و confusion_matrix استفاده کنید. classification_report خلاصهٔ این معیارها را می‌دهد و در مسائل پزشکی/کلاهبرداری باید به recall کلاس مهم توجه کرد.',
            'ارزیابی رگرسیون: mean_absolute_error (MAE)، mean_squared_error (MSE)، root_mean_squared_error (RMSE) و R2 score؛ R2 نزدیک به ۱ نشان‌دهندهٔ توضیح بهتر واریانس است. همیشه ارزیابی را روی دادهٔ آزمون یا با cross_val_score انجام دهید.',
            'بیش‌برازش و تنظیم: مدلی که دادهٔ آموزش را حفظ می‌کند اما روی آزمون ضعیف است بیش‌برازش دارد؛ مدل ساده‌ای که حتی روی آموزش خوب نیست کم‌برازش دارد. با cross_val_score، GridSearchCV/RandomizedSearchCV، منظم‌سازی (Regularization)، کاهش پیچیدگی و دادهٔ بیشتر تعادل را بهبود دهید.',
            'نکات اخلاقی و عملی: همیشه دادهٔ آموزش و آزمون را جدا نگه دارید، از نشت داده (مثل fit کردن scaler روی کل داده) پرهیز کنید، داده‌های حساس را ناشناس کنید و سوگیری داده و مدل را بسنجید. مدل آموزش‌دیده را برای پیش‌بینی آینده با نسخه‌بندی و پایش نگه دارید.'
        ],
        table: {
            headers: ['مرحله/مفهوم', 'ابزار scikit-learn', 'نکته'],
            rows: [
                ['تقسیم داده', 'train_test_split', 'test_size=0.2, stratify=y'],
                ['مقیاس‌کردن', 'StandardScaler / MinMaxScaler', 'فقط fit روی دادهٔ آموزش'],
                ['کدگذاری دسته‌ای', 'OneHotEncoder', 'یا pd.get_dummies'],
                ['مقادیر گمشده', 'SimpleImputer', 'میانگین/میانه/بیشترین تکرار'],
                ['رگرسیون خطی', 'LinearRegression', 'پیش‌بینی عدد پیوسته'],
                ['طبقه‌بندی', 'LogisticRegression / KNN / SVC', 'پیش‌بینی کلاس'],
                ['درخت و جنگل', 'DecisionTree / RandomForest', 'قدرت بیان بالا، خطر بیش‌برازش'],
                ['خوشه‌بندی', 'KMeans', 'بدون برچسب'],
                ['اعتبارسنجی متقاطع', 'cross_val_score', 'تقسیم چندبخشی داده'],
                ['جستجوی ابرپارامتر', 'GridSearchCV', 'بهترین ترکیب پارامترها'],
                ['Pipeline', 'Pipeline([...])', 'جلوگیری از نشت داده'],
                ['طبقه‌بندی metrics', 'accuracy, precision, recall, F1', 'دادهٔ نامتعادل'],
                ['رگرسیون metrics', 'MAE, MSE, R2', 'خطای پیش‌بینی'],
                ['ذخیرهٔ مدل', 'joblib.dump / joblib.load', 'استقرار مدل']
            ]
        },
        code: {
            caption: 'طبقه‌بندی Iris با Pipeline، تقسیم داده و ارزیابی مدل',
            lang: 'python',
            source: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

iris = load_iris()
X, y = iris.data, iris.target
print("شکل داده:", X.shape, y.shape)
print("نام ویژگی‌ها:", iris.feature_names)
print("کلاس‌ها:", iris.target_names)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)

model = Pipeline([
    ("scaler", StandardScaler()),
    ("classifier", LogisticRegression(max_iter=200)),
])

model.fit(X_train, y_train)
predictions = model.predict(X_test)

print("دقت:", accuracy_score(y_test, predictions))
print("ماتریس درهم‌ریختگی:\\n", confusion_matrix(y_test, predictions))
print(classification_report(y_test, predictions, target_names=iris.target_names))`
        },
        extra: {
            caption: 'رگرسیون خطی، خوشه‌بندی KMeans و اعتبارسنجی متقاطع',
            lang: 'python',
            source: `import numpy as np
from sklearn.datasets import make_regression, make_blobs
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.linear_model import LinearRegression
from sklearn.cluster import KMeans
from sklearn.metrics import mean_absolute_error, r2_score

# --- رگرسیون ---
X, y = make_regression(n_samples=120, n_features=3, noise=8, random_state=7)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=7)

reg = LinearRegression()
reg.fit(X_train, y_train)
pred = reg.predict(X_test)

print("ضرایب:", np.round(reg.coef_, 2))
print("عرض از مبدأ:", round(reg.intercept_, 2))
print("MAE:", round(mean_absolute_error(y_test, pred), 2))
print("R2:", round(r2_score(y_test, pred), 3))

# --- خوشه‌بندی ---
X_blobs, _ = make_blobs(n_samples=90, centers=3, cluster_std=1.2, random_state=7)
kmeans = KMeans(n_clusters=3, random_state=7, n_init=10)
labels = kmeans.fit_predict(X_blobs)
print("مراکز خوشه‌ها:\\n", np.round(kmeans.cluster_centers_, 2))
print("اندازهٔ خوشه‌ها:", np.bincount(labels))

# --- اعتبارسنجی متقاطع ---
scores = cross_val_score(reg, X, y, cv=5, scoring="r2")
print("R2 هر بخش:", np.round(scores, 3))
print("میانگین:", round(scores.mean(), 3))`
        },
        tip: 'همیشه Pipeline را جایگزین fit دستی روی کل داده کنید تا نشت داده رخ ندهد؛ معیار ارزیابی را از نیاز واقعی کسب‌وکار انتخاب کنید و نتیجهٔ مدل را روی دادهٔ آزمون یا اعتبارسنجی متقاطع گزارش دهید، نه دادهٔ آموزش.'
    },
    {
        id: 'py-ml-mean-median-mode',
        num: '99',
        title: 'Mean, Median and Mode',
        group: 'Machine Learning',
        summary: 'میانگین، میانه و مُد سه معیار پایهٔ گرایش به مرکز داده هستند. میانگین حساس به مقدارهای پرت است، میانه مقاوم‌تر است و مُد پرتکرارترین مقدار را نشان می‌دهد.',
        points: [
            'میانگین (Mean): مجموع مقادیر تقسیم بر تعداد؛ در NumPy با np.mean(data) و در آمار توصیفی با statistics.mean.',
            'میانه (Median): مقدار وسط پس از مرتب‌سازی؛ اگر تعداد زوج باشد میانگین دو مقدار وسط است. np.median در برابر مقدار پرت مقاوم است.',
            'مُد (Mode): پرتکرارترین مقدار؛ از scipy.stats.mode یا statistics.multimode استفاده کنید چون ممکن است چند مُد وجود داشته باشد.',
            'انتخاب معیار: برای داده‌های متقارن میانگین خوب است؛ برای درآمد یا داده‌های چوله میانه گویاتر است و مُد برای داده‌های دسته‌ای کاربرد دارد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['میانگین', 'np.mean(data)', 'حساس به پرت'],
                ['میانه', 'np.median(data)', 'مقاوم به پرت'],
                ['مُد', 'scipy.stats.mode(data)', 'پرتکرارترین مقدار'],
                ['چند مُد', 'statistics.multimode(data)', 'فهرست مقادیر']
            ]
        },
        code: {
            caption: 'محاسبهٔ میانگین، میانه و مُد',
            lang: 'python',
            source: `import numpy as np
from scipy import stats

data = [12, 15, 15, 18, 22, 15, 90]
print("mean:", np.mean(data))
print("median:", np.median(data))
print("mode:", stats.mode(data, keepdims=False))
print("sorted:", sorted(data))
`
        },
        extra: {
            caption: 'مقایسهٔ مقاومت میانگین در برابر دادهٔ پرت',
            lang: 'python',
            source: `import numpy as np

normal = [10, 12, 13, 14, 15, 16, 18]
with_outlier = normal + [500]
print("mean without outlier:", round(np.mean(normal), 2))
print("mean with outlier:   ", round(np.mean(with_outlier), 2))
print("median without:", np.median(normal))
print("median with:   ", np.median(with_outlier))
`
        },
        tip: 'اگر میانگین و میانهٔ یک مجموعه خیلی فاصله دارند، داده چوله یا دارای مقدار پرت است؛ در گزارش خود هر دو را کنار هم بیاورید و دلیل انتخاب معیار اصلی را توضیح دهید.'
    },
    {
        id: 'py-ml-std-dev',
        num: '100',
        title: 'Standard Deviation',
        group: 'Machine Learning',
        summary: 'انحراف معیار (Standard Deviation) میزان پراکندگی داده حول میانگین را نشان می‌دهد. مقدار کوچک یعنی داده‌ها نزدیک میانگین و مقدار بزرگ یعنی پراکندگی زیاد است.',
        points: [
            'فرمول: انحراف معیار جذر میانگین مربعات فاصلهٔ هر مقدار از میانگین است؛ واحد آن هم‌واحد داده است و همین تفسیر را ساده می‌کند.',
            'محاسبه: np.std(data) انحراف معیار جامعه (ddof=0) و np.std(data, ddof=1) نمونه‌ای را می‌دهد؛ pandas با Series.std() نمونه‌ای را به‌طور پیش‌فرض حساب می‌کند.',
            'وارانس: مربع انحراف معیار است؛ np.var(data) واریانس را برمی‌گرداند و در محاسبات آماری کاربرد دارد.',
            'تفسیر: در توزیع نرمال حدود ۶۸٪ داده‌ها در فاصلهٔ یک انحراف معیار از میانگین و حدود ۹۵٪ در دو انحراف معیار قرار می‌گیرند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['انحراف معیار جامعه', 'np.std(data)', 'ddof=0'],
                ['انحراف معیار نمونه', 'np.std(data, ddof=1)', 'یا pandas std()'],
                ['وارانس', 'np.var(data)', 'مربع انحراف معیار'],
                ['مقایسه', 'std / mean', 'ضریب تغییرات']
            ]
        },
        code: {
            caption: 'محاسبه و مقایسهٔ پراکندگی دو کلاس',
            lang: 'python',
            source: `import numpy as np

class_a = [14, 15, 15, 16, 15]
class_b = [8, 12, 15, 18, 22]

print("A mean/std:", round(np.mean(class_a), 2), round(np.std(class_a), 2))
print("B mean/std:", round(np.mean(class_b), 2), round(np.std(class_b), 2))
print("A variance:", np.var(class_a))
print("B sample std:", round(np.std(class_b, ddof=1), 2))
`
        },
        extra: {
            caption: 'اعتبارسنجی Z-Score برای یافتن مقدار پرت',
            lang: 'python',
            source: `import numpy as np

scores = np.array([48, 51, 50, 52, 49, 53, 95, 50, 52, 51])
mean = scores.mean()
std = scores.std()
z = (scores - mean) / std
outliers = scores[np.abs(z) > 2]
print("mean:", round(mean, 2), "std:", round(std, 2))
print("outliers:", outliers)
`
        },
        tip: 'انحراف معیار را همیشه همراه با میانگین گزارش کنید؛ دو مجموعه می‌توانند میانگین یکسان اما پراکندگی بسیار متفاوت داشته باشند و تصمیم‌گیری فقط بر اساس میانگین گمراه‌کننده است.'
    },
    {
        id: 'py-ml-percentile',
        num: '101',
        title: 'Percentile',
        group: 'Machine Learning',
        summary: 'صدک (Percentile) مقداری است که درصد مشخصی از داده‌ها زیر آن قرار می‌گیرد. صدک‌ها برای توصیف توزیع، شناسایی نقاط پرت و تفسیر داده‌های چوله بسیار مفیدند.',
        points: [
            'تعریف: صدک pام مقداری است که حداقل p درصد داده‌ها کمتر یا مساوی آن هستند؛ میانه همان صدک ۵۰ است.',
            'محاسبه در NumPy: np.percentile(data, 90) صدک ۹۰ را برمی‌گرداند؛ می‌توان لیستی از صدک‌ها مثل [25, 50, 75] داد.',
            'چارک‌ها: صدک ۲۵ (Q1)، ۵۰ (Q2) و ۷۵ (Q3) چارک‌ها هستند؛ IQR = Q3 - Q1 بازهٔ میان‌چهارکی نام دارد و پرت‌ها معمولاً خارج از 1.5×IQR تعریف می‌شوند.',
            'کاربرد: نمرهٔ رتبه‌ای (مثلاً صدک ۹۰ یعنی بهتر از ۹۰٪)، تحلیل تأخیر پاسخ و سقف‌گذاری داده‌های پرت از کاربردهای رایج آن است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['صدک', 'np.percentile(data, p)', 'p بین ۰ و ۱۰۰'],
                ['چند صدک', 'np.percentile(data, [25, 50, 75])', 'آرایهٔ نتایج'],
                ['چارک‌ها', 'Q1 / Q2 / Q3', '۲۵ / ۵۰ / ۷۵'],
                ['IQR', 'Q3 - Q1', 'معیار پراکندگی']
            ]
        },
        code: {
            caption: 'محاسبهٔ صدک‌ها و چارک‌ها',
            lang: 'python',
            source: `import numpy as np

data = [12, 15, 18, 20, 22, 25, 30, 35, 40, 95]
q1, q2, q3 = np.percentile(data, [25, 50, 75])
iqr = q3 - q1
print("Q1, Q2, Q3:", q1, q2, q3)
print("IQR:", iqr)
print("P90:", np.percentile(data, 90))
print("90% of values are below:", np.percentile(data, 90))
`
        },
        extra: {
            caption: 'شناسایی پرت با IQR',
            lang: 'python',
            source: `import numpy as np

values = np.array([10, 12, 13, 12, 11, 14, 15, 13, 12, 80])
q1, q3 = np.percentile(values, [25, 75])
iqr = q3 - q1
lower = q1 - 1.5 * iqr
upper = q3 + 1.5 * iqr
outliers = values[(values < lower) | (values > upper)]
print("bounds:", lower, upper)
print("outliers:", outliers)
`
        },
        tip: 'صدک‌ها را با فرمول‌های درون‌یابی مختلف ممکن است متفاوت ببینید؛ numpy و pandas روش‌های متفاوتی دارند، پس در گزارش بگویید از کدام کتابخانه و تنظیم استفاده کرده‌اید.'
    },
    {
        id: 'py-ml-data-distribution',
        num: '102',
        title: 'Data Distribution',
        group: 'Machine Learning',
        summary: 'توزیع داده توصیف می‌کند که مقادیر چگونه در بازه‌ها پخش شده‌اند. شناخت توزیع برای انتخاب مدل، تبدیل ویژگی و تفسیر آماره‌ها ضروری است و با هیستوگرام و منحنی چگالی دیده می‌شود.',
        points: [
            'انواع رایج: توزیع یکنواخت (Uniform) که همهٔ بازه‌ها احتمال برابر دارند، توزیع نرمال (Gaussian) زنگوله‌ای متقارن، و توزیع‌های چولهٔ راست/چپ با دنبالهٔ بلند.',
            'نمایش: plt.hist(data, bins=..., density=True) هیستوگرام چگالی می‌کشد؛ scatter و boxplot نیز برای دیدن پراکندگی و پرت‌ها مفیدند.',
            'شاخص‌ها: میانگین، انحراف معیار، چولگی (skewness) و کشیدگی (kurtosis) شکل توزیع را توصیف می‌کنند؛ scipy.stats.skew و kurtosis این مقادیر را محاسبه می‌کنند.',
            'کاربرد در مدل: بسیاری از مدل‌ها مثل رگرسیون خطی و KNN داده‌های تقریباً نرمال یا مقیاس‌شده را بهتر می‌پذیرند؛ برای دادهٔ چوله می‌توان از تبدیل لگاریتمی یا Box-Cox استفاده کرد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['یکنواخت', 'np.random.uniform(low, high, n)', 'احتمال برابر'],
                ['نرمال', 'np.random.normal(mean, std, n)', 'زنگوله‌ای'],
                ['چولگی', 'scipy.stats.skew(data)', 'مثبت = دنبالهٔ راست'],
                ['نمایش', 'plt.hist(..., density=True)', 'چگالی توزیع']
            ]
        },
        code: {
            caption: 'مقایسهٔ توزیع یکنواخت و نرمال',
            lang: 'python',
            source: `import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
uniform = rng.uniform(0, 10, 1000)
normal = rng.normal(5, 1.5, 1000)

plt.figure(figsize=(7, 3.5))
plt.hist(uniform, bins=20, alpha=0.6, density=True, label="uniform")
plt.hist(normal, bins=20, alpha=0.6, density=True, label="normal")
plt.title("توزیع داده")
plt.legend()
plt.show()
`
        },
        extra: {
            caption: 'شاخص‌های شکل توزیع',
            lang: 'python',
            source: `import numpy as np
from scipy import stats

rng = np.random.default_rng(1)
income = rng.lognormal(mean=10, sigma=0.8, size=1000)
print("mean:", round(income.mean(), 2))
print("median:", round(np.median(income), 2))
print("skewness:", round(stats.skew(income), 3))
print("kurtosis:", round(stats.kurtosis(income), 3))
`
        },
        tip: 'قبل از انتخاب مدل و پیش‌پردازش، همیشه هیستوگرام متغیرهای عددی را ببینید؛ چولگی شدید می‌تواند دلیل ضعف مدل یا ضرورت تبدیل داده باشد.'
    },
    {
        id: 'py-ml-normal-data',
        num: '103',
        title: 'Normal Data Distribution',
        group: 'Machine Learning',
        summary: 'توزیع نرمال (گاوسی) یک توزیع زنگوله‌ای متقارن است که میانگین و انحراف معیار آن را کامل تعریف می‌کنند. بسیاری از پدیده‌های طبیعی و خطاهای اندازه‌گیری تقریباً نرمال هستند.',
        points: [
            'تولید داده: np.random.normal(loc=میانگین، scale=انحراف معیار، size=n) نمونه‌های تصادفی نرمال می‌سازد؛ برای تکرارپذیری از default_rng(seed) استفاده کنید.',
            'چگالی احتمال: scipy.stats.norm.pdf(x, loc, scale) تابع چگالی و norm.cdf(x, loc, scale) احتمال تجمعی را می‌دهد؛ norm.fit(data) پارامترهای نرمال را برآورد می‌کند.',
            'قاعدهٔ ۶۸-۹۵-۹۹.۷: حدود ۶۸٪ داده‌ها در ±۱σ، ۹۵٪ در ±۲σ و ۹۹.۷٪ در ±۳σ از میانگین هستند.',
            'کاربرد: استانداردسازی با z-score، تولید داده آزمایشی، مدل‌سازی نویز و بررسی فرض نرمال بودن در آزمون‌های آماری.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['تولید', 'rng.normal(loc, scale, size)', 'نمونهٔ تصادفی'],
                ['چگالی', 'norm.pdf(x, loc, scale)', 'ارتفاع منحنی'],
                ['احتمال تجمعی', 'norm.cdf(x, loc, scale)', 'P(X ≤ x)'],
                ['برآورد', 'norm.fit(data)', 'میانگین و انحراف معیار']
            ]
        },
        code: {
            caption: 'تولید و رسم توزیع نرمال',
            lang: 'python',
            source: `import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

rng = np.random.default_rng(42)
data = rng.normal(loc=170, scale=8, size=1000)

fig, ax = plt.subplots(figsize=(6, 3.5))
ax.hist(data, bins=25, density=True, alpha=0.6, color="#93c5fd")
x = np.linspace(data.min(), data.max(), 200)
ax.plot(x, stats.norm.pdf(x, *stats.norm.fit(data)), color="red")
ax.set_title("توزیع نرمال")
fig.tight_layout()
plt.show()
`
        },
        extra: {
            caption: 'احتمال در بازهٔ اطمینان با CDF',
            lang: 'python',
            source: `import numpy as np
from scipy import stats

rng = np.random.default_rng(2)
heights = rng.normal(170, 8, 5000)
p_in_one_sigma = np.mean(np.abs(heights - 170) <= 8)
print("within 1 sigma:", round(float(p_in_one_sigma), 3))
print("P(X < 180):", round(float(stats.norm.cdf(180, 170, 8)), 3))
print("P(160 < X < 180):", round(
    float(stats.norm.cdf(180, 170, 8) - stats.norm.cdf(160, 170, 8)), 3))
`
        },
        tip: 'دادهٔ واقعی به‌ندرت کاملاً نرمال است؛ توزیع نرمال را به‌عنوان تقریب مفید به کار ببرید و پیش از آزمون‌های پارامتری نرمال بودن را با QQ-plot یا آزمون‌های آماری بررسی کنید.'
    },
    {
        id: 'py-ml-scatter-plot',
        num: '104',
        title: 'Scatter Plot',
        group: 'Machine Learning',
        summary: 'نمودار پراکندگی در یادگیری ماشین ابزار اصلی کاوش رابطهٔ دو متغیر است. با آن می‌توان همبستگی، خوشه‌ها، الگوی خطی یا غیرخطی و نقاط پرت را پیش از ساخت مدل دید.',
        points: [
            'ترسیم: plt.scatter(x, y, c=target, cmap="viridis") رابطهٔ دو ویژگی را نشان می‌دهد؛ رنگ می‌تواند برچسب کلاس یا مقدار یک ویژگی سوم باشد.',
            'رگرسیون و طبقه‌بندی: در رگرسیون خطی داده‌ها را با یک خط بررسی می‌کنیم؛ در طبقه‌بندی دو رنگ برای دو کلاس نمایش داده می‌شود تا جدایی‌پذیری دیده شود.',
            'همبستگی: np.corrcoef(x, y)[0, 1] ضریب همبستگی پیرسون را می‌دهد؛ همبستگی رابطهٔ خطی را می‌سنجد و به معنی علیت نیست.',
            'مقیاس و شفافیت: alpha=0.5 در نقاط زیاد، s=اندازه و برچسب‌گذاری محورها برای خوانا بودن نمودار کاوشی ضروری‌اند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['نمایش رابطه', 'plt.scatter(x, y)', 'کاوش دو متغیر'],
                ['رنگ‌بندی کلاس', 'c=labels, cmap=...', 'دیدن جدایی کلاس'],
                ['ضریب همبستگی', 'np.corrcoef(x, y)[0,1]', 'رابطهٔ خطی'],
                ['نقاط زیاد', 'alpha=0.4', 'دیدن چگالی']
            ]
        },
        code: {
            caption: 'پراکندگی دو کلاس و ضریب همبستگی',
            lang: 'python',
            source: `import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(5)
x = rng.uniform(0, 10, 100)
y = 2.5 * x + rng.normal(0, 3, 100)
labels = (y > 15).astype(int)

print("correlation:", round(float(np.corrcoef(x, y)[0, 1]), 3))
plt.figure(figsize=(6, 4))
plt.scatter(x[labels == 0], y[labels == 0], alpha=0.7, label="کم")
plt.scatter(x[labels == 1], y[labels == 1], alpha=0.7, label="زیاد")
plt.xlabel("x")
plt.ylabel("y")
plt.legend()
plt.title("کاوش رابطه")
plt.show()
`
        },
        extra: {
            caption: 'رسم داده‌های رگرسیون با اندازهٔ متغیر',
            lang: 'python',
            source: `import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(8)
area = rng.uniform(50, 200, 80)
price = 0.5 * area + rng.normal(30, 15, 80)
rooms = rng.integers(1, 6, 80)

plt.figure(figsize=(6, 4))
sc = plt.scatter(area, price, s=rooms * 25, c=rooms, cmap="plasma", alpha=0.75)
plt.colorbar(sc, label="تعداد اتاق")
plt.xlabel("متراژ")
plt.ylabel("قیمت")
plt.title("قیمت در برابر متراژ")
plt.show()
`
        },
        tip: 'پیش از نتیجه‌گیری از همبستگی، نمودار را نگاه کنید: رابطهٔ غیرخطی یا وجود زیرگروه می‌تواند با یک عدد همبستگی ساده پنهان شود و مقادیر پرت همبستگی را تحریف کنند.'
    },
    {
        id: 'py-ml-linear-regression',
        num: '105',
        title: 'Linear Regression',
        group: 'Machine Learning',
        summary: 'رگرسیون خطی رابطهٔ یک متغیر هدف پیوسته با یک یا چند ویژگی را با خط (یا ابرصفحه) پیش‌بینی می‌کند. scikit-learn آموزش، پیش‌بینی و ارزیابی آن را در چند خط فراهم می‌کند.',
        points: [
            'مدل: LinearRegression() رابطهٔ y = b0 + b1·x (و برای چند ویژگی، ترکیب خطی) را با کمینه‌کردن مجموع مربعات خطا برآورد می‌کند؛ coef_ شیب‌ها و intercept_ عرض از مبدأ است.',
            'آموزش و پیش‌بینی: model.fit(X_train, y_train) و model.predict(X_test)؛ X باید آرایهٔ دوبعدی (n_samples, n_features) باشد.',
            'ارزیابی: mean_absolute_error، mean_squared_error (یا root_mean_squared_error) و r2_score؛ R² نزدیک ۱ یعنی مدل بخش زیادی از واریانس y را توضیح می‌دهد.',
            'فرض‌ها: رابطهٔ خطی، استقلال خطاها، هم‌گونگی واریانس خطا و نبود هم‌خطی شدید؛ نمودار مقادیر واقعی در برابر پیش‌بینی و باقی‌مانده‌ها برای بررسی مفید است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['آموزش', 'model.fit(X_train, y_train)', 'X دوبعدی'],
                ['پیش‌بینی', 'model.predict(X_test)', 'خروجی پیوسته'],
                ['شیب/عرض', 'coef_ / intercept_', 'پارامترهای خط'],
                ['ارزیابی', 'MAE / RMSE / R²', 'خطا و توضیح واریانس']
            ]
        },
        code: {
            caption: 'رگرسیون خطی با تقسیم داده و ارزیابی',
            lang: 'python',
            source: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(42)
x = rng.uniform(1, 10, 100).reshape(-1, 1)
y = 3.2 * x.ravel() + 5 + rng.normal(0, 2, 100)

X_train, X_test, y_train, y_test = train_test_split(
    x, y, test_size=0.2, random_state=42
)
model = LinearRegression()
model.fit(X_train, y_train)
pred = model.predict(X_test)

print("coef:", round(float(model.coef_[0]), 2), "intercept:", round(model.intercept_, 2))
print("MAE:", round(mean_absolute_error(y_test, pred), 2))
print("R2:", round(r2_score(y_test, pred), 3))
print("predict 12:", round(float(model.predict([[12]])[0]), 2))
`
        },
        extra: {
            caption: 'رسم خط رگرسیون روی داده',
            lang: 'python',
            source: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

rng = np.random.default_rng(7)
X = rng.uniform(0, 10, (60, 1))
y = 2.1 * X.ravel() + 4 + rng.normal(0, 2.5, 60)
model = LinearRegression().fit(X, y)

order = np.argsort(X.ravel())
plt.scatter(X.ravel(), y, alpha=0.7, label="داده")
plt.plot(X.ravel()[order], model.predict(X)[order], color="red", label="خط")
plt.xlabel("x")
plt.ylabel("y")
plt.legend()
plt.title("رگرسیون خطی")
plt.show()
`
        },
        tip: 'رگرسیون خطی خطاهای غیرنرمال یا رابطهٔ منحنی را به‌خوبی مدل نمی‌کند؛ اگر R² پایین بود باقی‌مانده‌ها را رسم کنید تا الگوی پنهان یا نیاز به ویژگی غیرخطی را ببینید.'
    },
    {
        id: 'py-ml-polynomial-regression',
        num: '106',
        title: 'Polynomial Regression',
        group: 'Machine Learning',
        summary: 'رگرسیون چندجمله‌ای رابطهٔ غیرخطی منحنی‌شکل را با افزودن توان‌های x به مدل خطی ممکن می‌کند. این کار با PolynomialFeatures و سپس LinearRegression انجام می‌شود.',
        points: [
            'ایده: هر چندجمله‌ای را می‌توان به‌عنوان رگرسیون خطی روی ویژگی‌های جدید [x, x², x³, ...] در نظر گرفت؛ PolynomialFeatures(degree=d) این ویژگی‌ها را می‌سازد.',
            'پیاده‌سازی: با Pipeline([("poly", PolynomialFeatures(d)), ("lin", LinearRegression())]) از نشت داده جلوگیری کنید؛ fit و predict روی کل پایپ‌لاین انجام شود.',
            'انتخاب درجه: درجهٔ کم کم‌برازش و درجهٔ زیاد بیش‌برازش می‌دهد؛ درجه را با اعتبارسنجی متقاطع یا دادهٔ آزمون انتخاب کنید و R² را روی دادهٔ آزمون بسنجید.',
            'کاربرد: منحنی رشد فروش، مسیر پرتابه، رابطهٔ دما-مصرف انرژی و هر الگویی که خط مستقیم برای آن کافی نیست.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساخت ویژگی', 'PolynomialFeatures(degree=2)', 'ساخت x² و x³'],
                ['مدل نهایی', 'LinearRegression()', 'روی ویژگی‌های جدید'],
                ['پایپ‌لاین', 'Pipeline([(\'poly\', ...), (\'lin\', ...)])', 'جلوگیری از نشت'],
                ['ارزیابی', 'r2_score / cross_val_score', 'انتخاب درجه']
            ]
        },
        code: {
            caption: 'رگرسیون چندجمله‌ای درجه ۲',
            lang: 'python',
            source: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import PolynomialFeatures

rng = np.random.default_rng(10)
X = rng.uniform(-3, 3, (120, 1))
y = 2 * X.ravel() ** 2 - X.ravel() + 1 + rng.normal(0, 1.5, 120)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=1)
model = Pipeline([
    ("poly", PolynomialFeatures(degree=2, include_bias=False)),
    ("lin", LinearRegression()),
])
model.fit(X_train, y_train)
pred = model.predict(X_test)
print("R2:", round(r2_score(y_test, pred), 3))
print("pred at 0:", round(float(model.predict([[0]])[0]), 2))
`
        },
        extra: {
            caption: 'مقایسهٔ درجات مختلف روی دادهٔ آزمون',
            lang: 'python',
            source: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures

rng = np.random.default_rng(3)
X = rng.uniform(-2, 2, (100, 1))
y = X.ravel() ** 3 + rng.normal(0, 2, 100)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)

for degree in [1, 2, 3, 5]:
    model = make_pipeline(PolynomialFeatures(degree), LinearRegression())
    model.fit(X_train, y_train)
    mse = mean_squared_error(y_test, model.predict(X_test))
    print(f"degree={degree} mse={mse:.2f}")
`
        },
        tip: 'درجهٔ بالا را با دقت زیاد انتخاب نکنید: چندجمله‌ای درجهٔ زیاد می‌تواند بین نقاط نوسان شدید کند و بیش‌برازش بدهد؛ همیشه خطای دادهٔ آزمون یا اعتبارسنجی را با خطای آموزش مقایسه کنید.'
    },
    {
        id: 'py-ml-multiple-regression',
        num: '107',
        title: 'Multiple Regression',
        group: 'Machine Learning',
        summary: 'رگرسیون چندگانه رابطهٔ یک متغیر هدف با چند ویژگی را هم‌زمان مدل می‌کند. در scikit-learn شکل کار مانند رگرسیون ساده است، اما X باید چند ستون داشته باشد و تفسیر و پیش‌پردازش اهمیت بیشتری پیدا می‌کند.',
        points: [
            'ورودی چندبعدی: X ماتریسی با شکل (n_samples, n_features) است؛ می‌توان از DataFrame پانداس استفاده کرد و ستون‌های عددی را انتخاب کرد.',
            'مدل و ضرایب: LinearRegression().fit(X, y) برای هر ویژگی یک ضریب در coef_ می‌دهد؛ علامت و اندازهٔ ضریب جهت و سهم نسبی ویژگی را نشان می‌دهد، به شرط مقیاس‌پذیر بودن.',
            'مقیاس و هم‌خطی: مقیاس متفاوت ویژگی‌ها مقایسهٔ ضرایب را گمراه می‌کند؛ StandardScaler یا Pipeline کمک می‌کند. هم‌خطی شدید (VIF بالا) ضرایب را ناپایدار می‌کند.',
            'ارزیابی: R²، MAE و RMSE روی دادهٔ آزمون؛ همچنین مقایسهٔ R² تنظیم‌شده و بررسی باقی‌مانده‌ها برای اطمینان از برازش مناسب.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['X چندستونی', 'X.shape == (n, features)', 'ماتریس ویژگی'],
                ['ضرایب', 'model.coef_', 'یک مقدار به ازای هر ویژگی'],
                ['عرض از مبدأ', 'model.intercept_', 'مقدار ثابت'],
                ['مقیاس', 'StandardScaler + Pipeline', 'تفسیر و پایداری']
            ]
        },
        code: {
            caption: 'رگرسیون چندگانه با DataFrame',
            lang: 'python',
            source: `import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(11)
n = 200
df = pd.DataFrame({
    "area": rng.uniform(50, 180, n),
    "rooms": rng.integers(1, 6, n),
    "age": rng.uniform(0, 25, n),
})
df["price"] = 0.6 * df["area"] + 8 * df["rooms"] - 0.4 * df["age"] + rng.normal(0, 10, n)

X = df[["area", "rooms", "age"]]
y = df["price"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=4)
model = LinearRegression().fit(X_train, y_train)
print("coef:", dict(zip(X.columns, model.coef_.round(2))))
print("intercept:", round(model.intercept_, 2))
print("MAE:", round(mean_absolute_error(y_test, model.predict(X_test)), 2))
`
        },
        extra: {
            caption: 'پایپ‌لاین با مقیاس‌سازی ویژگی‌ها',
            lang: 'python',
            source: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(5)
X = np.column_stack([
    rng.uniform(1000, 5000, 100),  # درآمد
    rng.uniform(1, 5, 100),        # سابقه
])
y = 0.0002 * X[:, 0] + 3 * X[:, 1] + rng.normal(0, 1, 100)

model = make_pipeline(StandardScaler(), LinearRegression())
model.fit(X, y)
print("standardized coef:", model[-1].coef_.round(3))
print("prediction:", model.predict([[3000, 3]])[0].round(2))
`
        },
        tip: 'برای مقایسهٔ اهمیت ویژگی‌ها ابتدا آن‌ها را استاندارد کنید و هم‌خطی را بررسی کنید؛ ضریب بزرگ برای یک ویژگی در حضور ویژگی‌های همبسته لزوماً به معنای اهمیت علّی آن نیست.'
    },
    {
        id: 'py-ml-scale',
        num: '108',
        title: 'Scale',
        group: 'Machine Learning',
        summary: 'بسیاری از الگوریتم‌های یادگیری ماشین به مقیاس ویژگی‌ها حساس‌اند؛ ویژگی با بازهٔ بزرگ می‌تواند وزن بیشتری در محاسبهٔ فاصله یا گرادیان پیدا کند. مقیاس‌سازی داده را در بازهٔ مشترک قرار می‌دهد و آموزش را پایدارتر می‌کند.',
        points: [
            'نرمال‌سازی (Min-Max): MinMaxScaler داده را به بازهٔ [0, 1] می‌برد؛ برای شبکه‌های عصبی و داده‌های بدون مقدار پرت مناسب است اما به پرت حساس است.',
            'استانداردسازی (Standardization): StandardScaler میانگین را صفر و انحراف معیار را یک می‌کند؛ برای رگرسیون، SVM، PCA و KNN رایج‌تر است.',
            'جلوگیری از نشت داده: scaler باید فقط روی دادهٔ آموزش fit شود و روی دادهٔ آزمون transform؛ استفاده از Pipeline این کار را خودکار و ایمن می‌کند.',
            'الگوریتم‌های حساس: KNN، SVM، K-Means، PCA و رگرسیون با منظم‌سازی به مقیاس حساس‌اند؛ درخت‌ها و جنگل‌های تصادفی معمولاً حساسیت کمتری دارند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['Min-Max', 'MinMaxScaler()', 'بازهٔ ۰ تا ۱'],
                ['استانداردسازی', 'StandardScaler()', 'میانگین ۰، واریانس ۱'],
                ['قاعدهٔ طلایی', 'fit روی train، transform روی test', 'جلوگیری از نشت'],
                ['Pipeline', 'make_pipeline(scaler, model)', 'کد ایمن و کوتاه']
            ]
        },
        code: {
            caption: 'استانداردسازی درست با Pipeline',
            lang: 'python',
            source: `import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(21)
X = np.column_stack([
    rng.normal(170, 10, 200),
    rng.normal(60, 12, 200),
    rng.uniform(0, 100000, 200),
])
y = (X[:, 0] > 170).astype(int)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)

model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
model.fit(X_train, y_train)
print("score:", round(model.score(X_test, y_test), 3))
print("scaler mean:", model[0].mean_.round(2))
`
        },
        extra: {
            caption: 'مقایسهٔ MinMax و Standard روی یک ویژگی',
            lang: 'python',
            source: `import numpy as np
from sklearn.preprocessing import MinMaxScaler, StandardScaler

data = np.array([[10], [20], [30], [40], [100]])
minmax = MinMaxScaler().fit_transform(data)
standard = StandardScaler().fit_transform(data)
print("minmax:", minmax.ravel().round(2))
print("standard:", standard.ravel().round(2))
print("minmax mean/std:", minmax.mean().round(2), minmax.std().round(2))
`
        },
        tip: 'در Pipeline اسکیلر را همیشه داخل پایپ‌لاین قرار دهید تا هنگام اعتبارسنجی متقاطع فقط روی هر fold آموزش fit شود؛ اگر scaler را روی کل داده fit کنید، نشت داده رخ می‌دهد و ارزیابی خوش‌بینانه می‌شود.'
    },
    {
        id: 'py-ml-train-test',
        num: '109',
        title: 'Train/Test',
        group: 'Machine Learning',
        summary: 'برای سنجش واقعی عملکرد مدل، داده را به دو بخش آموزش و آزمون تقسیم می‌کنیم. مدل روی دادهٔ آموزش یاد می‌گیرد و روی دادهٔ آزمون که هرگز ندیده ارزیابی می‌شود.',
        points: [
            'تقسیم پایه: train_test_split(X, y, test_size=0.2, random_state=42)؛ ۲۰٪ برای آزمون معمول است و random_state نتیجه را تکرارپذیر می‌کند.',
            'طبقه‌بندی متعادل: stratify=y توزیع کلاس‌ها را در هر دو بخش حفظ می‌کند؛ برای کلاس‌های نامتعادل ضروری است.',
            'ارزیابی: مدل را فقط با X_train/y_train آموزش دهید و با X_test/y_test بسنجید؛ برای انتخاب مدل و ابرپارامتر از دادهٔ آموزش/اعتبارسنجی و اعتبارسنجی متقاطع استفاده کنید تا دادهٔ آزمون دست‌نخورده بماند.',
            'بیش‌برازش و کم‌برازش: خطای کم روی آموزش و خطای زیاد روی آزمون نشانهٔ بیش‌برازش است؛ خطای زیاد در هر دو نشانهٔ کم‌برازش یا ویژگی‌های ناکافی.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['تقسیم', 'train_test_split(...)', 'X_train, X_test, y_train, y_test'],
                ['نسبت آزمون', 'test_size=0.2', '۲۰٪ معمول'],
                ['تکرارپذیری', 'random_state=42', 'تقسیم ثابت'],
                ['حفظ کلاس‌ها', 'stratify=y', 'طبقه‌بندی نامتعادل']
            ]
        },
        code: {
            caption: 'تقسیم داده و مقایسهٔ خطای آموزش/آزمون',
            lang: 'python',
            source: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(0)
X = rng.uniform(-5, 5, (150, 1))
y = X.ravel() ** 2 + rng.normal(0, 3, 150)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
model = LinearRegression().fit(X_train, y_train)
train_mse = mean_squared_error(y_train, model.predict(X_train))
test_mse = mean_squared_error(y_test, model.predict(X_test))
print("train MSE:", round(train_mse, 2))
print("test  MSE:", round(test_mse, 2))
print("sizes:", len(X_train), len(X_test))
`
        },
        extra: {
            caption: 'تقسیم لایه‌بندی‌شده برای دادهٔ نامتعادل',
            lang: 'python',
            source: `import numpy as np
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(4)
X = rng.normal(size=(1000, 3))
y = (rng.uniform(size=1000) < 0.1).astype(int)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=1, stratify=y
)
print("train positives:", int(y_train.sum()), "/", len(y_train))
print("test  positives:", int(y_test.sum()), "/", len(y_test))
`
        },
        tip: 'دادهٔ آزمون را هرگز برای انتخاب مدل یا تنظیم ابرپارامتر استفاده نکنید؛ اگر زیاد به آن نگاه کنید، ارزیابی شما خوش‌بینانه می‌شود و مدل روی دادهٔ جدید ضعیف عمل خواهد کرد.'
    },
    {
        id: 'py-ml-decision-tree',
        num: '110',
        title: 'Decision Tree',
        group: 'Machine Learning',
        summary: 'درخت تصمیم مدلی قابل‌تفسیر است که با پرسیدن شرط‌های متوالی روی ویژگی‌ها داده را به گروه‌های خالص تقسیم می‌کند. DecisionTreeClassifier برای طبقه‌بندی و DecisionTreeRegressor برای رگرسیون به کار می‌رود.',
        points: [
            'آموزش: مدل = DecisionTreeClassifier(max_depth=3, random_state=0) و model.fit(X_train, y_train)؛ max_depth عمق درخت را محدود و از بیش‌برازش جلوگیری می‌کند.',
            'معیار تقسیم: پیش‌فرض Gini است و entropy (اطلاعات) نیز قابل انتخاب است؛ درخت در هر گره ویژگی و آستانه‌ای را انتخاب می‌کند که ناخالصی را بیشتر کاهش دهد.',
            'تفسیر: plot_tree(model, feature_names=..., class_names=..., filled=True) ساختار درخت را رسم می‌کند؛ feature_importances_ اهمیت نسبی ویژگی‌ها را نشان می‌دهد.',
            'کنترل پیچیدگی: max_depth، min_samples_split، min_samples_leaf و ccp_alpha بیش‌برازش را کنترل می‌کنند؛ درخت بدون محدودیت تا خالص‌شدن کامل برگ‌ها رشد می‌کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['طبقه‌بندی', 'DecisionTreeClassifier()', 'کلاس گسسته'],
                ['رگرسیون', 'DecisionTreeRegressor()', 'هدف پیوسته'],
                ['محدودیت عمق', 'max_depth=3', 'کاهش بیش‌برازش'],
                ['رسم درخت', 'plot_tree(model)', 'قابل‌تفسیر']
            ]
        },
        code: {
            caption: 'آموزش درخت تصمیم و رسم آن',
            lang: 'python',
            source: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, plot_tree
import matplotlib.pyplot as plt

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data, iris.target, test_size=0.25, random_state=42, stratify=iris.target
)
model = DecisionTreeClassifier(max_depth=3, random_state=0)
model.fit(X_train, y_train)
print("accuracy:", round(model.score(X_test, y_test), 3))
print("importances:", model.feature_importances_.round(2))

plt.figure(figsize=(10, 5))
plot_tree(model, feature_names=iris.feature_names,
          class_names=iris.target_names, filled=True, rounded=True)
plt.show()
`
        },
        extra: {
            caption: 'درخت رگرسیون برای پیش‌بینی عدد',
            lang: 'python',
            source: `import numpy as np
from sklearn.tree import DecisionTreeRegressor

rng = np.random.default_rng(2)
X = rng.uniform(0, 10, (80, 1))
y = np.sin(X.ravel()) * 10 + rng.normal(0, 1, 80)
model = DecisionTreeRegressor(max_depth=4, min_samples_leaf=5, random_state=0)
model.fit(X, y)
for value in [1.0, 5.0, 8.0]:
    print(value, "->", round(float(model.predict([[value]])[0]), 2))
`
        },
        tip: 'درخت عمیق تقریباً دادهٔ آموزش را حفظ می‌کند و بیش‌برازش می‌دهد؛ عمق و حداقل نمونهٔ برگ را تنظیم کنید و برای عملکرد بهتر معمولاً چند درخت را در قالب جنگل تصادفی ترکیب کنید.'
    },
    {
        id: 'py-ml-confusion-matrix',
        num: '111',
        title: 'Confusion Matrix',
        group: 'Machine Learning',
        summary: 'ماتریس درهم‌ریختگی (Confusion Matrix) عملکرد طبقه‌بندی را به تفکیک چهار حالت درست/غلط نشان می‌دهد. از آن می‌توان دقت، حساسیت، ویژگی و نرخ خطا را استخراج کرد و برای داده‌های نامتعادل بسیار مهم است.',
        points: [
            'ساختار: سطرها کلاس واقعی و ستون‌ها کلاس پیش‌بینی‌شده هستند؛ برای دو کلاس: TN، FP، FN و TP. در scikit-learn confusion_matrix(y_true, y_pred).',
            'معیارها: accuracy = (TP+TN)/کل؛ precision = TP/(TP+FP)؛ recall/حساسیت = TP/(TP+FN)؛ F1 میانگین هماهنگ آن‌هاست.',
            'نمایش: ConfusionMatrixDisplay.from_predictions(y_test, y_pred) یا از مدل رسم می‌کند؛ classification_report نیز همهٔ معیارها را برای هر کلاس می‌دهد.',
            'دادهٔ نامتعادل: وقتی ۹۹٪ داده منفی است، مدلی که همیشه منفی می‌گوید accuracy=۰.۹۹ دارد اما recall=۰؛ به همین دلیل به recall، precision و F1 نگاه کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ماتریس', 'confusion_matrix(y_true, y_pred)', '۲×۲ برای دو کلاس'],
                ['دقت', 'accuracy', 'درست‌ها / کل'],
                ['دقت مثبت', 'precision', 'TP / (TP + FP)'],
                ['بازیابی', 'recall', 'TP / (TP + FN)'],
                ['نمایش', 'ConfusionMatrixDisplay', 'از_predictions']
            ]
        },
        code: {
            caption: 'ماتریس درهم‌ریختگی و گزارش طبقه‌بندی',
            lang: 'python',
            source: `from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (ConfusionMatrixDisplay, classification_report,
                             confusion_matrix)
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.25, random_state=0, stratify=data.target
)
scaler = StandardScaler()
model = LogisticRegression(max_iter=2000)
model.fit(scaler.fit_transform(X_train), y_train)
pred = model.predict(scaler.transform(X_test))

cm = confusion_matrix(y_test, pred)
print(cm)
print(classification_report(y_test, pred, target_names=data.target_names))
disp = ConfusionMatrixDisplay(cm, display_labels=data.target_names)
disp.plot(cmap="Blues")
plt.show()
`
        },
        extra: {
            caption: 'محاسبهٔ دستی معیارها از ماتریس',
            lang: 'python',
            source: `from sklearn.metrics import confusion_matrix

y_true = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]
y_pred = [1, 1, 0, 0, 1, 0, 0, 0, 0, 0]
tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()
accuracy = (tp + tn) / (tp + tn + fp + fn)
precision = tp / (tp + fp) if (tp + fp) else 0
recall = tp / (tp + fn) if (tp + fn) else 0
print(f"accuracy={accuracy:.2f} precision={precision:.2f} recall={recall:.2f}")
`
        },
        tip: 'در مسائل واقعی همیشه ماتریس را جدا از accuracy ببینید؛ نوع خطا مهم است: در تشخیص بیماری نباید FN زیاد باشد (recall بالا) و در فیلتر هرزنامه نباید FP زیاد باشد (precision بالا).'
    },
    {
        id: 'py-ml-hierarchical-clustering',
        num: '112',
        title: 'Hierarchical Clustering',
        group: 'Machine Learning',
        summary: 'خوشه‌بندی سلسله‌مراتبی داده‌ها را به‌صورت درختی گروه‌بندی می‌کند و برخلاف K-Means نیازی به تعیین تعداد خوشه از ابتدا ندارد. نتیجه به‌صورت دندروگرام نمایش داده می‌شود و سپس با بریدن درخت تعداد خوشه انتخاب می‌شود.',
        points: [
            'الگوریتم تجمعی (Agglomerative): هر نقطه ابتدا یک خوشه است و در هر گام دو خوشهٔ نزدیک‌تر ادغام می‌شوند؛ linkage نوع فاصله را تعیین می‌کند: ward (پیش‌فرض)، complete، average، single.',
            'پیاده‌سازی: AgglomerativeClustering(n_clusters=k).fit(X) یا scipy.cluster.hierarchy.linkage(X, method=\'ward\')؛ برچسب‌ها با labels_ یا fcluster به دست می‌آیند.',
            'دندروگرام: dendrogram(linkage(X, method=\'ward\')) فاصلهٔ ادغام‌ها را نشان می‌دهد؛ با cutting در ارتفاع مناسب یا use نکردن n_clusters تعداد خوشه انتخاب می‌شود.',
            'مزایا و محدودیت: تفسیرپذیری و نمودار درختی جذاب است اما برای داده‌های بزرگ حافظه و زمان O(n²) یا بیشتر لازم می‌شود و به مقیاس حساس است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['Agglomerative', 'AgglomerativeClustering(n_clusters=k)', 'ادغام خوشه‌ها'],
                ['Linkage', 'linkage(X, method=\'ward\')', 'فاصلهٔ خوشه‌ها'],
                ['دندروگرام', 'dendrogram(linkage_matrix)', 'نمایش درخت'],
                ['بریدن درخت', 'fcluster(linkage_matrix, t, \'distance\')', 'تعداد خوشه']
            ]
        },
        code: {
            caption: 'خوشه‌بندی سلسله‌مراتبی و دندروگرام',
            lang: 'python',
            source: `import matplotlib.pyplot as plt
import numpy as np
from scipy.cluster.hierarchy import dendrogram, linkage
from sklearn.cluster import AgglomerativeClustering

rng = np.random.default_rng(3)
X = np.vstack([
    rng.normal((0, 0), 0.5, (20, 2)),
    rng.normal((4, 4), 0.6, (20, 2)),
    rng.normal((0, 5), 0.5, (20, 2)),
])

model = AgglomerativeClustering(n_clusters=3, linkage="ward")
labels = model.fit_predict(X)
print("clusters:", np.bincount(labels))

Z = linkage(X, method="ward")
plt.figure(figsize=(8, 4))
dendrogram(Z, truncate_mode="lastp", p=15)
plt.title("دندروگرام")
plt.xlabel("خوشه‌ها")
plt.ylabel("فاصله")
plt.show()
`
        },
        extra: {
            caption: 'بریدن دندروگرام با فاصلهٔ ثابت',
            lang: 'python',
            source: `import numpy as np
from scipy.cluster.hierarchy import fcluster, linkage
from sklearn.datasets import make_blobs

X, _ = make_blobs(n_samples=60, centers=3, cluster_std=0.7, random_state=7)
Z = linkage(X, method="complete")
for distance in [1.5, 3.0]:
    groups = fcluster(Z, t=distance, criterion="distance")
    print("distance", distance, "-> clusters:", len(set(groups)))
`
        },
        tip: 'ویژگی‌ها را قبل از خوشه‌بندی سلسله‌مراتبی استاندارد کنید، چون خوشه‌بندی بر پایهٔ فاصله است؛ برای داده‌های خیلی بزرگ یا خیلی پرابعاد روش‌های مقیاس‌پذیرتر مثل K-Means یا DBSCAN را در نظر بگیرید.'
    },
    {
        id: 'py-ml-logistic-regression',
        num: '113',
        title: 'Logistic Regression',
        group: 'Machine Learning',
        summary: 'رگرسیون لجستیک با وجود نامش، یک الگوریتم طبقه‌بندی است که احتمال تعلق به کلاس مثبت را با تابع سیگموئید مدل می‌کند. مرز تصمیم آن خطی است و برای طبقه‌بندی دودویی و چندکلاسی کاربرد گسترده دارد.',
        points: [
            'مدل: LogisticRegression() تابع z = b0 + Σ wi·xi را محاسبه و احتمال p = 1 / (1 + e^(−z)) را پیش‌بینی می‌کند؛ آستانهٔ پیش‌فرض ۰.۵ است.',
            'آموزش: model.fit(X_train, y_train) با کمینه‌کردن log-loss انجام می‌شود؛ مقیاس ویژگی‌ها مهم است پس StandardScaler را در Pipeline قرار دهید و در صورت هشدار همگرایی max_iter را افزایش دهید.',
            'پیش‌بینی: predict(X) کلاس و predict_proba(X)[:, 1] احتمال کلاس مثبت را می‌دهد؛ با تغییر آستانه می‌توان بین precision و recall تعادل برقرار کرد.',
            'چندکلاسی: به‌صورت پیش‌فرض با لاجستیک چندجمله‌ای (multinomial) یا One-vs-Rest کار می‌کند؛ class_weight=\'balanced\' برای داده‌های نامتعادل مفید است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['نوع', 'طبقه‌بندی', 'برخلاف نام، رگرسیون نیست'],
                ['پیش‌بینی کلاس', 'predict(X)', '۰ یا ۱'],
                ['احتمال', 'predict_proba(X)[:, 1]', 'بین ۰ و ۱'],
                ['منظم‌سازی', 'C (پیش‌فرض ۱)', 'C کوچک‌تر = منظم‌سازی بیشتر']
            ]
        },
        code: {
            caption: 'طبقه‌بندی دودویی با رگرسیون لجستیک',
            lang: 'python',
            source: `from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.25, random_state=1, stratify=data.target
)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000))
model.fit(X_train, y_train)
prob = model.predict_proba(X_test)[:, 1]
print("accuracy:", round(model.score(X_test, y_test), 3))
print("AUC:", round(roc_auc_score(y_test, prob), 3))
print("sample probabilities:", prob[:5].round(2))
`
        },
        extra: {
            caption: 'تغییر آستانه برای افزایش recall',
            lang: 'python',
            source: `from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=300, weights=[0.8, 0.2], random_state=3)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)
model = LogisticRegression(max_iter=1000).fit(X_train, y_train)
prob = model.predict_proba(X_test)[:, 1]
for threshold in [0.5, 0.3]:
    pred = (prob >= threshold).astype(int)
    tn, fp, fn, tp = confusion_matrix(y_test, pred).ravel()
    print(threshold, "TP:", tp, "FN:", fn, "FP:", fp)
`
        },
        tip: 'رگرسیون لجستیک مرز تصمیم خطی دارد؛ اگر کلاس‌ها با مرز منحنی جدا می‌شوند، ویژگی‌های تعاملی یا غیرخطی اضافه کنید یا مدل‌های درختی و SVM با هستهٔ غیرخطی را امتحان کنید.'
    },
    {
        id: 'py-ml-grid-search',
        num: '114',
        title: 'Grid Search',
        group: 'Machine Learning',
        summary: 'جستجوی شبکه‌ای (Grid Search) همهٔ ترکیب‌های ابرپارامترهای مشخص‌شده را با اعتبارسنجی متقاطع آزمایش می‌کند و بهترین ترکیب را پیدا می‌کند. این کار انتخاب دستی را حذف می‌کند اما هزینهٔ محاسباتی دارد.',
        points: [
            'تعریف شبکه: param_grid = {"C": [0.1, 1, 10], "kernel": ["linear", "rbf"]}؛ کلیدها نام پارامتر مدل یا مراحل Pipeline مثل "model__C" هستند.',
            'اجرا: GridSearchCV(model, param_grid, cv=5, scoring="f1") سپس grid.fit(X_train, y_train)؛ ویژگی‌های best_params_، best_score_ و best_estimator_ در دسترس‌اند.',
            'ارزیابی نهایی: بهترین مدل را روی دادهٔ آزمون دست‌نخورده بسنجید: grid.best_estimator_.score(X_test, y_test)؛ در Pipeline باید param_grid با نام مراحل ساخته شود.',
            'هزینه و جایگزین: تعداد ترکیب‌ها × تعداد fold آموزش انجام می‌شود؛ برای فضای بزرگ از RandomizedSearchCV یا HalvingGridSearchCV استفاده کنید و n_jobs=-1 موازی‌سازی را فعال می‌کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['شبکهٔ پارامتر', 'param_grid = {...}', 'نام پارامتر → لیست مقادیر'],
                ['جستجو', 'GridSearchCV(estimator, param_grid, cv=5)', 'ارزیابی همهٔ ترکیب‌ها'],
                ['بهترین', 'best_params_ / best_estimator_', 'پس از fit'],
                ['جایگزین سریع', 'RandomizedSearchCV', 'فضای بزرگ']
            ]
        },
        code: {
            caption: 'جستجوی شبکه‌ای برای SVM با Pipeline',
            lang: 'python',
            source: `from sklearn.datasets import load_iris
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data, iris.target, test_size=0.25, random_state=0, stratify=iris.target
)
pipe = Pipeline([("scaler", StandardScaler()), ("svc", SVC())])
param_grid = {
    "svc__C": [0.1, 1, 10],
    "svc__kernel": ["linear", "rbf"],
    "svc__gamma": ["scale", 0.1],
}
grid = GridSearchCV(pipe, param_grid, cv=5, scoring="accuracy")
grid.fit(X_train, y_train)
print("best params:", grid.best_params_)
print("cv score:", round(grid.best_score_, 3))
print("test score:", round(grid.score(X_test, y_test), 3))
`
        },
        extra: {
            caption: 'جستجوی تصادفی برای فضای بزرگ',
            lang: 'python',
            source: `from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import RandomizedSearchCV, train_test_split
from scipy.stats import randint

X, y = make_classification(n_samples=300, n_features=8, random_state=4)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
param_dist = {
    "n_estimators": randint(50, 200),
    "max_depth": [None, 3, 5, 8],
    "min_samples_leaf": randint(1, 5),
}
search = RandomizedSearchCV(RandomForestClassifier(random_state=0), param_dist,
                            n_iter=10, cv=3, random_state=0)
search.fit(X_train, y_train)
print("best:", search.best_params_)
print("test score:", round(search.score(X_test, y_test), 3))
`
        },
        tip: 'برای جلوگیری از نشت داده، هرگونه پیش‌پردازش مانند StandardScaler را داخل Pipeline بگذارید و نام مرحله را در param_grid بیاورید؛ دادهٔ آزمون را فقط برای ارزیابی نهایی بهترین مدل به کار ببرید.'
    },
    {
        id: 'py-ml-categorical-data',
        num: '115',
        title: 'Categorical Data',
        group: 'Machine Learning',
        summary: 'بسیاری از الگوریتم‌ها فقط با اعداد کار می‌کنند، بنابراین داده‌های دسته‌ای مثل شهر، رنگ یا نوع محصول باید کدگذاری شوند. انتخاب روش کدگذاری درست از بروز ترتیب ساختگی و نشت داده جلوگیری می‌کند.',
        points: [
            'One-Hot Encoding: برای هر دسته یک ستون ۰/۱ می‌سازد و ترتیب ساختگی ایجاد نمی‌کند؛ OneHotEncoder(handle_unknown="ignore") و در پانداس pd.get_dummies(df, columns=[...]).',
            'Label/Ordinal Encoding: هر دسته را به یک عدد صحیح نگاشت می‌کند؛ برای متغیرهای ترتیبی (کم/متوسط/زیاد) مناسب است اما برای دسته‌های بدون ترتیب می‌تواند مدل را گمراه کند.',
            'در Pipeline: ColumnTransformer برای اعمال OneHotEncoder روی ستون‌های دسته‌ای و StandardScaler روی ستون‌های عددی به کار می‌رود؛ fit روی دادهٔ آموزش انجام می‌شود.',
            'دسته‌های زیاد: Cardinality بالا باعث ستون‌های بسیار زیاد می‌شود؛ می‌توان دسته‌های کم‌تکرار را در «سایر» ادغام کرد یا از روش‌های Target Encoding با احتیاط استفاده کرد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['One-Hot', 'OneHotEncoder(handle_unknown=\'ignore\')', 'بدون ترتیب ساختگی'],
                ['پانداس', 'pd.get_dummies(df)', 'ستون‌های ۰/۱'],
                ['Ordinal', 'OrdinalEncoder(categories=[...])', 'متغیر ترتیبی'],
                ['ترکیب', 'ColumnTransformer([...])', 'عدد و دسته با هم']
            ]
        },
        code: {
            caption: 'کدگذاری One-Hot و ColumnTransformer',
            lang: 'python',
            source: `import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

df = pd.DataFrame({
    "age": [22, 35, 28, 45, 31, 52],
    "city": ["تهران", "شیراز", "تهران", "تبریز", "شیراز", "تهران"],
    "plan": ["basic", "pro", "pro", "basic", "pro", "basic"],
    "churn": [1, 0, 0, 1, 0, 1],
})
X = df[["age", "city", "plan"]]
y = df["churn"]

preprocess = ColumnTransformer([
    ("num", StandardScaler(), ["age"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city", "plan"]),
])
pipe = Pipeline([("prep", preprocess), ("model", LogisticRegression())])
pipe.fit(X, y)
print("encoded columns:", len(pipe.named_steps["prep"].get_feature_names_out()))
print("prediction:", pipe.predict(pd.DataFrame({"age": [30], "city": ["تهران"], "plan": ["pro"]}))[0])
`
        },
        extra: {
            caption: 'کدگذاری ترتیبی و get_dummies',
            lang: 'python',
            source: `import pandas as pd
from sklearn.preprocessing import OrdinalEncoder

df = pd.DataFrame({"size": ["S", "M", "L", "M", "S"], "price": [10, 20, 30, 22, 11]})
encoder = OrdinalEncoder(categories=[["S", "M", "L"]])
df["size_code"] = encoder.fit_transform(df[["size"]])
print(df)

dummies = pd.get_dummies(df, columns=["size"], prefix="size")
print(dummies.columns.tolist())
print(dummies.head(3))
`
        },
        tip: 'از get_dummies قبل از تقسیم داده استفاده نکنید اگر ستون‌های حاصل ممکن است در آزمون و آموزش متفاوت باشند؛ OneHotEncoder داخل Pipeline این مشکل و مشکل دسته‌های نادیده را بهتر مدیریت می‌کند.'
    },
    {
        id: 'py-ml-k-means',
        num: '116',
        title: 'K-means',
        group: 'Machine Learning',
        summary: 'K-Means یک الگوریتم خوشه‌بندی بدون نظارت است که داده‌ها را به k خوشه تقسیم می‌کند. این الگوریتم مرکز هر خوشه را به‌طور تکراری به میانگین نقاط آن نزدیک می‌کند تا مجموع فاصله‌ها کم شود.',
        points: [
            'الگوریتم: k مرکز اولیه انتخاب می‌شود (با k-means++)، هر نقطه به نزدیک‌ترین مرکز نسبت داده می‌شود و مراکز به میانگین خوشه‌ها به‌روزرسانی می‌شوند تا همگرایی.',
            'پیاده‌سازی: KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)؛ labels_ خوشهٔ هر نقطه، cluster_centers_ مراکز و inertia_ مجموع مربعات فاصله‌هاست.',
            'انتخاب k: روش Elbow با رسم inertia برای kهای مختلف و Silhouette Score (نزدیک به ۱ بهتر)؛ داده را قبل از خوشه‌بندی با StandardScaler استاندارد کنید.',
            'محدودیت‌ها: باید k را از قبل تعیین کرد، به مقدار پرت و مقیاس حساس است و خوشه‌ها را کروی و مشابه فرض می‌کند؛ برای شکل‌های پیچیده DBSCAN بهتر است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['مدل', 'KMeans(n_clusters=3)', 'خوشه‌بندی مسطح'],
                ['برچسب‌ها', 'model.labels_', 'شمارهٔ خوشهٔ هر نقطه'],
                ['مراکز', 'model.cluster_centers_', 'مختصات مرکز'],
                ['ارزیابی', 'inertia_ / silhouette_score', 'انتخاب k']
            ]
        },
        code: {
            caption: 'خوشه‌بندی K-Means و انتخاب k با elbow',
            lang: 'python',
            source: `import matplotlib.pyplot as plt
import numpy as np
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

X, _ = make_blobs(n_samples=250, centers=4, cluster_std=0.8, random_state=42)
X = StandardScaler().fit_transform(X)

inertias = []
for k in range(1, 8):
    model = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    inertias.append(model.inertia_)

plt.plot(range(1, 8), inertias, marker="o")
plt.xlabel("k")
plt.ylabel("inertia")
plt.title("Elbow")
plt.show()

best = KMeans(n_clusters=4, n_init=10, random_state=0).fit(X)
print("silhouette:", round(silhouette_score(X, best.labels_), 3))
print("centers shape:", best.cluster_centers_.shape)
`
        },
        extra: {
            caption: 'پیش‌بینی خوشهٔ نقاط جدید',
            lang: 'python',
            source: `import numpy as np
from sklearn.cluster import KMeans

X = np.array([[1, 1], [1.5, 2], [8, 8], [9, 9], [1.2, 0.8], [8.5, 7.5]])
model = KMeans(n_clusters=2, n_init=10, random_state=0).fit(X)
print("labels:", model.labels_)
new_points = np.array([[1.1, 1.1], [8.2, 8.2]])
print("predict:", model.predict(new_points))
print("distances:", model.transform(new_points).round(2))
`
        },
        tip: 'KMeans با random_state ثابت ممکن است در اجراهای مختلف به خوشه‌بندی متفاوتی برسد؛ همیشه چند n_init و چند مقدار k را امتحان کنید و نتیجه را با نمودار پراکندگی و معیار silhouette ارزیابی کنید.'
    },
    {
        id: 'py-ml-bootstrap-aggregation',
        num: '117',
        title: 'Bootstrap Aggregation',
        group: 'Machine Learning',
        summary: 'Bootstrap Aggregation یا Bagging با نمونه‌گیری تصادفی با جایگذاری از دادهٔ آموزش، چند مدل مستقل می‌سازد و پیش‌بینی‌ها را با رأی‌گیری یا میانگین ترکیب می‌کند. این کار واریانس پیش‌بینی مدل‌های پرنوسان مثل درخت را کاهش می‌دهد.',
        points: [
            'Bootstrap: در هر تکرار n نمونه با جایگذاری از دادهٔ آموزش انتخاب می‌شود؛ بعضی نمونه‌ها چند بار و بعضی هرگز در آن نمونه دیده نمی‌شوند (داده‌های out-of-bag).',
            'BaggingClassifier/BaggingRegressor: BaggingClassifier(estimator=DecisionTreeClassifier(), n_estimators=50, max_samples=1.0, bootstrap=True) و سپس fit؛ پارامتر oob_score=True ارزیابی رایگان با نمونه‌های خارج از bag را فعال می‌کند.',
            'Random Forest: حالت خاص و رایج bagging است که در هر گره فقط زیرمجموعه‌ای تصادفی از ویژگی‌ها را برای تقسیم بررسی می‌کند؛ این تنوع بیشتر معمولاً دقت بهتری می‌دهد.',
            'ویژگی‌ها: کاهش واریانس و مقاومت در برابر بیش‌برازش؛ اما تفسیرپذیری کمتر از یک درخت واحد است و هزینهٔ آموزش/حافظه با تعداد درخت‌ها بیشتر می‌شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['BaggingClassifier', 'n_estimators=50', 'تعداد مدل‌های پایه'],
                ['نمونه‌گیری', 'bootstrap=True, max_samples=1.0', 'با جایگذاری'],
                ['ارزیابی OOB', 'oob_score=True', 'نمونه‌های خارج از bag'],
                ['Random Forest', 'RandomForestClassifier', 'bagging + ویژگی تصادفی']
            ]
        },
        code: {
            caption: 'Bagging با درخت تصمیم و ارزیابی OOB',
            lang: 'python',
            source: `from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import BaggingClassifier, RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.25, random_state=42, stratify=data.target
)

single = DecisionTreeClassifier(random_state=0).fit(X_train, y_train)
bagging = BaggingClassifier(
    estimator=DecisionTreeClassifier(random_state=0),
    n_estimators=60,
    max_samples=0.8,
    oob_score=True,
    random_state=0,
).fit(X_train, y_train)
forest = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)

for name, model in [("single tree", single), ("bagging", bagging), ("forest", forest)]:
    print(name, "test:", round(model.score(X_test, y_test), 3))
print("bagging OOB:", round(bagging.oob_score_, 3))
`
        },
        extra: {
            caption: 'Bagging برای رگرسیون',
            lang: 'python',
            source: `import numpy as np
from sklearn.ensemble import BaggingRegressor
from sklearn.tree import DecisionTreeRegressor

rng = np.random.default_rng(1)
X = rng.uniform(-3, 3, (120, 1))
y = np.sin(X.ravel() * 2) + rng.normal(0, 0.4, 120)
model = BaggingRegressor(
    estimator=DecisionTreeRegressor(max_depth=5),
    n_estimators=30,
    max_samples=0.7,
    random_state=0,
).fit(X, y)
print("pred at 0.5:", round(float(model.predict([[0.5]])[0]), 3))
print("pred at 2.0:", round(float(model.predict([[2.0]])[0]), 3))
`
        },
        tip: 'Bagging بیشترین سود را برای مدل‌های پرنوسان و کم‌سوگیری مثل درخت عمیق دارد؛ برای مدل‌های ساده و پایدار مثل رگرسیون خطی یا درخت‌های خیلی کوچک بهبود چشمگیری انتظار نداشته باشید.'
    },
    {
        id: 'py-ml-cross-validation',
        num: '118',
        title: 'Cross Validation',
        group: 'Machine Learning',
        summary: 'اعتبارسنجی متقاطع (Cross Validation) دادهٔ آموزش را به چند بخش تقسیم می‌کند و مدل را k بار روی k-1 بخش آموزش می‌دهد و روی بخش باقی‌مانده می‌سنجد. این روش ارزیابی پایدارتری از یک تقسیم واحد می‌دهد و از هدررفت داده جلوگیری می‌کند.',
        points: [
            'K-Fold: cross_val_score(model, X, y, cv=5, scoring="accuracy") امتیاز هر fold را برمی‌گرداند؛ میانگین و انحراف معیار آن گزارش می‌شود.',
            'انواع تقسیم: StratifiedKFold توزیع کلاس‌ها را حفظ می‌کند (پیش‌فرض برای طبقه‌بندی)، GroupKFold برای داده‌های گروهی مثل بیمار یا کاربر و TimeSeriesSplit برای داده‌های زمانی.',
            'پیش‌پردازش: مدل و اسکیلر را در Pipeline بگذارید تا در هر fold فقط روی بخش آموزش همان fold fit شوند؛ در غیر این صورت نشت داده رخ می‌دهد.',
            'کاربرد: مقایسهٔ مدل‌ها، انتخاب ابرپارامتر و برآورد عملکرد نهایی؛ برای گزارش نهایی می‌توان از numbers.mean() و std استفاده کرد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['امتیاز cv', 'cross_val_score(model, X, y, cv=5)', 'آرایهٔ امتیاز foldها'],
                ['طبقه‌بندی', 'StratifiedKFold', 'حفظ نسبت کلاس‌ها'],
                ['زمانی', 'TimeSeriesSplit', 'تقسیم ترتیبی'],
                ['پیش‌پردازش', 'Pipeline داخل CV', 'جلوگیری از نشت داده']
            ]
        },
        code: {
            caption: 'اعتبارسنجی متقاطع ۵ تایی با Pipeline',
            lang: 'python',
            source: `from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_iris(return_X_y=True)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500))
scores = cross_val_score(model, X, y, cv=5, scoring="accuracy")
print("scores:", scores.round(3))
print("mean:", round(scores.mean(), 3), "std:", round(scores.std(), 3))
`
        },
        extra: {
            caption: 'اعتبارسنجی متقاطع داده‌های نامتعادل با StratifiedKFold',
            lang: 'python',
            source: `import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(n_samples=400, weights=[0.85, 0.15], random_state=2)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=1)
model = DecisionTreeClassifier(max_depth=3, class_weight="balanced", random_state=0)
scores = cross_val_score(model, X, y, cv=cv, scoring="f1")
print("f1 folds:", scores.round(3))
print("mean f1:", round(scores.mean(), 3))
`
        },
        tip: 'برای داده‌های زمانی تقسیم تصادفی ممنوع است چون مدل از آینده برای پیش‌بینی گذشته استفاده می‌کند؛ در آن حالت TimeSeriesSplit یا تقسیم ترتیبی بر اساس زمان را به کار ببرید.'
    },
    {
        id: 'py-ml-auc-roc',
        num: '119',
        title: 'AUC - ROC Curve',
        group: 'Machine Learning',
        summary: 'منحنی ROC عملکرد یک طبقه‌بند را در آستانه‌های مختلف نشان می‌دهد و سطح زیر آن (AUC) توانایی مدل در رتبه‌بندی نمونه‌های مثبت بالاتر از منفی‌ها را می‌سنجد. AUC برای مقایسهٔ مدل‌ها مستقل از آستانهٔ تصمیم است.',
        points: [
            'مؤلفه‌ها: نرخ مثبت واقعی (TPR = recall) روی محور y و نرخ مثبت اشتباه (FPR = FP/(FP+TN)) روی محور x؛ نقطهٔ (0, 1) ایده‌آل است.',
            'محاسبه: roc_curve(y_true, y_score) مقادیر fpr، tpr و thresholds را می‌دهد و roc_auc_score(y_true, y_score) مساحت زیر منحنی را برمی‌گرداند؛ y_score باید احتمال یا امتیاز پیوسته باشد نه برچسب سخت.',
            'تفسیر: AUC=۰.۵ مثل حدس تصادفی و AUC=۱ طبقه‌بندی کامل است؛ مقدار ۰.۷ تا ۰.۸ معمولی، ۰.۸ تا ۰.۹ خوب و بالای ۰.۹ عالی ارزیابی می‌شود.',
            'چندکلاسی: roc_auc_score با multi_class="ovr" یا "ovo" و میانگین‌گیری؛ AUC روی دادهٔ نامتعادل تصویر بهتری از accuracy می‌دهد اما جایگزین بررسی precision/recall نیست.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['منحنی', 'roc_curve(y_true, y_score)', 'fpr, tpr, thresholds'],
                ['مساحت', 'roc_auc_score(y_true, y_score)', 'مستقل از آستانه'],
                ['تصادفی', 'AUC = 0.5', 'خط مورب'],
                ['کامل', 'AUC = 1.0', 'منحنی به گوشهٔ بالا-چپ']
            ]
        },
        code: {
            caption: 'رسم منحنی ROC و محاسبهٔ AUC',
            lang: 'python',
            source: `import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score, roc_curve
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.25, random_state=0, stratify=data.target
)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000))
model.fit(X_train, y_train)
scores = model.predict_proba(X_test)[:, 1]

fpr, tpr, thresholds = roc_curve(y_test, scores)
auc = roc_auc_score(y_test, scores)
plt.figure(figsize=(5.5, 5))
plt.plot(fpr, tpr, label=f"AUC = {auc:.3f}")
plt.plot([0, 1], [0, 1], linestyle="--", color="gray", label="random")
plt.xlabel("False Positive Rate")
plt.ylabel("True Positive Rate")
plt.title("ROC Curve")
plt.legend()
plt.show()
`
        },
        extra: {
            caption: 'مقایسهٔ AUC دو مدل',
            lang: 'python',
            source: `from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(n_samples=600, n_features=10, weights=[0.7, 0.3], random_state=5)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
models = {
    "logistic": make_pipeline(StandardScaler(), LogisticRegression()),
    "forest": RandomForestClassifier(n_estimators=100, random_state=0),
}
for name, model in models.items():
    model.fit(X_train, y_train)
    prob = model.predict_proba(X_test)[:, 1]
    print(name, "AUC:", round(roc_auc_score(y_test, prob), 3))
`
        },
        tip: 'AUC بالا به‌تنهایی کافی نیست: مدلی می‌تواند AUC خوبی داشته باشد اما در آستانهٔ عملیاتی recall پایینی برای کلاس مهم بدهد؛ همیشه منحنی ROC و ماتریس درهم‌ریختگی را در آستانهٔ انتخابی بررسی کنید.'
    },
    {
        id: 'py-ml-k-nearest-neighbors',
        num: '120',
        title: 'K-nearest Neighbors',
        group: 'Machine Learning',
        summary: 'الگوریتم K نزدیک‌ترین همسایه (KNN) برای هر نمونهٔ جدید، k نمونهٔ نزدیک‌تر در دادهٔ آموزش را پیدا می‌کند و بر اساس آن‌ها تصمیم می‌گیرد: رأی اکثریت برای طبقه‌بندی و میانگین برای رگرسیون.',
        points: [
            'مدل: KNeighborsClassifier(n_neighbors=5) و KNeighborsRegressor(n_neighbors=5)؛ پارامتر metric فاصله را تعیین می‌کند (پیش‌فرض Minkowski با p=2 یعنی اقلیدسی).',
            'آموزش و پیش‌بینی: KNN آموزش پیچیده‌ای ندارد و کل داده را نگه می‌دارد؛ محاسبه در predict انجام می‌شود، پس پیش‌بینی روی داده‌های بزرگ کندتر است.',
            'مقیاس و k: چون بر فاصله تکیه دارد، StandardScaler ضروری است؛ k کوچک به نویز حساس و k بزرگ مرز را بیش‌حد ساده می‌کند، آن را با cross_val_score انتخاب کنید.',
            'وزن‌دهی: weights="distance" به همسایه‌های نزدیک‌تر وزن بیشتری می‌دهد؛ برای داده‌های نامتعادل مفید است و برای ابعاد بالا کارایی KNN کاهش می‌یابد (لعنت ابعاد).'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['طبقه‌بندی', 'KNeighborsClassifier(n_neighbors=5)', 'رأی اکثریت'],
                ['رگرسیون', 'KNeighborsRegressor(n_neighbors=5)', 'میانگین همسایه‌ها'],
                ['فاصله', 'metric / p', 'پیش‌فرض اقلیدسی'],
                ['وزن', 'weights=\'distance\'', 'وزن معکوس فاصله']
            ]
        },
        code: {
            caption: 'طبقه‌بندی KNN با Pipeline و انتخاب k',
            lang: 'python',
            source: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X_train, X_test, y_train, y_test = train_test_split(
    *load_iris(return_X_y=True), test_size=0.25, random_state=42, stratify=load_iris().target
)
for k in [1, 3, 5, 9, 15]:
    model = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=k))
    model.fit(X_train, y_train)
    print(f"k={k:2d} accuracy={model.score(X_test, y_test):.3f}")
`
        },
        extra: {
            caption: 'رگرسیون KNN و فاصلهٔ همسایه‌ها',
            lang: 'python',
            source: `import numpy as np
from sklearn.neighbors import KNeighborsRegressor
from sklearn.preprocessing import StandardScaler

X = np.array([[1.0], [1.5], [2.0], [5.0], [5.5], [6.0]])
y = np.array([2.0, 2.5, 3.0, 10.0, 11.0, 12.0])
model = KNeighborsRegressor(n_neighbors=3, weights="distance")
model.fit(X, y)
pred = model.predict([[2.2], [5.2]])
distances, indices = model.kneighbors([[2.2]])
print("predictions:", pred.round(2))
print("neighbor indices:", indices.ravel(), "distances:", distances.round(2))
`
        },
        tip: 'KNN به مقیاس ویژگی‌ها و ابعاد داده بسیار حساس است؛ ویژگی‌ها را استاندارد کنید، ویژگی‌های بی‌ربط را حذف/کاهش دهید و k را با اعتبارسنجی متقاطع انتخاب کنید نه با یک تقسیم تصادفی.'
    }
);
