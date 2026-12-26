COURSE_LESSONS.push(
    {
        id: 'js-l268',
        num: '268',
        title: 'JavaScript Graphics',
        group: 'JavaScript Graphics',
        summary: 'گرافیک در وب دو راه بومی دارد: SVG (برداری مبتنی بر XML) و Canvas (نقشهٔ بیتی که با JavaScript رسم می‌شود). برای نمودارها کتابخانه‌هایی مثل Chart.js، Plotly، Google Charts و D3.js ساخته شده‌اند که همه روی این دو بنا می‌شوند.',
        points: [
            'SVG برای هر شکل یک عنصر DOM دارد و برای تصاویر مقیاس‌پذیر و تعاملی مناسب است.',
            'Canvas یک ناحیهٔ نقشه‌بیتی است که با API رسم جاوااسکریپت پر می‌شود.',
            'SVG با تعداد زیاد شکل کند و Canvas با تعداد زیاد شکل سریع است.',
            'کتابخانه‌های نمودار: Chart.js (ساده)، Plotly (علمی)، Google Charts (رایگان گوگل) و D3.js (قدرتمند و سطح پایین).',
            'برای بازی و انیمیشن فریم‌محور Canvas؛ برای آیکون و نمودار ساده SVG.'
        ],
        table: {
            headers: ['ویژگی', 'SVG', 'Canvas'],
            rows: [
                ['نوع', 'برداری', 'نقشه بیتی'],
                ['مدل', 'عناصر DOM', 'پیکسل'],
                ['رویدادها', 'روی هر شکل', 'با محاسبهٔ مختصات'],
                ['مقیاس‌پذیری', 'بدون افت کیفیت', 'با افت کیفیت'],
                ['مناسب برای', 'نمودار، آیکون', 'بازی، ویدئو، رسم سنگین']
            ]
        },
        code: {
            caption: 'یک دایره با SVG و Canvas',
            lang: 'html',
            source: `<!-- SVG: عنصر در DOM -->
<svg width="100" height="100">
    <circle cx="50" cy="50" r="40" fill="#4a6bf0"></circle>
</svg>

<!-- Canvas: رسم با جاوااسکریپت -->
<canvas id="c" width="100" height="100"></canvas>

<script>
    const ctx = document.getElementById('c').getContext('2d');
    ctx.fillStyle = '#4a6bf0';
    ctx.beginPath();
    ctx.arc(50, 50, 40, 0, Math.PI * 2);
    ctx.fill();
</script>`
        }
    },
    {
        id: 'js-l269',
        num: '269',
        title: 'JavaScript Canvas',
        group: 'JavaScript Graphics',
        summary: 'Canvas با عنصر <canvas> ساخته و با getContext(\'2d\') زمینهٔ رسم دو‌بعدی گرفته می‌شود. با متدهای fillRect، strokeRect، beginPath، arc، lineTo، fillText و drawImage شکل و متن و تصویر رسم می‌شود.',
        points: [
            'canvas با width و height در HTML اندازه می‌گیرد؛ CSS اندازهٔ نمایش را تعیین می‌کند.',
            'getContext(\'2d\') شیئی با متدهای رسم می‌دهد؛ فقط یک بار ساخته شود.',
            'fillStyle و strokeStyle رنگ و lineWidth پهنای خط را تعیین می‌کنند.',
            'beginPath یک مسیر جدید شروع و fill/stroke آن را پر یا خط می‌کشد.',
            'clearRect ناحیه‌ای را پاک می‌کند؛ برای انیمیشن هر فریم پاک و دوباره رسم کنید.'
        ],
        table: {
            headers: ['متد', 'کار'],
            rows: [
                ['fillRect(x, y, w, h)', 'مستطیل توپر'],
                ['strokeRect(x, y, w, h)', 'مستطیل خطی'],
                ['clearRect(x, y, w, h)', 'پاک کردن'],
                ['beginPath() / closePath()', 'شروع/بستن مسیر'],
                ['moveTo(x, y) / lineTo(x, y)', 'حرکت / خط'],
                ['arc(x, y, r, a0, a1)', 'قوس و دایره'],
                ['fill() / stroke()', 'پر کردن / خط کشیدن'],
                ['fillText(t, x, y)', 'متن'],
                ['drawImage(img, x, y)', 'تصویر']
            ]
        },
        code: {
            caption: 'رسم شکل، خط و متن',
            lang: 'html',
            source: `<canvas id="c" width="200" height="120"></canvas>

<script>
    const ctx = document.getElementById('c').getContext('2d');

    // مستطیل توپر
    ctx.fillStyle = '#4a6bf0';
    ctx.fillRect(10, 10, 80, 50);

    // مستطیل خطی
    ctx.strokeStyle = '#e63946';
    ctx.lineWidth = 3;
    ctx.strokeRect(110, 10, 80, 50);

    // خط
    ctx.beginPath();
    ctx.moveTo(10, 80);
    ctx.lineTo(190, 80);
    ctx.stroke();

    // دایره
    ctx.beginPath();
    ctx.fillStyle = '#2a9d8f';
    ctx.arc(100, 90, 20, 0, Math.PI * 2);
    ctx.fill();

    // متن
    ctx.font = '16px Tahoma';
    ctx.fillStyle = '#222';
    ctx.fillText('سلام Canvas', 60, 110);
</script>`
        },
        tip: 'برای صفحه‌نمایش‌های با تراکم بالا (Retina) اندازهٔ canvas را دو برابر display و آن را با CSS نصف نمایش دهید.'
    },
    {
        id: 'js-l270',
        num: '270',
        title: 'JavaScript Plotly',
        group: 'JavaScript Graphics',
        summary: 'Plotly.js کتابخانهٔ نمودارهای تعاملی و علمی است که با یک JSON تنظیمات نمودار می‌سازد. نمودارهای خطی، میله‌ای، پراکندگی، سه‌بعدی و نقشه دارد و به‌صورت پیش‌فرض zoom و tooltip دارد.',
        points: [
            'بارگذاری از CDN: <script src="https://cdn.plot.ly/plotly-*.min.js"></script>.',
            'Plotly.newPlot(element, data, layout) نمودار را رسم می‌کند.',
            'data آرایه‌ای از trace است؛ هر trace یک type مثل scatter یا bar دارد.',
            'layout عنوان، محورها و سایر تنظیمات ظاهری را تعیین می‌کند.',
            'نمودار به‌صورت پیش‌فرض تعاملی است: zoom، pan و hover.'
        ],
        code: {
            caption: 'نمودار خطی با Plotly',
            lang: 'html',
            source: `<div id="chart" style="width:100%;max-width:600px;height:400px;"></div>

<script src="https://cdn.plot.ly/plotly-2.35.2.min.js" charset="utf-8"></script>

<script>
    const trace = {
        x: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر'],
        y: [10, 15, 13, 17],
        type: 'scatter',
        mode: 'lines+markers',
        name: 'فروش ۱۴۰۴'
    };

    const layout = {
        title: 'فروش ماهانه',
        font: { family: 'Tahoma' },
        xaxis: { title: 'ماه' },
        yaxis: { title: 'میلیون تومان' }
    };

    Plotly.newPlot('chart', [trace], layout, { responsive: true });
</script>`
        },
        tip: 'Plotly حجم زیادی دارد؛ اگر فقط نمودار ساده لازم است از Chart.js استفاده کنید.'
    },
    {
        id: 'js-l271',
        num: '271',
        title: 'JavaScript Chart.js',
        group: 'JavaScript Graphics',
        summary: 'Chart.js کتابخانهٔ سبک و محبوب نمودارهاست که با Canvas کار می‌کند. با یک آبجکت ساده شامل type، data و options نمودارهای خطی، میله‌ای، دایره‌ای، رادار و حبابی می‌سازد و به‌صورت پیش‌فرض responsive و تعاملی است.',
        points: [
            'بارگذاری از CDN: <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>.',
            'new Chart(ctx, config) نمودار می‌سازد؛ ctx می‌تواند canvas یا زمینهٔ آن باشد.',
            'config شامل type (line، bar، pie، doughnut، radar) و data است.',
            'data شامل labels و datasets (آرایهٔ label و data) است.',
            'options تنظیمات عنوان، tooltip، responsive و animation را دارد.'
        ],
        code: {
            caption: 'نمودار میله‌ای با Chart.js',
            lang: 'html',
            source: `<canvas id="myChart" width="400" height="250"></canvas>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<script>
    new Chart(document.getElementById('myChart'), {
        type: 'bar',
        data: {
            labels: ['Python', 'JavaScript', 'Java', 'C#'],
            datasets: [{
                label: 'محبوبیت',
                data: [31, 28, 17, 10],
                backgroundColor: [
                    '#3572A5', '#f1e05a', '#b07219', '#178600'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'محبوبیت زبان‌ها' },
                legend: { display: false }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
</script>`
        }
    },
    {
        id: 'js-l272',
        num: '272',
        title: 'JavaScript Google Chart',
        group: 'JavaScript Graphics',
        summary: 'Google Charts کتابخانهٔ رایگان گوگل برای رسم نمودارهاست که از Google Charts API بارگذاری می‌شود. با google.charts.load و DataTable داده می‌سازد و با draw رسم می‌کند. انواع نمودار زیادی دارد و مستندات گوگل پشتیبانی می‌شود.',
        points: [
            'بارگذاری: https://www.gstatic.com/charts/loader.js و سپس google.charts.load(\'current\', { packages: [\'corechart\'] }).',
            'داده با DataTable و addRows ساخته می‌شود.',
            'setOnLoadCallback تابع رسم را بعد از آماده‌شدن کتابخانه اجرا می‌کند.',
            'انواع: PieChart، BarChart، LineChart، ColumnChart، AreaChart و...',
            'گزینه‌ها (title، legend، colors و...) با chart.draw(data, options) داده می‌شوند.'
        ],
        code: {
            caption: 'نمودار دایره‌ای با Google Charts',
            lang: 'html',
            source: `<div id="pie" style="width: 500px; height: 300px;"></div>

<script src="https://www.gstatic.com/charts/loader.js"></script>

<script>
    google.charts.load('current', { packages: ['corechart'] });
    google.charts.setOnLoadCallback(drawChart);

    function drawChart() {
        const data = new google.visualization.DataTable();
        data.addColumn('string', 'زبان');
        data.addColumn('number', 'سهم');
        data.addRows([
            ['JavaScript', 30],
            ['Python', 28],
            ['Java', 17],
            ['سایر', 25]
        ]);

        const options = {
            title: 'سهم زبان‌های برنامه‌نویسی',
            is3D: false,
            width: 500,
            height: 300
        };

        const chart = new google.visualization.PieChart(
            document.getElementById('pie')
        );
        chart.draw(data, options);
    }
</script>`
        },
        tip: 'Google Charts از سرور گوگل بارگذاری می‌شود؛ برای پروژه‌های داخل شبکهٔ بسته از Chart.js یا Plotly (نسخهٔ local) استفاده کنید.'
    },
    {
        id: 'js-l273',
        num: '273',
        title: 'JavaScript D3.js',
        group: 'JavaScript Graphics',
        summary: 'D3.js (Data-Driven Documents) کتابخانهٔ قدرتمند Visualization است که SVG را با داده ترکیب می‌کند. D3 با انتخاب عناصر، اتصال داده (data join) و مقیاس‌ها (scales) نمودارهای کاملاً سفارشی می‌سازد. یادگیری آن سخت‌تر اما انعطاف آن بی‌نظیر است.',
        points: [
            'd3.select و d3.selectAll مثل CSS عناصر را انتخاب می‌کنند.',
            'data(arr).join(...) داده را به عناصر وصل می‌کند (enter/update/exit).',
            'scaleLinear و scaleBand مقیاس داده به پیکسل را می‌سازند.',
            'attr، style و text ویژگی‌های عناصر SVG را تنظیم می‌کنند.',
            'برای نمودارهای معمولی Chart.js ساده‌تر است؛ D3 برای نمودار سفارشی.'
        ],
        code: {
            caption: 'نمودار میله‌ای ساده با D3',
            lang: 'html',
            source: `<svg id="bars" width="400" height="250"></svg>

<script src="https://cdn.jsdelivr.net/npm/d3@7"></script>

<script>
    const data = [
        { name: 'A', value: 30 },
        { name: 'B', value: 80 },
        { name: 'C', value: 45 },
        { name: 'D', value: 60 }
    ];

    const svg = d3.select('#bars');
    const width = 400, height = 250, margin = 30;

    // مقیاس‌ها
    const x = d3.scaleBand()
        .domain(data.map(d => d.name))
        .range([margin, width - margin])
        .padding(0.2);

    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.value)])
        .range([height - margin, margin]);

    // میله‌ها: اتصال داده به عنصر
    svg.selectAll('rect')
        .data(data)
        .join('rect')
        .attr('x', d => x(d.name))
        .attr('y', d => y(d.value))
        .attr('width', x.bandwidth())
        .attr('height', d => height - margin - y(d.value))
        .attr('fill', '#4a6bf0');

    // برچسب‌ها
    svg.selectAll('text')
        .data(data)
        .join('text')
        .attr('x', d => x(d.name) + x.bandwidth() / 2)
        .attr('y', height - margin + 20)
        .attr('text-anchor', 'middle')
        .text(d => d.name);
</script>`
        }
    },
    {
        id: 'js-l274',
        num: '274',
        title: 'AJAX Introduction',
        group: 'Old Technologies',
        summary: 'AJAX (Asynchronous JavaScript and XML) روشی قدیمی برای تبادل داده با سرور بدون بارگذاری مجدد صفحه است. امروزه به‌جای آن از fetch با Promise و async/await استفاده می‌شود، اما هنوز در کد قدیمی و کتابخانه‌های قدیمی دیده می‌شود.',
        points: [
            'AJAX درخواست را در پس‌زمینه می‌فرستد و صفحه را رفرش نمی‌کند.',
            'موتور اصلی آن XMLHttpRequest بود؛ امروزه fetch جایگزین شده است.',
            'دادهٔ XML گذشته بود؛ امروزه تقریباً همیشه JSON.',
            'مزیت: تجربهٔ روان‌تر و کمتر شدن انتقال داده.',
            'برای کد جدید همیشه fetch و async/await؛ AJAX فقط برای خواندن کد قدیمی.'
        ],
        table: {
            headers: ['ویژگی', 'XMLHttpRequest', 'fetch'],
            rows: [
                ['سال', '۱۹۹۹', '۲۰۱۵ (Web API)'],
                ['API', 'رویدادمحور و callback', 'Promise'],
                ['کد', 'طولانی و تودرتو', 'کوتاه با async/await'],
                ['JSON', 'دستی', 'res.json()'],
                ['لغو', 'abort()', 'AbortController'],
                ['استریم', 'محدود', 'پشتیبانی کامل']
            ]
        },
        code: {
            caption: 'یک درخواست با AJAX و معادل fetch',
            lang: 'javascript',
            source: `// قدیمی: XMLHttpRequest
const xhr = new XMLHttpRequest();
xhr.open('GET', '/api/user');
xhr.onload = () => console.log(JSON.parse(xhr.responseText));
xhr.send();

// مدرن: fetch
fetch('/api/user')
    .then(res => res.json())
    .then(user => console.log(user));`
        },
        tip: 'این درس‌ها برای خواندن و نگهداری کد قدیمی است؛ در پروژهٔ جدید از fetch استفاده کنید.'
    },
    {
        id: 'js-l275',
        num: '275',
        title: 'AJAX XMLHttp',
        group: 'Old Technologies',
        summary: 'XMLHttpRequest شیء اصلی AJAX است. با open متد و آدرس مشخص، با send درخواست فرستاده و با onreadystatechange یا onload نتیجه گرفته می‌شود. readyState و status وضعیت درخواست را نشان می‌دهند.',
        points: [
            'new XMLHttpRequest() شیء درخواست می‌سازد.',
            'open(method, url, async) متد (GET/POST)، آدرس و غیرهمزمان بودن را تعیین می‌کند.',
            'send(body) درخواست را می‌فرستد؛ برای GET بدنه null است.',
            'readyState 4 یعنی کامل شده و status 200 یعنی موفق.',
            'onload برای موفقیت و onerror برای خطای شبکه استفاده می‌شود.'
        ],
        table: {
            headers: ['readyState', 'معنی'],
            rows: [
                ['0', 'UNSENT: هنوز open نشده'],
                ['1', 'OPENED: open شده'],
                ['2', 'HEADERS_RECEIVED: هدرها رسیده'],
                ['3', 'LOADING: در حال دریافت'],
                ['4', 'DONE: کامل شده']
            ]
        },
        code: {
            caption: 'یک درخواست کامل با XMLHttpRequest',
            lang: 'javascript',
            source: `const xhr = new XMLHttpRequest();

xhr.open('GET', '/api/products', true);

xhr.onreadystatechange = function () {
    if (xhr.readyState !== 4) return;
    if (xhr.status === 200) {
        console.log('پاسخ:', xhr.responseText);
    } else {
        console.error('خطا:', xhr.status);
    }
};

// روش ساده‌تر با onload / onerror
xhr.onload = () => console.log(JSON.parse(xhr.responseText));
xhr.onerror = () => console.error('خطای شبکه');

xhr.send();`
        }
    },
    {
        id: 'js-l276',
        num: '276',
        title: 'AJAX Request',
        group: 'Old Technologies',
        summary: 'درخواست AJAX با open و send ساخته می‌شود؛ می‌توان هدر فرستاد، متد POST با بدنه ارسال کرد و پارامترها را در URL یا بدنه گذاشت. برای دادهٔ JSON باید Content-Type تنظیم و بدنه با JSON.stringify فرستاده شود.',
        points: [
            'GET پارامترها را در URL می‌فرستد: /search?q=js.',
            'POST بدنه را در send() می‌فرستد و Content-Type لازم دارد.',
            'setRequestHeader(\'Content-Type\', \'application/json\') برای JSON.',
            'برای فرم: Content-Type application/x-www-form-urlencoded و رشتهٔ a=1&b=2.',
            'با xhr.timeout و xhr.ontimeout می‌توان مهلت زمانی تعیین کرد.'
        ],
        code: {
            caption: 'درخواست GET و POST با XHR',
            lang: 'javascript',
            source: `// GET با پارامتر
const q = new URLSearchParams({ q: 'javascript', page: 1 });
const xhr1 = new XMLHttpRequest();
xhr1.open('GET', '/api/search?' + q.toString());
xhr1.onload = () => console.log(JSON.parse(xhr1.responseText));
xhr1.send();

// POST با JSON
const xhr2 = new XMLHttpRequest();
xhr2.open('POST', '/api/users');
xhr2.setRequestHeader('Content-Type', 'application/json');
xhr2.onload = () => console.log(xhr2.status);   // 201
xhr2.send(JSON.stringify({ name: 'علی', age: 22 }));

// مهلت زمانی
xhr2.timeout = 5000;
xhr2.ontimeout = () => console.error('پاسخ نداد');`
        }
    },
    {
        id: 'js-l277',
        num: '277',
        title: 'AJAX Response',
        group: 'Old Technologies',
        summary: 'پاسخ AJAX در ویژگی‌های responseText، responseXML و response قرار می‌گیرد. status کد HTTP، statusText توضیح آن و getResponseHeader هدرها را می‌دهد. برای JSON از responseText با JSON.parse یا با responseType = \'json\' و خواندن xhr.response استفاده می‌شود.',
        points: [
            'responseText پاسخ به‌صورت رشته.',
            'responseXML پاسخ به‌صورت XML (امروزه کمتر).',
            'response با responseType=\'json\' مستقیم شیء می‌دهد.',
            'status: 200 موفق، 404 پیدا نشد، 500 خطای سرور.',
            'getAllResponseHeaders() همهٔ هدرها را به‌صورت رشته می‌دهد.'
        ],
        table: {
            headers: ['ویژگی', 'کار'],
            rows: [
                ['responseText', 'متن پاسخ'],
                ['responseXML', 'XML پاسخ'],
                ['response', 'بسته به responseType'],
                ['status', 'کد HTTP'],
                ['statusText', 'متن کد (OK، Not Found)'],
                ['getResponseHeader(h)', 'یک هدر'],
                ['getAllResponseHeaders()', 'همهٔ هدرها']
            ]
        },
        code: {
            caption: 'خواندن پاسخ',
            lang: 'javascript',
            source: `const xhr = new XMLHttpRequest();
xhr.open('GET', '/api/user/1');
xhr.responseType = 'json';        // پاسخ خودکار parse می‌شود

xhr.onload = () => {
    console.log(xhr.status);          // 200
    console.log(xhr.statusText);      // OK
    console.log(xhr.getResponseHeader('Content-Type')); // application/json
    console.log(xhr.response.name);   // علی (شیء، نه رشته)
};
xhr.send();

// بدون responseType
const xhr2 = new XMLHttpRequest();
xhr2.open('GET', '/api/user/1');
xhr2.onload = () => {
    const user = JSON.parse(xhr2.responseText);
    console.log(user.name);
};
xhr2.send();`
        }
    },
    {
        id: 'js-l278',
        num: '278',
        title: 'AJAX XML File',
        group: 'Old Technologies',
        summary: 'در گذشته پاسخ سرور به‌صورت XML بود و مرورگر آن را با responseXML به‌صورت DOM در دسترس می‌گذاشت. امروزه JSON جای XML را گرفته اما درسی از XML برای فهم کد قدیمی و سیستم‌های سازمانی هنوز مفید است.',
        points: [
            'responseXML یک Document است و با getElementsByTagName و childNodes پیمایش می‌شود.',
            'هر عنصر XML مثل DOM گره است؛ textContent مقدار آن را می‌دهد.',
            'XML نیاز به Content-Type application/xml در پاسخ دارد.',
            'JSON سبک‌تر، سریع‌تر و ساده‌تر است و امروزه استاندارد است.',
            'برای خواندن یک فایل XML با fetch: DOMParser با type \'text/xml\'.'
        ],
        code: {
            caption: 'خواندن XML با XHR و DOMParser',
            lang: 'javascript',
            source: `// catalog.xml:
// <?xml version="1.0" encoding="UTF-8"?>
// <catalog>
//   <book id="1"><title>جاوااسکریپت</title><price>120000</price></book>
//   <book id="2"><title>پایتون</title><price>95000</price></book>
// </catalog>

// با XHR
const xhr = new XMLHttpRequest();
xhr.open('GET', 'catalog.xml');
xhr.onload = () => {
    const books = xhr.responseXML.getElementsByTagName('book');
    for (const book of books) {
        console.log(book.getAttribute('id'),
                    book.getElementsByTagName('title')[0].textContent);
    }
};
xhr.send();

// با fetch و DOMParser
(async () => {
    const xmlText = await (await fetch('catalog.xml')).text();
    const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
    console.log(doc.querySelector('book').getAttribute('id')); // 1
})();`
        }
    },
    {
        id: 'js-l279',
        num: '279',
        title: 'AJAX PHP',
        group: 'Old Technologies',
        summary: 'در معماری کلاسیک، JavaScript درخواست را به یک فایل PHP می‌فرستد و PHP با پرس‌وجو از دیتابیس، پاسخ (معمولاً JSON) برمی‌گرداند. امروزه همان کار با fetch انجام می‌شود اما سمت سرور همچنان PHP است.',
        points: [
            'فایل PHP با header(\'Content-Type: application/json\') و echo json_encode($data) پاسخ می‌دهد.',
            'در PHP ورودی از $_GET و $_POST و برای JSON از file_get_contents(\'php://input\') خوانده می‌شود.',
            'در سمت کلاینت، آدرس فایل PHP مثل هر API دیگر استفاده می‌شود.',
            'پارامترها را با prepared statements به دیتابیس بدهید تا SQL Injection رخ ندهد.',
            'CORS اگر کلاینت و سرور روی دامنهٔ مختلف باشند لازم است.'
        ],
        code: {
            caption: 'کلاینت و سرور PHP',
            lang: 'html',
            source: `<!-- get_user.php
<?php
header('Content-Type: application/json; charset=utf-8');
$pdo = new PDO('mysql:host=localhost;dbname=shop;charset=utf8mb4', 'user', 'pass');
$stmt = $pdo->prepare('SELECT name, age FROM users WHERE id = ?');
$stmt->execute([$_GET['id'] ?? 0]);
echo json_encode($stmt->fetch() ?: new stdClass);
?>
-->

<script>
    // مدرن
    async function loadUser(id) {
        const res = await fetch('get_user.php?id=' + encodeURIComponent(id));
        return res.json();
    }
    loadUser(1).then(user => console.log(user.name));

    // قدیمی
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'get_user.php?id=1');
    xhr.onload = () => console.log(JSON.parse(xhr.responseText));
    xhr.send();
</script>`
        }
    },
    {
        id: 'js-l280',
        num: '280',
        title: 'AJAX ASP',
        group: 'Old Technologies',
        summary: 'در محیط ویندوز و ASP.NET کلاسیک، AJAX به فایل‌های .asp یا ASPX درخواست می‌فرستاد و پاسخ را می‌گرفت. اصول همان است: سرور JSON برمی‌گرداند و کلاینت با XHR یا fetch آن را می‌خواند.',
        points: [
            'کلاسیک ASP (VBScript) با Response.Write پاسخ می‌داد.',
            'ASP.NET با Response.ContentType = "application/json" و نوشتن JSON.',
            'در ASP.NET مدرن، Web API یا MVC Controller جای فایل .asp را گرفته است.',
            'سمت کلاینت تفاوتی با PHP ندارد؛ فقط آدرس متفاوت است.',
            'امروزه ASP.NET Core Web API با fetch و JSON استاندارد است.'
        ],
        code: {
            caption: 'کلاینت AJAX و سرور ASP',
            lang: 'html',
            source: `<!-- Classic ASP (get_time.asp)
<%
Response.ContentType = "application/json"
Response.Write "{""time"":""" & Time() & """}"
%>
-->

<!-- ASP.NET Web Forms (get_time.aspx.cs)
// Response.ContentType = "application/json";
// Response.Write(JsonConvert.SerializeObject(new { time = DateTime.Now }));
-->

<script>
    // کلاینت: یکسان برای هر سرور
    async function getTime() {
        const res = await fetch('get_time.asp');
        const data = await res.json();
        document.getElementById('clock').textContent = data.time;
    }
    setInterval(getTime, 1000);
</script>

<span id="clock"></span>`
        }
    },
    {
        id: 'js-l281',
        num: '281',
        title: 'AJAX Database',
        group: 'Old Technologies',
        summary: 'JavaScript مستقیم به دیتابیس وصل نمی‌شود؛ همیشه یک زبان سمت سرور (PHP، ASP، Node و...) واسط است. الگو: کلاینت درخواست می‌فرستد، سرور پرس‌وجو می‌زند، نتیجه را JSON می‌کند و کلاینت نمایش می‌دهد.',
        points: [
            'کلاینت هرگز نباید اطلاعات اتصال دیتابیس را داشته باشد.',
            'سرور با پارامترهای امن (prepared statements) پرس‌وجو می‌زند.',
            'نتیجهٔ پرس‌وجو با json_encode (PHP) یا مشابه آن به JSON تبدیل می‌شود.',
            'کلاینت آرایهٔ JSON را می‌گیرد و با ایجاد عنصر و textContent به HTML تبدیل می‌کند.',
            'برای دادهٔ بزرگ صفحه‌بندی (pagination) در سمت سرور انجام شود.'
        ],
        code: {
            caption: 'دریافت فهرست از دیتابیس و نمایش',
            lang: 'html',
            source: `<!-- products.php
<?php
header('Content-Type: application/json; charset=utf-8');
$pdo = new PDO('sqlite:' . __DIR__ . '/shop.db');
$rows = $pdo->query('SELECT id, name, price FROM products LIMIT 50')->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($rows, JSON_UNESCAPED_UNICODE);
?>
-->

<ul id="products"></ul>

<script>
    async function loadProducts() {
        const res = await fetch('products.php');
        const products = await res.json();

        const ul = document.getElementById('products');
        ul.innerHTML = '';
        for (const p of products) {
            const li = document.createElement('li');
            li.textContent = p.name + ' — ' + p.price + ' تومان'; // امن در برابر XSS
            ul.append(li);
        }
    }
    loadProducts();
</script>`
        },
        tip: 'خروجی textContent/innerHTML را از نظر XSS بررسی کنید؛ برای دادهٔ کاربر از textContent استفاده کنید.'
    },
    {
        id: 'js-l282',
        num: '282',
        title: 'AJAX Applications',
        group: 'Old Technologies',
        summary: 'الگوهای رایج برنامه‌های مبتنی بر AJAX عبارت‌اند از: بارگذاری محتوای جزئی صفحه، autocomplete (جست‌وجوی زنده)، اعتبارسنجی فرم در لحظه، بی‌نهایت‌کردن اسکرول و ارسال فرم بدون رفرش.',
        points: [
            'بارگذاری جزئی: فقط بخشی از صفحه با HTML جدید جایگزین می‌شود.',
            'Autocomplete: با هر تایپ درخواست به سرور و نمایش پیشنهادها.',
            'اعتبارسنجی زنده: بررسی نام کاربری یا ایمیل در دسترس بودن.',
            'اسکرول بی‌نهایت: با IntersectionObserver صفحهٔ بعد بارگذاری شود.',
            'ارسال فرم بدون رفرش: submit + preventDefault + fetch و پیام موفقیت.'
        ],
        code: {
            caption: 'autocomplete با fetch',
            lang: 'html',
            source: `<input id="search" autocomplete="off" placeholder="نام شهر...">
<ul id="suggestions"></ul>

<script>
    const input = document.getElementById('search');
    const list = document.getElementById('suggestions');
    let controller;

    input.addEventListener('input', async () => {
        controller?.abort();                 // لغو درخواست قبلی
        controller = new AbortController();

        const q = input.value.trim();
        if (!q) { list.innerHTML = ''; return; }

        let cities;
        try {
            const res = await fetch('/api/cities?q=' + encodeURIComponent(q), {
                signal: controller.signal
            });
            cities = await res.json();
        } catch (err) {
            if (err.name === 'AbortError') return; // درخواست قبلی لغو شد؛ بی‌صدا رد شو
            throw err;
        }

        list.innerHTML = '';
        for (const city of cities) {
            const li = document.createElement('li');
            li.textContent = city;           // امن
            list.append(li);
        }
    });
</script>`
        }
    },
    {
        id: 'js-l283',
        num: '283',
        title: 'AJAX Examples',
        group: 'Old Technologies',
        summary: 'در این درس چند نمونهٔ کامل و کوچک از کاربرد AJAX می‌بینیم: دریافت یک JSON، ارسال فرم بدون رفرش، بارگذاری HTML در یک div و نظرسنجی ساده. هر نمونه با fetch (مدرن) و یکی با XHR (قدیمی) نوشته شده است.',
        points: [
            'دریافت JSON: fetch + res.json().',
            'ارسال فرم: preventDefault، FormData و fetch با method POST.',
            'بارگذاری HTML: res.text() و innerHTML (فقط برای HTML مطمئن).',
            'نظرسنجی: POST گزینه و دریافت نتیجه.',
            'همیشه وضعیت بارگذاری و خطا را به کاربر نشان دهید.'
        ],
        code: {
            caption: 'چهار نمونهٔ کاربردی',
            lang: 'html',
            source: `<div id="box"></div>
<form id="contact"><input name="msg"><button>ارسال</button></form>

<script>
    // 1) دریافت JSON
    fetch('/api/stats').then(r => r.json()).then(console.log);

    // 2) ارسال فرم بدون رفرش
    document.getElementById('contact').addEventListener('submit', async e => {
        e.preventDefault();
        const res = await fetch('/api/contact', {
            method: 'POST',
            body: new FormData(e.target)
        });
        alert(res.ok ? 'ارسال شد' : 'خطا');
    });

    // 3) بارگذاری HTML در یک div (HTML مطمئن از سرور خودمان)
    fetch('/partials/menu.html')
        .then(r => r.text())
        .then(html => { document.getElementById('box').innerHTML = html; });

    // 4) نظرسنجی با XHR
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/vote');
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.send(JSON.stringify({ option: 'a' }));
</script>`
        }
    },
    {
        id: 'js-l284',
        num: '284',
        title: 'jQuery Selectors',
        group: 'Old Technologies',
        summary: 'jQuery کتابخانه‌ای است که در دههٔ ۲۰۰۰ DOM و AJAX را ساده کرد. قلب آن تابع $() است که با انتخابگرهای CSS عناصر را می‌گیرد و متدهای زنجیره‌پذیر روی آن‌ها اجرا می‌کند. امروزه بیشتر کارهای آن با JavaScript خالص ممکن است.',
        points: [
            'بارگذاری از CDN: <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>.',
            '$(\'selector\') مثل querySelectorAll کار می‌کند ولی یک شیء jQuery برمی‌گرداند.',
            'انتخابگرهای CSS مثل #id، .class، tag و [attr] پشتیبانی می‌شوند؛ برخی انتخابگرهای اضافهٔ jQuery مثل :visible و :contains هم وجود دارند که CSS نیستند.',
            'متدهای پرکاربرد: text، html، val، attr، css، addClass، on و each.',
            'هر متد روی همهٔ عناصر انتخاب‌شده اثر می‌گذارد و زنجیره‌پذیر است.'
        ],
        table: {
            headers: ['jQuery', 'JavaScript خالص'],
            rows: [
                ['$(\'#id\')', 'getElementById'],
                ['$(\'.cls\')', 'querySelectorAll'],
                ['$(\'tag\')', 'getElementsByTagName'],
                ['$(\'[data-x]\')', 'querySelectorAll(\'[data-x]\')'],
                ['$(\'a:contains("x")\')', 'بدون معادل مستقیم'],
                ['$(el).find(\'.a\')', 'el.querySelectorAll(\'.a\')']
            ]
        },
        code: {
            caption: 'انتخاب و تغییر عناصر با jQuery',
            lang: 'html',
            source: `<ul>
    <li class="item">یک</li>
    <li class="item active">دو</li>
    <li class="item">سه</li>
</ul>

<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script>
    // انتخاب و تغییر
    $('.item').css('color', 'blue');
    $('.item.active').text('فعال');

    // زنجیره
    $('li')
        .first().addClass('first')
        .end()
        .last().css('font-weight', 'bold');

    // each
    $('li').each(function (index) {
        console.log(index, $(this).text());
    });

    // معادل JavaScript خالص
    document.querySelectorAll('.item').forEach(el => el.style.color = 'blue');
</script>`
        }
    },
    {
        id: 'js-l285',
        num: '285',
        title: 'jQuery HTML',
        group: 'Old Technologies',
        summary: 'jQuery متدهای ساده‌ای برای خواندن و نوشتن محتوا دارد: text، html، val، append، prepend، before، after، empty و remove. این متدها getter و setter هستند: بدون آرگومان مقدار می‌خوانند و با آرگومان می‌نویسند.',
        points: [
            'text() متن ساده و html() محتوای HTML را می‌خوانند/می‌نویسند.',
            'val() مقدار input، select و textarea را می‌خواند/می‌نویسد.',
            'append و prepend داخل انتهای/ابتدای عنصر اضافه می‌کنند.',
            'before و after بیرون عنصر و empty و remove حذف می‌کنند.',
            'attr و prop برای صفت‌ها؛ removeAttr برای حذف.'
        ],
        table: {
            headers: ['jQuery', 'JavaScript خالص'],
            rows: [
                ['.text()', 'textContent'],
                ['.html()', 'innerHTML'],
                ['.val()', 'value'],
                ['.append(x)', 'append(x)'],
                ['.prepend(x)', 'prepend(x)'],
                ['.remove()', 'remove()'],
                ['.empty()', 'innerHTML = \'\''],
                ['.attr(k, v)', 'setAttribute']
            ]
        },
        code: {
            caption: 'خواندن و نوشتن محتوا',
            lang: 'html',
            source: `<div id="box"><p>قدیمی</p></div>
<input id="name" value="علی">

<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script>
    // خواندن
    console.log($('#box').text());        // قدیمی
    console.log($('#name').val());        // علی

    // نوشتن
    $('#box').html('<strong>جدید</strong>');
    $('#name').val('سارا');

    // افزودن
    $('#box').append('<p>انتها</p>');
    $('#box').prepend('<p>ابتدا</p>');
    $('#box').after('<hr>');

    // حذف
    $('p').first().remove();
    // $('#box').empty();  // پاک کردن همهٔ فرزندان
</script>`
        }
    },
    {
        id: 'js-l286',
        num: '286',
        title: 'jQuery CSS',
        group: 'Old Technologies',
        summary: 'jQuery با متد css یک ویژگی CSS را می‌خواند یا می‌نویسد و با addClass، removeClass، toggleClass و hasClass کلاس‌ها را مدیریت می‌کند. همچنین متدهای show، hide، fade و slide برای تغییر نمایش با انیمیشن دارد.',
        points: [
            'css(\'color\') می‌خواند و css(\'color\', \'red\') می‌نویسد.',
            'css({ color: \'red\', fontSize: \'14px\' }) چند ویژگی را با هم می‌نویسد.',
            'addClass، removeClass، toggleClass و hasClass برای کلاس‌ها.',
            'show، hide و toggle نمایش را با انیمیشن تغییر می‌دهند.',
            'fadeIn، fadeOut، slideUp و slideDown انیمیشن‌های آماده هستند.'
        ],
        code: {
            caption: 'تغییر استایل با jQuery',
            lang: 'html',
            source: `<style>
    .highlight { background: #fff3b0; }
    .hidden { display: none; }
</style>

<p id="note">یک پاراگراف</p>
<button id="btn">تغییر</button>

<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script>
    // خواندن و نوشتن
    console.log($('#note').css('font-size'));
    $('#note').css('color', 'darkred');

    // چند ویژگی
    $('#note').css({
        backgroundColor: '#eee',
        padding: '10px'
    });

    // کلاس‌ها
    $('#btn').click(function () {
        $('#note').toggleClass('highlight');
        $('#note').slideToggle(300);
    });

    $('#note').fadeIn(400);
</script>`
        }
    },
    {
        id: 'js-l287',
        num: '287',
        title: 'jQuery DOM',
        group: 'Old Technologies',
        summary: 'jQuery پیمایش و تغییر درخت DOM را با متدهایی مثل parent، children، find، siblings، closest و appendTo ساده می‌کند. رویدادها با on و off مدیریت می‌شوند و delegation با on(event, selector, handler) انجام می‌شود.',
        points: [
            'parent، parents و closest برای بالارفتن؛ children و find برای پایین‌رفتن.',
            'siblings، next و prev برای خواهر و برادرها.',
            'on(event, handler) رویداد وصل می‌کند و off آن را جدا می‌کند.',
            'on(event, selector, handler) delegation است؛ روی عناصر آینده هم کار می‌کند.',
            'appendTo، wrap، clone و replaceWith تغییر ساختار می‌دهند.'
        ],
        table: {
            headers: ['jQuery', 'JavaScript خالص'],
            rows: [
                ['.parent()', 'parentElement'],
                ['.children()', 'children'],
                ['.find(sel)', 'querySelectorAll(sel)'],
                ['.closest(sel)', 'closest(sel)'],
                ['.siblings()', 'بدون معادل مستقیم'],
                ['.on(e, fn)', 'addEventListener'],
                ['.off(e, fn)', 'removeEventListener']
            ]
        },
        code: {
            caption: 'پیمایش، رویداد و delegation',
            lang: 'html',
            source: `<ul id="todo">
    <li><span>شیر</span> <button class="del">حذف</button></li>
    <li><span>نان</span> <button class="del">حذف</button></li>
</ul>
<button id="add">افزودن</button>

<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script>
    // پیمایش
    console.log($('.del').first().parent().find('span').text()); // شیر

    // delegation: روی عناصر آینده هم کار می‌کند
    $('#todo').on('click', '.del', function () {
        $(this).closest('li').fadeOut(200, function () {
            $(this).remove();
        });
    });

    // افزودن عنصر جدید
    $('#add').click(function () {
        $('<li><span>پنیر</span> <button class="del">حذف</button></li>')
            .appendTo('#todo')
            .hide()
            .fadeIn();
    });
</script>`
        }
    },
    {
        id: 'js-l288',
        num: '288',
        title: 'JSONP',
        group: 'Old Technologies',
        summary: 'JSONP (JSON with Padding) روشی قدیمی برای دورزدن محدودیت same-origin قبل از CORS بود: به‌جای XHR یک تگ <script> ساخته می‌شد که src آن به سرور دیگر اشاره می‌کند و سرور به‌جای JSON خام، نام تابع callback را دور داده صدا می‌زد. امروزه CORS و fetch جای آن را گرفته‌اند.',
        points: [
            'تگ <script> محدودیت same-origin ندارد؛ به همین دلیل JSONP کار می‌کرد.',
            'کلاینت یک تابع سراسری تعریف و نام آن را با پارامتر callback به سرور می‌فرستاد.',
            'سرور پاسخ را به‌صورت callbackName({...}) برمی‌گرداند، نه JSON خام.',
            'فقط GET ممکن است، خطاها قابل دریافت نیستند و خطر XSS و نشت داده هست.',
            'امروزه از CORS + fetch استفاده کنید؛ JSONP فقط برای فهم کد قدیمی است.'
        ],
        table: {
            headers: ['ویژگی', 'JSONP', 'CORS + fetch'],
            rows: [
                ['متد', 'فقط GET', 'همه'],
                ['خطای HTTP', 'قابل تشخیص نیست', 'res.status'],
                ['امنیت', 'ضعیف (اجرای کد از سرور دیگر)', 'با CORS کنترل می‌شود'],
                ['استاندارد', 'رسمی نیست', 'استاندارد وب'],
                ['وضعیت', 'منسوخ', 'روش فعلی']
            ]
        },
        code: {
            caption: 'نحوهٔ کار JSONP',
            lang: 'html',
            source: `<script>
    // 1) تابع callback در کلاینت
    function handleData(data) {
        console.log(data.name);           // علی
    }

    // 2) تگ script به سرور دیگر (سرور پاسخ را به‌صورت handleData({...}) برمی‌گرداند)
    const s = document.createElement('script');
    s.src = 'https://api.example.com/user?callback=handleData';
    document.body.append(s);

    // معادل مدرن با CORS
    fetch('https://api.example.com/user')
        .then(r => r.json())
        .then(handleData);
</script>

<!-- پاسخ سرور (JSONP):
handleData({"id":1,"name":"علی"});
-->`
        },
        tip: 'JSONP به سرور اجازه می‌دهد هر کدی در صفحهٔ شما اجرا کند؛ فقط از سرورهای کاملاً مطمئن استفاده می‌شد و امروزه منسوخ است.'
    }
);
