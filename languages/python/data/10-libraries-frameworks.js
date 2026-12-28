COURSE_LESSONS.push(
    {
        id: 'py-numpy',
        num: '52',
        title: 'Python NumPy',
        group: 'Python Libraries and Frameworks',
        summary: 'NumPy کتابخانهٔ محاسبات عددی پایتون است که آرایهٔ چندبعدی (ndarray) و توابع برداری سریع را ارائه می‌دهد. عملیات روی آرایه‌های NumPy در سطح C اجرا می‌شود و همین موضوع آن را پایهٔ کتابخانه‌هایی مثل Pandas، SciPy و Matplotlib کرده است.',
        points: [
            'نصب و ورود: pip install numpy سپس import numpy as np. واحد اصلی آن ndarray است؛ برخلاف لیست، همهٔ اعضای آرایه هم‌نوع‌اند و برای اعداد از نوع‌های بهینهٔ حافظه استفاده می‌شود.',
            'ساخت آرایه: np.array([1, 2, 3])، np.array([[1, 2], [3, 4]]) برای دوبعدی؛ توابع ساخت np.zeros((2, 3))، np.ones(5)، np.full((2, 2), 7)، np.arange(0, 10, 2)، np.linspace(0, 1, 5) و np.eye(3).',
            'ویژگی‌های آرایه: shape ابعاد، ndim تعداد ابعاد، size تعداد کل اعضا، dtype نوع داده، T ترانویه (Transpose) و itemsize اندازهٔ هر عضو؛ می‌توان dtype را هنگام ساخت تعیین کرد: np.array([1, 2], dtype=np.float32).',
            'ایندکس و برش: arr[0]، arr[-1]، arr[1:4]، برای آرایهٔ دوبعدی arr[row, col] و برش arr[:, 0] یا arr[:2, 1:]. برش‌ها در NumPy نمای (View) هستند؛ تغییر آن‌ها روی آرایهٔ اصلی اثر می‌گذارد، مگر با .copy().',
            'ایندکس بولی و فانتزی: arr[arr > 5] اعضای بزرگ‌تر از ۵ را انتخاب می‌کند؛ arr[[0, 2, 4]] انتخاب با لیست ایندکس؛ np.where(condition, x, y) برای انتخاب شرطی برداری.',
            'عملیات برداری: جمع، تفریق، ضرب و تقسیم عنصر به عنصر بدون حلقه روی همهٔ اعضا اعمال می‌شود: arr * 2، arr1 + arr2، np.sqrt(arr)، np.exp(arr). این کار بسیار سریع‌تر از حلقهٔ پایتون است.',
            'برادکستینگ (Broadcasting): NumPy ابعاد سازگار را برای اعمال عملیات گسترش می‌دهد؛ مثلاً جمع یک آرایهٔ (3, 4) با بردار (4,) یا (3, 1) بدون ساخت حلقه ممکن است. در صورت ناسازگاری ابعاد خطای ValueError رخ می‌دهد.',
            'شکل‌دهی: reshape((2, 3)) شکل را بدون تغییر داده عوض می‌کند (در صورت امکان)، ravel()/flatten() تک‌بعدی می‌کند، np.newaxis یا None برای افزودن بعد و transpose()/T برای جابه‌جایی محورها به کار می‌رود.',
            'کاهش‌ها و محورها: arr.sum()، mean()، max()، min()، std()، prod()؛ پارامتر axis مشخص می‌کند محور کاهش کدام باشد: axis=0 روی ستون‌ها و axis=1 روی ردیف‌ها. keepdims=True ابعاد را حفظ می‌کند.',
            'ترکیب و تقسیم: np.concatenate([a, b], axis=0)، np.vstack، np.hstack، np.stack؛ np.split و np.array_split برای تقسیم. برای داده‌های عددی بزرگ از توابع برداری و dtype مناسب استفاده کنید تا حافظه و زمان بهینه بماند.'
        ],
        table: {
            headers: ['دسته', 'توابع/ویژگی‌ها', 'نمونه'],
            rows: [
                ['ساخت', 'array, zeros, ones, full, arange, linspace', 'np.zeros((2, 3))'],
                ['ویژگی', 'shape, ndim, size, dtype, T', 'arr.shape'],
                ['ایندکس', 'arr[i], arr[r, c], arr[1:4]', 'arr[:, 0]'],
                ['شرطی', 'Boolean mask, where', 'arr[arr > 5]'],
                ['تغییر شکل', 'reshape, ravel, flatten, transpose', 'arr.reshape(2, -1)'],
                ['ریاضی برداری', 'sqrt, exp, log, sin, abs', 'np.sqrt(arr)'],
                ['کاهش', 'sum, mean, min, max, std, axis', 'arr.sum(axis=1)'],
                ['ترکیب', 'concatenate, vstack, hstack, stack', 'np.concatenate([a, b])'],
                ['تصادفی', 'random.default_rng, integers, normal', 'rng.integers(0, 10, 5)'],
                ['ذخیره', 'np.save, np.load, np.savetxt', 'np.save("arr.npy", arr)']
            ]
        },
        code: {
            caption: 'ساخت آرایه، برش، عملیات برداری و کاهش‌ها',
            lang: 'python',
            source: `import numpy as np

arr = np.array([10, 20, 30, 40, 50])
print(arr, arr.shape, arr.dtype)
print(arr[0], arr[-1], arr[1:4])
print(arr + 5)
print(arr * 2)
print(np.sqrt(arr))

matrix = np.array([[1, 2, 3], [4, 5, 6]])
print("شکل:", matrix.shape, "ابعاد:", matrix.ndim)
print("سطر اول:", matrix[0])
print("ستون دوم:", matrix[:, 1])
print("مجموع ستون‌ها:", matrix.sum(axis=0))
print("مجموع سطرها:", matrix.sum(axis=1))
print("ترانویه:", matrix.T)

zeros = np.zeros((2, 3))
ones = np.ones(4, dtype=int)
ranges = np.arange(0, 10, 2)
spaced = np.linspace(0, 1, 5)
print(zeros)
print(ones)
print(ranges)
print(spaced)`
        },
        extra: {
            caption: 'ماسک بولی، reshape، برادکستینگ و ترکیب آرایه‌ها',
            lang: 'python',
            source: `import numpy as np

scores = np.array([12, 18, 7, 20, 15, 9])
print("قبول‌ها:", scores[scores >= 10])
scores[scores < 10] = 10
print("پس از اصلاح:", scores)

result = np.where(scores >= 18, "A", "B")
print(result)

grid = np.arange(1, 13).reshape(3, 4)
print(grid)
print(grid.T)
print(grid.reshape(2, 6))

data = np.array([[1, 2, 3], [4, 5, 6]])
weights = np.array([10, 20, 30])
print(data + weights)
print(data * weights)

row = np.array([[100], [200]])
print(data + row)

print(np.concatenate([np.array([1, 2]), np.array([3, 4])]))
print(np.vstack([data, np.array([[7, 8, 9]])]))
print(np.hstack([data, np.zeros((2, 1), dtype=int)]))

rng = np.random.default_rng(seed=42)
print(rng.integers(1, 7, size=5))
print(np.round(rng.normal(loc=0, scale=1, size=3), 3))

print(np.mean(data), np.max(data), np.std(data))
print(np.add.reduce([1, 2, 3, 4]))`
        },
        tip: 'به‌جای حلقه‌های پایتون روی آرایه‌ها از عملیات برداری استفاده کنید و مراقب View بودن برش‌ها باشید: اگر می‌خواهید نسخهٔ مستقل داشته باشید copy() بگیرید؛ dtype را آگاهانه انتخاب کنید تا حافظه هدر نرود.'
    },
    {
        id: 'py-pandas',
        num: '53',
        title: 'Python Pandas',
        group: 'Python Libraries and Frameworks',
        summary: 'Pandas کتابخانهٔ تحلیل و پردازش دادهٔ ساخت‌یافته با دو ساختار اصلی Series (آرایهٔ یک‌بعدی برچسب‌دار) و DataFrame (جدول دو‌بعدی با ستون‌های نام‌دار) است. خواندن فایل، فیلتر، انتخاب، تغییر ستون، گروه‌بندی و ادغام داده از کارهای روزمره با آن است.',
        points: [
            'ورود: import pandas as pd. Series آرایه‌ای یک‌بعدی با ایندکس است و DataFrame جدولی از ستون‌های هم‌طول با برچسب سطر/ستون است؛ می‌توان DataFrame را از دیکشنری، لیست دیکشنری‌ها، فایل CSV/Excel یا پایگاه‌داده ساخت.',
            'خواندن و نوشتن: pd.read_csv("file.csv")، pd.read_excel، pd.read_json، pd.read_sql؛ برای نوشتن to_csv، to_excel، to_json. پارامترهای encoding، sep، usecols، nrows و dtype در خواندن کارایی و درستی را کنترل می‌کنند.',
            'بررسی اولیه: head()/tail() چند سطر اول/آخر، shape ابعاد، columns نام ستون‌ها، dtypes نوع‌ها، info() خلاصهٔ نوع/مقادیر غیرخالی/حافظه و describe() آمار خلاصهٔ ستون‌های عددی/دسته‌ای.',
            'انتخاب داده: df["column"] یک ستون (Series) و df[["a", "b"]] چند ستون؛ iloc بر اساس موقعیت عددی (df.iloc[0:3, 1]) و loc بر اساس برچسب/شرط (df.loc[df["age"] > 18, ["name", "age"]]) استفاده می‌شود.',
            'فیلترکردن: ماسک بولی df[df["score"] >= 10]؛ ترکیب شرط‌ها با & (و)، | (یا) و ~ (نه) همراه پرانتز. متدهای isin، between، str.contains و query نیز برای فیلتر مفیدند.',
            'تغییر و افزودن: df["new"] = ... یا df.assign(new=...)؛ rename(columns={...}) برای تغییر نام؛ astype برای تغییر نوع؛ apply برای اعمال تابع؛ drop برای حذف سطر/ستون؛ برای تغییر روی نسخهٔ کپی هشدار SettingWithCopy را با copy() یا loc رعایت کنید.',
            'داده‌های گمشده: isna()/notna() برای شناسایی، fillna(value) برای جایگزینی، dropna() برای حذف و interpolate() برای درون‌یابی؛ پیش از پاک‌سازی، معنای گمشدگی را بررسی کنید.',
            'گروه‌بندی و تجمیع: df.groupby("city")["amount"].sum() یا .agg(["count", "mean"])؛ pivot_table برای جدول چرخشی، value_counts برای شمارش دسته‌های یک Series و crosstab برای جدول تقاطعی.',
            'مرتب‌سازی و ترکیب: sort_values(by="price", ascending=False)؛ merge برای اتصال بر اساس کلید (شبیه JOIN در SQL با how="inner/left/right/outer")، concat برای چسباندن محورها و join برای اتصال بر اساس ایندکس.',
            'کارایی و دقت: عملیات برداری و متدهای زنجیره‌ای سریع‌تر از حلقه روی سطرهاست؛ iterrows را کم به کار ببرید. نوع ستون‌ها را بعد از خواندن بررسی کنید و برای داده‌های بزرگ فقط ستون‌های لازم را بخوانید. ساخت ستون با `df["x"]` روی کپی از دیدگاه SettingWithCopy ایمن‌تر با copy() انجام دهید.'
        ],
        table: {
            headers: ['کار', 'متد/عبارت', 'نمونه'],
            rows: [
                ['خواندن CSV', 'pd.read_csv()', 'pd.read_csv("sales.csv")'],
                ['ساخت DataFrame', 'pd.DataFrame()', 'pd.DataFrame({"a": [1, 2]})'],
                ['نمایش اولیه', 'head, tail, info, describe', 'df.info()'],
                ['انتخاب ستون', 'df["col"] / df[["a", "b"]]', 'df[["name", "city"]]'],
                ['انتخاب موقعیتی', 'iloc', 'df.iloc[0:3]'],
                ['انتخاب برچسبی', 'loc', 'df.loc[df["age"] > 18]'],
                ['فیلتر', 'ماسک بولی', 'df[df["score"] >= 10]'],
                ['افزودن ستون', 'assign / df["new"]', 'df.assign(total=df["price"] * df["qty"])'],
                ['مرتب‌سازی', 'sort_values', 'df.sort_values("price", ascending=False)'],
                ['گروه‌بندی', 'groupby + agg', 'df.groupby("city")["amount"].sum()'],
                ['گمشده‌ها', 'isna, fillna, dropna', 'df["age"].fillna(df["age"].median())'],
                ['ادغام', 'merge / concat', 'df.merge(users, on="user_id", how="left")'],
                ['نوشتن فایل', 'to_csv', 'df.to_csv("out.csv", index=False)']
            ]
        },
        code: {
            caption: 'ساخت DataFrame، انتخاب، فیلتر، افزودن ستون و گروه‌بندی',
            lang: 'python',
            source: `import pandas as pd

data = {
    "name": ["Ali", "Sara", "Reza", "Mina", "Nima"],
    "city": ["Tehran", "Shiraz", "Tehran", "Isfahan", "Shiraz"],
    "age": [25, 30, 17, 28, 35],
    "amount": [1200, 2500, 800, 1800, 3200]
}

df = pd.DataFrame(data)
print(df)
print(df.shape)
print(df.dtypes)
print(df.describe())
print(df.head(3))

print(df["name"])
print(df[["name", "amount"]])

adults = df[df["age"] >= 18]
print(adults)

big_orders = df[(df["amount"] > 1000) & (df["city"] == "Shiraz")]
print(big_orders)

df["amount_with_tax"] = (df["amount"] * 1.09).round(2)
df = df.assign(level=df["amount"].apply(lambda x: "high" if x >= 2000 else "normal"))
print(df)

print(df.sort_values("amount", ascending=False).head(2))

summary = df.groupby("city")["amount"].agg(["count", "sum", "mean"]).reset_index()
print(summary)

print(df["city"].value_counts())
print(df[df["city"].isin(["Tehran", "Shiraz"])][["name", "city"]])`
        },
        extra: {
            caption: 'خواندن CSV، داده‌های گمشده، loc/iloc و ادغام داده‌ها',
            lang: 'python',
            source: `import io
import pandas as pd

csv_text = """id,name,city,amount
1,Ali,Tehran,1200
2,Sara,Shiraz,2500
3,Reza,Tehran,
4,Mina,Isfahan,1800
"""
orders = pd.read_csv(io.StringIO(csv_text))
print(orders)
print(orders.info())

print("مقادیر گمشده:")
print(orders.isna().sum())

orders["amount"] = orders["amount"].fillna(orders["amount"].median())
print(orders)

print("iloc:", orders.iloc[0:2, 1:3])
print("loc:", orders.loc[orders["city"] == "Tehran", ["name", "amount"]])

users = pd.DataFrame({
    "id": [1, 2, 3],
    "level": ["gold", "silver", "gold"]
})
merged = orders.merge(users, on="id", how="left")
print(merged)

print(merged.groupby(["city", "level"])["amount"].sum().reset_index())

# محاسبهٔ سهم هر شهر
city_totals = orders.groupby("city")["amount"].sum().reset_index(name="city_total")
print(city_totals)

# pivot ساده
print(orders.pivot_table(index="city", values="amount", aggfunc="sum"))

# خروجی CSV (فایل در مسیر فعلی ساخته می‌شود)
orders.to_csv("orders_clean.csv", index=False, encoding="utf-8")
orders.dropna(inplace=True)
print(orders.notna().all())`
        },
        tip: 'نوع ستون‌ها را بلافاصله پس از خواندن داده بررسی کنید، برای مبالغ و محاسبات مالی دقت Decimal/float مناسب انتخاب کنید و برای فیلترهای پیچیده پرانتز بگذارید؛ عملیات برداری و groupby را جایگزین حلقه‌های کند کنید.'
    },
    {
        id: 'py-scipy',
        num: '54',
        title: 'Python SciPy',
        group: 'Python Libraries and Frameworks',
        summary: 'SciPy مجموعه‌ای از الگوریتم‌های علمی و مهندسی بنا‌شده روی NumPy است و زیرماژول‌هایی برای انتگرال، بهینه‌سازی، جبر خطی، آمار، پردازش سیگنال، درون‌یابی و ماتریس‌های پراکنده دارد. برای حل مسائل واقعی علمی و مهندسی کاربرد دارد.',
        points: [
            'نصب: pip install scipy. معمولاً کنار NumPy نصب می‌شود و ورود زیرماژول‌ها با از import مثل from scipy import integrate, optimize, stats انجام می‌شود.',
            'integrate: انتگرال‌گیری عددی و حل معادلات دیفرانسیل؛ quad(f, a, b) انتگرال تک‌بعدی و دقت/خطا را برمی‌گرداند، dblquad برای دو‌بعدی، odeint/solve_ivp برای معادلات دیفرانسیل معمولی و trapz برای انتگرال با داده‌های نمونه.',
            'optimize: minimize(f, x0) کمینه‌سازی چندمتغیره، minimize_scalar برای یک‌متغیره، root برای ریشه‌یابی، curve_fit برای برازش منحنی، linprog برای برنامه‌ریزی خطی، least_squares و differential_evolution.',
            'linalg: حل دستگاه معادلات خطی با solve(A, b)، دترمینان با det، وارون با inv، مقادیر و بردارهای ویژه با eig/eigvals، تجزیه با svd/qr/cholesky و نُرم با norm؛ برای پایداری عددی از solve به‌جای inv(A) @ b استفاده کنید.',
            'stats: توزیع‌های احتمالی مثل norm، t، chi2، binom، poisson با متدهای pdf/cdf/ppf/rvs؛ آزمون‌های آماری ttest_ind، ttest_rel، chi2_contingency، mannwhitneyu و ANOVA؛ آمار توصیفی و همبستگی.',
            'signal: پردازش سیگنال شامل فیلترها (butter، filtfilt)، تبدیل فوریه (fft، spectrogram)، پنجره‌ها (hann)، همبستگی (correlate) و تشخیص قله (find_peaks).',
            'interpolate: درون‌یابی یک‌بعدی و چندبعدی با interp1d (قدیمی/جایگزین‌شده با make_interp_spline/CubicSpline/RegularGridInterpolator)، اسپلاین‌ها و RBF؛ در نسخه‌های جدید از کلاس‌های جدیدتر ترجیح داده می‌شود.',
            'sparse: ماتریس‌های پراکنده برای مسائل بزرگ مثل csr_matrix، csc_matrix، lil_matrix؛ ذخیره‌سازی فقط مقادیر غیرصفر و مجتمع با linalg.sparse برای حل دستگاه‌های بزرگ.',
            'constants: ثابت‌های فیزیکی؛ مثلاً scipy.constants.pi، c (سرعت نور)، g (شتاب گرانش) و واحدهای SI؛ برای دسترسی به‌صورت دقیق‌تر از ثابت‌های دستی استفاده کنید.',
            'انتخاب ابزار: NumPy برای آرایه و عملیات پایه، SciPy برای الگوریتم‌های علمی آماده و در صورت نیاز به محاسبات نمادین از SymPy استفاده کنید؛ پیش از به‌کارگیری الگوریتم، مفروضات و واحدهای ورودی را بررسی کنید.'
        ],
        table: {
            headers: ['زیرماژول', 'کاربرد', 'توابع نمونه'],
            rows: [
                ['scipy.integrate', 'انتگرال و معادلات دیفرانسیل', 'quad, dblquad, solve_ivp'],
                ['scipy.optimize', 'بهینه‌سازی و ریشه‌یابی', 'minimize, root, curve_fit'],
                ['scipy.linalg', 'جبر خطی', 'solve, eig, svd, qr'],
                ['scipy.stats', 'توزیع‌ها و آزمون‌ها', 'norm, ttest_ind, chi2_contingency'],
                ['scipy.signal', 'پردازش سیگنال', 'butter, filtfilt, find_peaks'],
                ['scipy.interpolate', 'درون‌یابی', 'CubicSpline, RegularGridInterpolator'],
                ['scipy.sparse', 'ماتریس پراکنده', 'csr_matrix, csc_matrix'],
                ['scipy.constants', 'ثابت‌های فیزیکی', 'pi, c, g'],
                ['scipy.spatial', 'فاصله و هندسه', 'distance, KDTree, ConvexHull']
            ]
        },
        code: {
            caption: 'انتگرال، بهینه‌سازی، آمار و جبر خطی با SciPy',
            lang: 'python',
            source: `import numpy as np
from scipy import integrate, optimize, stats, linalg

# انتگرال x^2 از 0 تا 1
area, error = integrate.quad(lambda x: x ** 2, 0, 1)
print("انتگرال:", round(area, 4), "خطا:", error)
print("مقدار دقیق:", 1 / 3)

# کمینه‌سازی (x - 3)^2
result = optimize.minimize_scalar(lambda x: (x - 3) ** 2)
print("x کمینه:", result.x, "مقدار:", result.fun)

# ریشه‌یابی f(x) = x^2 - 4
root = optimize.root(lambda x: x ** 2 - 4, x0=3)
print("ریشه:", root.x)

# توزیع نرمال استاندارد
print("CDF(0):", stats.norm.cdf(0))
print("میانگین نمونه:", np.round(stats.norm.rvs(size=5, random_state=42), 3))

# حل دستگاه معادلات
A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([1.0, 2.0])
x = linalg.solve(A, b)
print("جواب:", x)
print("بررسی:", np.allclose(A @ x, b))
print("دترمینان:", linalg.det(A))`
        },
        extra: {
            caption: 'برازش منحنی، آزمون آماری و ثابت‌های فیزیکی',
            lang: 'python',
            source: `import numpy as np
from scipy import optimize, stats, constants
from scipy.interpolate import CubicSpline

# برازش خط y = m*x + b
x = np.array([1, 2, 3, 4, 5])
y = np.array([2.1, 3.9, 6.2, 8.1, 9.9])

def line(x, m, b):
    return m * x + b

params, covariance = optimize.curve_fit(line, x, y)
print("شیب و عرض:", np.round(params, 3))

# آزمون t دو نمونهٔ مستقل
group_a = [18, 20, 17, 19, 16]
group_b = [14, 15, 13, 16, 12]
t_stat, p_value = stats.ttest_ind(group_a, group_b)
print("t:", round(t_stat, 3), "p:", round(p_value, 5))

# همبستگی
print("همبستگی:", round(stats.pearsonr(x, y).statistic, 4))

# درون‌یابی اسپلاین
spline = CubicSpline(x, y)
print("مقدار در x=2.5:", round(float(spline(2.5)), 3))

# ثابت‌های فیزیکی
print("سرعت نور:", constants.c)
print("شتاب گرانش:", constants.g)
print("عدد پی:", constants.pi)

# توزیع دو جمله‌ای
n, p = 10, 0.5
print("احتمال 5 موفقیت:", stats.binom.pmf(5, n, p))
print("میانگین توزیع:", stats.binom.mean(n, p))`
        },
        tip: 'برای هر مسألهٔ علمی ابتدا زیرماژول مرتبط SciPy را بررسی کنید و به واحدها و دامنهٔ معتبر ورودی‌ها دقت کنید؛ برای حل دستگاه‌های خطی از solve به‌جای معکوس‌گیری مستقیم و برای ماتریس‌های بزرگ از ساختار پراکنده استفاده کنید.'
    },
    {
        id: 'py-django',
        num: '55',
        title: 'Python Django',
        group: 'Python Libraries and Frameworks',
        summary: 'Django یک فریم‌ورک وب سطح‌بالا و مبتنی بر مدل-قالب-نما (MVT) است که ساخت وب‌سایت و API را با ORM، سیستم مدیریت، فرم‌ها، احراز هویت و امنیت داخلی ساده می‌کند. با شروع یک پروژه، ساخت اپ و تعریف مدل/نما/مسیر می‌توان اپلیکیشن کامل ساخت.',
        points: [
            'نصب و شروع: pip install django سپس django-admin startproject mysite. ساخت اپ با python manage.py startapp products. ساختار پروژه شامل settings.py، urls.py، wsgi.py/asgi.py و پوشهٔ اپ‌ها با models.py، views.py، admin.py و tests.py است.',
            'MVT: مدل (Model) ساختار داده و دسترسی به پایگاه‌داده، نما (View) منطق دریافت درخواست و ساخت پاسخ، قالب (Template) نمایش HTML؛ این جداسازی نگهداری و تست را ساده می‌کند.',
            'ORM و مدل‌ها: هر کلاس در models.py زیرکلاس models.Model است؛ فیلدها مثل CharField، TextField، IntegerField، DecimalField، BooleanField، DateField، ForeignKey و ManyToManyField. با makemigrations/migrate جدول‌ها ساخته می‌شوند.',
            'نماها و مسیرها: view یک تابع یا کلاس است که request می‌گیرد و HttpResponse/JsonResponse/render برمی‌گرداند؛ urls.py با path("products/", views.product_list, name="product-list") مسیر را به نما وصل می‌کند و در urls.py اصلی include می‌شود.',
            'قالب‌ها: فایل‌های HTML در templates با زبان قالب Django ({‌{ variable }‌} و {‌% tag %‌})؛ render(request, "products/list.html", context) داده را به قالب می‌فرستد و ارث‌بری قالب با extends و block انجام می‌شود.',
            'پنل مدیریت: با ثبت مدل در admin.py (admin.site.register(Product) یا @admin.register) می‌توان بدون کدنویسی رابط مدیریت ساخت؛ python manage.py createsuperuser کاربر مدیر می‌سازد.',
            'فرم‌ها و اعتبارسنجی: استفاده از forms.Form یا forms.ModelForm برای اعتبارسنجی ورودی و CSRF؛ در نماهای API می‌توان از Django REST Framework استفاده کرد (نصب جداگانه) اما Django پایه نیز JsonResponse و فرم‌های امن دارد.',
            'مدیریت پروژه: python manage.py runserver برای اجرای توسعه، migrate برای پایگاه‌داده، collectstatic برای فایل‌های استاتیک، shell برای آزمایش ORM و test برای اجرای تست‌ها؛ در تولید از WSGI/ASGI مثل Gunicorn/uWSGI و Nginx استفاده می‌شود.',
            'امنیت: Django به‌طور پیش‌فرض محافظت‌هایی مثل CSRF، محافظت از SQL Injection با ORM و escape قالب‌ها دارد؛ اما باید DEBUG=False در تولید، ALLOWED_HOSTS محدود، SECRET_KEY از متغیر محیطی، HTTPS و کوکی‌های امن و به‌روزرسانی وابستگی‌ها را رعایت کنید.',
            'پروژهٔ نمونه: اپ محصولات با مدل Product، نمای فهرست و جزئیات، قالب پایه، مسیرها و ثبت در admin؛ برای پروژه‌های واقعی ساختار اپ‌ها را بر اساس دامنه جدا کنید و از settings متفاوت برای توسعه/تولید استفاده کنید.'
        ],
        table: {
            headers: ['جزء', 'فایل/ابزار', 'نقش'],
            rows: [
                ['پروژه', 'django-admin startproject', 'ساخت اسکلت پروژه'],
                ['اپ', 'python manage.py startapp', 'ساخت بخش کاربردی'],
                ['تنظیمات', 'settings.py', 'پایگاه‌داده، اپ‌ها، امنیت'],
                ['مدل', 'models.py', 'تعریف جدول و روابط'],
                ['مهاجرت', 'makemigrations / migrate', 'ساخت/تغییر جدول‌ها'],
                ['نما', 'views.py', 'منطق درخواست و پاسخ'],
                ['مسیر', 'urls.py', 'نقشهٔ URL به نما'],
                ['قالب', 'templates/*.html', 'نمایش HTML'],
                ['مدیریت', 'admin.py + createsuperuser', 'پنل ادمین'],
                ['اجرا', 'manage.py runserver', 'سرور توسعه'],
                ['تست', 'tests.py / manage.py test', 'آزمون خودکار'],
                ['تولید', 'WSGI/ASGI + Nginx', 'استقرار']
            ]
        },
        code: {
            caption: 'نمونهٔ مدل، نما، مسیر و تنظیم اپ محصولات',
            lang: 'python',
            source: `# products/models.py
from django.db import models


class Product(models.Model):
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=12, decimal_places=2)
    stock = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.name


# products/views.py
from django.http import JsonResponse
from django.shortcuts import render
from .models import Product


def product_list(request):
    products = Product.objects.filter(is_active=True)
    if request.headers.get("Accept") == "application/json":
        return JsonResponse({
            "items": [
                {"id": p.id, "name": p.name, "price": str(p.price)}
                for p in products
            ]
        })
    return render(request, "products/list.html", {"products": products})


# products/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path("", views.product_list, name="product-list"),
]`
        },
        extra: {
            caption: 'دستورهای شروع پروژه، مهاجرت و اجرا',
            lang: 'bash',
            source: `# نصب و ساخت پروژه و اپ
python -m pip install django
django-admin startproject mysite
cd mysite
python manage.py startapp products

# افزودن اپ به INSTALLED_APPS در mysite/settings.py
# then connect products.urls in mysite/urls.py:
# from django.urls import include, path
# urlpatterns = [path("products/", include("products.urls"))]

# ساخت جدول‌ها و کاربر مدیر
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser

# اجرای سرور توسعه
python manage.py runserver

# اجرای تست‌ها
python manage.py test

# بررسی خطاهای احتمالی قبل از استقرار
python manage.py check --deploy`
        },
        tip: 'برای شروع از ساختار اپ‌های کوچک و focused استفاده کنید، SECRET_KEY و اطلاعات پایگاه‌داده را در متغیرهای محیطی نگه دارید و در تولید هرگز DEBUG=True را فراموش نکنید؛ منطق سنگین را در سرویس‌ها یا متدهای مدل جدا نگه دارید.'
    },
    {
        id: 'py-playwright',
        num: '56',
        title: 'Python Playwright',
        group: 'Python Libraries and Frameworks',
        summary: 'Playwright کتابخانهٔ خودکارسازی مرورگر است که با یک API یکسان از Chromium، Firefox و WebKit پشتیبانی می‌کند. با آن می‌توان تست‌های End-to-End، اسکرپینگ صفحات تعاملی، گرفتن اسکرین‌شات و شبیه‌سازی رفتار کاربر را انجام داد.',
        points: [
            'نصب: pip install playwright سپس python -m playwright install برای دانلود مرورگرها (یا playwright install chromium برای فقط کروم). Playwright دو API همگام (sync_playwright) و ناهمگام (async_playwright) دارد که کد همگام برای اسکریپت‌های ساده خواناتر است.',
            'شروع کار: با sync_playwright() as p می‌توان p.chromium.launch(headless=True) را اجرا کرد، با browser.new_page() صفحه ساخت و page.goto(url) به آدرس رفت؛ در پایان browser.close() منابع را آزاد می‌کند. مقدار headless=False مرورگر را به‌صورت قابل‌مشاهده باز می‌کند.',
            'Locatorها روش مدرن یافتن عناصر هستند: page.get_by_role("button", name="ورود")، get_by_label، get_by_placeholder، get_by_text، get_by_test_id و page.locator("css=..."). locatorها تا آماده‌شدن عنصر به‌طور خودکار منتظر می‌مانند.',
            'تعامل با عناصر: locator.click()، fill(text) برای ورودی، press("Enter")، check()/uncheck()، select_option() برای select، hover() و type()؛ خواندن مقدار با inner_text()، text_content()، input_value() و get_attribute().',
            'انتظارها: Playwright پیش از هر عمل خودکار صبر می‌کند، اما برای شرایط خاص از expect(locator).to_be_visible()، to_have_text()، page.wait_for_url() و page.wait_for_load_state() استفاده کنید و از wait_for_timeout تا حد امکان پرهیز کنید.',
            'Context و مرورگر: browser.new_context() محیط جداگانه‌ای مثل پنجرهٔ ناشناس با کوکی‌ها و حافظهٔ مستقل می‌سازد؛ می‌توان viewport، user_agent، locale، timezone و storage_state را تنظیم کرد. new_page() داخل context صفحهٔ جدید می‌سازد.',
            'چند صفحه و دیالوگ: context.expect_page() یا page.expect_popup() برای پنجرهٔ جدید و page.on("dialog", handler) برای alert/confirm/prompt؛ در هندلر می‌توان dialog.accept("متن") یا dialog.dismiss() را صدا زد.',
            'اسکرین‌شات و PDF: page.screenshot(path="page.png", full_page=True) و page.pdf(path="page.pdf") (PDF فقط در Chromium)؛ برای اشکال‌زدایی می‌توان trace را با context.tracing.start/stop ضبط و با Trace Viewer بررسی کرد.',
            'تست و Codegen: playwright codegen https://example.com کد تعامل را تولید می‌کند؛ pytest-playwright با fixture آمادهٔ page تست‌ها را ساده می‌کند: def test_title(page): page.goto(...); expect(page).to_have_title(...). انتخابگرهای پایدار مثل get_by_role یا data-testid بهتر از کلاس‌های CSS شکننده‌اند.',
            'نکات کاربردی: اگر صفحه به‌صورت پویا تغییر می‌کند از expect(locator) استفاده کنید، در اسکریپت‌های واقعی خطاها را با try/except مدیریت کنید و در محیط‌های بدون نمایشگر headless=True یا xvfb به کار ببرید. Playwright برای تعامل با سرویس‌های شخص ثالث باید قوانین آن سرویس را رعایت کند.'
        ],
        table: {
            headers: ['دسته', 'متد/الگو', 'کاربرد'],
            rows: [
                ['راه‌اندازی', 'sync_playwright()', 'مدیریت چرخهٔ Playwright'],
                ['اجرای مرورگر', 'p.chromium.launch(headless=True)', 'باز کردن مرورگر'],
                ['صفحه', 'browser.new_page() / context.new_page()', 'ساخت تب جدید'],
                ['ناوبری', 'page.goto(url)', 'رفتن به آدرس'],
                ['یافتن عنصر', 'page.get_by_role(...)', 'انتخابگر مقاوم'],
                ['یافتن با CSS', 'page.locator("#login")', 'انتخابگر CSS/XPath'],
                ['کلیک', 'locator.click()', 'کلیک با انتظار خودکار'],
                ['تایپ', 'locator.fill("Ali")', 'پر کردن ورودی'],
                ['خواندن متن', 'locator.inner_text()', 'متن قابل‌مشاهده'],
                ['کنترل صبر', 'expect(locator).to_be_visible()', 'انتظار شرطی'],
                ['اسکرین‌شات', 'page.screenshot(path=..., full_page=True)', 'تصویر کامل صفحه'],
                ['ذخیرهٔ نشست', 'context.storage_state(path=...)', 'کوکی و localStorage']
            ]
        },
        code: {
            caption: 'باز کردن صفحه، جستجو و گرفتن اسکرین‌شات با API همگام',
            lang: 'python',
            source: `from playwright.sync_api import sync_playwright, expect

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 800})

    page.goto("https://example.com")
    expect(page).to_have_title("Example Domain")
    print("عنوان:", page.title())
    print("متن:", page.locator("h1").inner_text())

    page.screenshot(path="example.png", full_page=True)
    browser.close()

print("اسکرین‌شات ذخیره شد.")`
        },
        extra: {
            caption: 'فرم، دیالوگ، پنجرهٔ جدید و مدیریت خطا',
            lang: 'python',
            source: `from playwright.sync_api import sync_playwright, expect, TimeoutError as PlaywrightTimeout

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(locale="fa-IR")
    page = context.new_page()

    page.on("dialog", lambda dialog: dialog.accept())

    try:
        page.goto("https://example.com", wait_until="domcontentloaded")
        link = page.get_by_role("link", name="More information...")
        expect(link).to_be_visible()
        print("مقصد لینک:", link.get_attribute("href"))

        with context.expect_page() as new_page_info:
            link.click()
        new_page = new_page_info.value
        new_page.wait_for_load_state()
        print("صفحهٔ جدید:", new_page.url)
        new_page.close()
    except PlaywrightTimeout as error:
        print("مهلت تمام شد:", error)
    finally:
        context.close()
        browser.close()

# نمونهٔ تست با pytest-playwright:
# def test_home(page):
#     page.goto("https://example.com")
#     expect(page).to_have_title("Example Domain")`
        },
        tip: 'در تست‌ها به‌جای خواب‌های ثابت از expect و locatorهای معنایی (نقش، برچسب، data-testid) استفاده کنید و برای هر تست context جدا بسازید تا وضعیت تست‌ها با هم تداخل نکند.'
    },
    {
        id: 'py-sqlite',
        num: '57',
        title: 'Python SQLite',
        group: 'Python Libraries and Frameworks',
        summary: 'SQLite یک پایگاه‌دادهٔ سبک و بدون سرور است و ماژول sqlite3 به‌صورت داخلی در پایتون قرار دارد. برای برنامه‌های دسکتاپ، موبایل، تست و پروژه‌های کوچک، ذخیره‌سازی محلی در یک فایل با SQL استاندارد و بدون نصب سرویس مناسب است.',
        points: [
            'اتصال: import sqlite3 و sqlite3.connect("school.db") فایل پایگاه‌داده را باز یا می‌سازد؛ برای پایگاه‌دادهٔ موقت در حافظه از ":memory:" استفاده کنید. اتصال را در پایان close() کنید.',
            'اجرای SQL: conn.cursor() یا مستقیم conn.execute(query, params). دستورهای CREATE/INSERT/UPDATE/DELETE و SELECT با SQL استاندارد اجرا می‌شوند؛ SQLite نوع‌ها را پویا و انعطاف‌پذیر (Type Affinity) مدیریت می‌کند.',
            'پارامترگذاری امن: همیشه از ? استفاده کنید: cursor.execute("SELECT * FROM students WHERE age > ?", (18,))؛ هرگز کوئری را با f-string یا الحاق رشته از ورودی کاربر نسازید. برای مقادیر نام‌دار می‌توان :name به کار برد.',
            'تراکنش و commit: sqlite3 به‌طور پیش‌فرض تراکنش را برای DML باز می‌کند؛ برای ذخیرهٔ تغییرات conn.commit() یا استفاده از with conn: لازم است. با with conn: در صورت خطا rollback خودکار می‌شود، اما اتصال بسته نمی‌شود.',
            'ساخت جدول و کلیدها: CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT UNIQUE, age INTEGER); برای روابط از FOREIGN KEY استفاده کنید و برای فعال‌شدن بررسی کلید خارجی در هر اتصال PRAGMA foreign_keys = ON را اجرا کنید.',
            'درج و خواندن: cursor.execute("INSERT ... VALUES (?, ?)", (name, age)) و cursor.lastrowid؛ executemany برای چند رکورد؛ cursor.fetchone()، fetchall() یا پیمایش مستقیم cursor. cursor.rowcount تعداد سطرهای تأثیرگرفته را می‌دهد.',
            'قالب سطرها: با conn.row_factory = sqlite3.Row هر سطر شبیه دیکشنری با دسترسی row["name"] و کلیدها است و برای API و خوانایی بهتر است؛ در غیر این صورت تاپل برمی‌گردد.',
            'مدیریت خطا: خطاهای sqlite3.Error و زیرکلاس‌های آن مثل IntegrityError (نقض UNIQUE/NOT NULL/FOREIGN KEY)، OperationalError (جدول/سینتکس/قفل) و DatabaseError. آن‌ها را در try/except مدیریت و در finally اتصال را ببندید.',
            'کارایی و ساختار: برای جستجوهای پرتکرار INDEX بسازید، چند درج را در یک تراکنش انجام دهید (بسیار سریع‌تر از commit هر رکورد) و از SELECT * در جدول‌های بزرگ پرهیز کنید. WAL mode برای هم‌زمانی خواندن/نوشتن بهتر با PRAGMA journal_mode=WAL مفید است.',
            'کاربرد و محدودیت: SQLite برای یک برنامهٔ محلی و بار متوسط عالی است، اما برای دسترسی هم‌زمان نوشتن سنگین چند سرور یا کاربران زیاد، MySQL/PostgreSQL مناسب‌ترند. فایل .db را مانند دادهٔ حساس محافظت و پشتیبان‌گیری کنید و همیشه پارامترگذاری امن را رعایت کنید.'
        ],
        table: {
            headers: ['عملیات', 'کد sqlite3', 'توضیح'],
            rows: [
                ['اتصال فایل', 'sqlite3.connect("app.db")', 'ساخت یا باز کردن فایل'],
                ['اتصال موقت', 'sqlite3.connect(":memory:")', 'پایگاه‌داده در RAM'],
                ['اجرای SQL', 'conn.execute(sql, params)', 'با placeholder ?'],
                ['ساخت جدول', 'CREATE TABLE IF NOT EXISTS ...', 'نوع‌های INTEGER/TEXT/REAL'],
                ['درج', 'cursor.execute("INSERT ...")', 'lastrowid'],
                ['درج چندتایی', 'cursor.executemany(sql, rows)', 'سریع‌تر در تراکنش'],
                ['خواندن یکی', 'cursor.fetchone()', 'یک سطر یا None'],
                ['خواندن همه', 'cursor.fetchall()', 'لیست سطرها'],
                ['سطر دیکشنری', 'conn.row_factory = sqlite3.Row', 'row["name"]'],
                ['ذخیره', 'conn.commit() / with conn:', 'پایدارسازی'],
                ['بازگردانی', 'conn.rollback()', 'لغو تغییرات'],
                ['بستن', 'conn.close()', 'آزادسازی فایل'],
                ['خطا', 'sqlite3.IntegrityError', 'نقض قید'],
                ['کلید خارجی', 'PRAGMA foreign_keys = ON', 'در هر اتصال'],
                ['ایندکس', 'CREATE INDEX idx_name ...', 'تسریع جستجو']
            ]
        },
        code: {
            caption: 'ساخت جدول، درج، جستجو و به‌روزرسانی با sqlite3',
            lang: 'python',
            source: `import sqlite3

# برای ذخیره در فایل: sqlite3.connect("school.db")
conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.execute("PRAGMA foreign_keys = ON")

cursor = conn.cursor()
cursor.execute("""
    CREATE TABLE students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE,
        age INTEGER CHECK (age >= 0),
        city TEXT
    )
""")

students = [
    ("Ali", "ali@example.com", 25, "Tehran"),
    ("Sara", "sara@example.com", 30, "Shiraz"),
    ("Reza", "reza@example.com", 17, "Tehran"),
]
cursor.executemany(
    "INSERT INTO students (name, email, age, city) VALUES (?, ?, ?, ?)",
    students,
)
conn.commit()
print("شناسهٔ آخرین درج:", cursor.lastrowid)

cursor.execute("SELECT id, name, age, city FROM students WHERE age >= ? ORDER BY age", (18,))
for row in cursor.fetchall():
    print(row["id"], row["name"], row["age"], row["city"])

cursor.execute("UPDATE students SET city = ? WHERE name = ?", ("Isfahan", "Ali"))
print("سطرهای به‌روزرسانی‌شده:", cursor.rowcount)
conn.commit()

cursor.execute("SELECT COUNT(*) AS total FROM students")
print("تعداد دانشجویان:", cursor.fetchone()["total"])

conn.close()`
        },
        extra: {
            caption: 'تراکنش با rollback، خطای یکتایی و ذخیره‌سازی امن',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")
conn.execute("""
    CREATE TABLE orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT UNIQUE NOT NULL,
        customer TEXT NOT NULL,
        amount REAL NOT NULL CHECK (amount > 0)
    )
""")

# تراکنش موفق
with conn:
    conn.execute("INSERT INTO orders (code, customer, amount) VALUES (?, ?, ?)", ("A-100", "Ali", 1200))
    conn.execute("INSERT INTO orders (code, customer, amount) VALUES (?, ?, ?)", ("A-101", "Sara", 2500))

print("تعداد سفارش‌ها:", conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0])

# تراکنش ناموفق: سند دوم کد تکراری دارد و باید کل تراکنش برگردد
try:
    with conn:
        conn.execute("INSERT INTO orders (code, customer, amount) VALUES (?, ?, ?)", ("A-102", "Reza", 800))
        conn.execute("INSERT INTO orders (code, customer, amount) VALUES (?, ?, ?)", ("A-100", "Mina", 900))
except sqlite3.IntegrityError as error:
    print("خطای یکتایی:", error)

print("تعداد نهایی:", conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0])
for row in conn.execute("SELECT code, customer, amount FROM orders ORDER BY amount DESC"):
    print(row)

# استفاده از نام‌دار در پارامترها
conn.execute(
    "INSERT INTO orders (code, customer, amount) VALUES (:code, :customer, :amount)",
    {"code": "A-103", "customer": "Nima", "amount": 1500},
)
conn.commit()

print("جمع کل:", conn.execute("SELECT SUM(amount) FROM orders").fetchone()[0])
conn.close()

# نسخه‌بندی و پشتیبان‌گیری: فایل .db را کپی کنید یا از sqlite3.Connection.backup استفاده کنید.
# with sqlite3.connect("backup.db") as backup:
#     conn.backup(backup)`
        },
        tip: 'در SQLite همیشه پارامتر ? را به کار ببرید و تغییرات را در تراکنش با with conn مدیریت کنید؛ با with conn اتصال بسته نمی‌شود، پس close را جداگانه انجام دهید و برای روابط، PRAGMA foreign_keys = ON را در هر اتصال اجرا کنید.'
    }
);
