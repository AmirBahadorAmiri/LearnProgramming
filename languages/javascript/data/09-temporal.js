COURSE_LESSONS.push(
    {
        id: 'js-l196',
        num: '196',
        title: 'Temporal Introduction',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal یک API جدید و مدرن برای کار با تاریخ و زمان در جاوااسکریپت است که جایگزین شیء قدیمی Date طراحی شده است. Temporal انواع مختلفی برای زمان مطلق، تاریخ محلی، ساعت و بازهٔ زمانی دارد و از تغییرناپذیری (immutable) بودن و دقت نانوثانیه پشتیبانی می‌کند.',
        points: [
            'Temporal یک ویژگی نسبتاً جدید زبان است که توسط TC39 استاندارد شده؛ پشتیبانی بومی در مرورگرهای جدید اضافه شده ولی در برخی مرورگرها و نسخه‌های قدیمی‌تر ممکن است موجود نباشد.',
            'برای استفادهٔ فعلی می‌توان از polyfill رسمی @js-temporal/polyfill استفاده کرد.',
            'Temporal با Date جایگزین نمی‌شود؛ یک فضای نام (namespace) جداگانه به نام Temporal است.',
            'همهٔ اشیاء Temporal تغییرناپذیر (immutable) هستند؛ هر محاسبه یک شیء جدید برمی‌گرداند.',
            'دقت Temporal تا نانوثانیه است و از تقویم‌ها و منطقهٔ زمانی بهتر از Date پشتیبانی می‌کند.'
        ],
        table: {
            headers: ['نوع', 'کار'],
            rows: [
                ['Temporal.Instant', 'لحظهٔ مطلق در زمان (UTC)'],
                ['Temporal.ZonedDateTime', 'تاریخ و ساعت با منطقهٔ زمانی'],
                ['Temporal.PlainDateTime', 'تاریخ و ساعت بدون منطقهٔ زمانی'],
                ['Temporal.PlainDate', 'فقط تاریخ'],
                ['Temporal.PlainTime', 'فقط ساعت'],
                ['Temporal.Duration', 'بازهٔ زمانی']
            ]
        },
        code: {
            caption: 'نمونهٔ ساده با Temporal',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const now = Temporal.Now.plainDateTimeISO();
console.log(now.toString());      // مثلاً 2026-12-26T10:30:00

const date = Temporal.PlainDate.from('2026-12-26');
const later = date.add({ days: 10 });
console.log(later.toString());    // 2027-01-05
console.log(date.toString());     // 2026-12-26 (تغییر نکرد)`
        },
        tip: 'قبل از استفاده در پروژه، پشتیبانی مرورگر را در MDN یا caniuse بررسی کنید و در صورت نیاز polyfill را بارگذاری کنید.'
    },
    {
        id: 'js-l197',
        num: '197',
        title: 'Temporal Why',
        group: 'JavaScript Advanced: Temporal',
        summary: 'شیء Date که در سال ۱۹۹۵ طراحی شد، مشکلات فراوانی دارد: تغییرپذیری، ماه‌های صفر-مبنا، نداشتن منطقهٔ زمانی واقعی و API گیج‌کننده. Temporal برای حل همین مشکلات ساخته شده است.',
        points: [
            'در Date، ماه از ۰ شروع می‌شود: new Date(2026, 11, 26) یعنی ۲۶ دسامبر.',
            'Date mutable است؛ متدهایی مثل setMonth شیء اصلی را تغییر می‌دهند و باگ می‌سازند.',
            'Date فقط timestamp است و منطقهٔ زمانی را نگه نمی‌دارد؛ محاسبات تابستانی/زمستانی خطا می‌دهند.',
            'Date تبدیل دقیق بین منطقه‌های زمانی و parse قابل اعتماد ندارد.',
            'Temporal همهٔ این‌ها را با انواع مجزا، immutable بودن و API روشن حل می‌کند.'
        ],
        table: {
            headers: ['مشکل', 'Date', 'Temporal'],
            rows: [
                ['ماه', 'از 0 شروع می‌شود', 'از 1 شروع می‌شود'],
                ['تغییرپذیری', 'mutable', 'immutable'],
                ['منطقهٔ زمانی', 'فقط محلی یا UTC', 'IANA timezone کامل'],
                ['دقت', 'میلی‌ثانیه', 'نانوثانیه'],
                ['parse', 'غیرقابل اعتماد', 'ISO 8601 سخت‌گیرانه']
            ]
        },
        code: {
            caption: 'مشکلات Date در برابر Temporal',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

// Date: ماه 11 = دسامبر!
const d = new Date(2026, 11, 26);
console.log(d.getMonth());   // 11

// Date: mutable
d.setFullYear(2030);
console.log(d.getFullYear()); // 2030

// Temporal: صریح و بدون تغییر
const t = Temporal.PlainDate.from({ year: 2026, month: 12, day: 26 });
console.log(t.month);         // 12
const t2 = t.with({ year: 2030 });
console.log(t.year, t2.year);  // 2026 2030`
        }
    },
    {
        id: 'js-l198',
        num: '198',
        title: 'Temporal vs Date',
        group: 'JavaScript Advanced: Temporal',
        summary: 'در این درس تفاوت‌های عملی Date و Temporal را می‌بینیم: ساخت، خواندن اجزا، محاسبه و مقایسه. Temporal برای هر کار متد روشن‌تر و نتیجهٔ قابل پیش‌بینی‌تری می‌دهد.',
        points: [
            'ساخت تاریخ: new Date(2026, 11, 26) در برابر Temporal.PlainDate.from({ year, month, day }).',
            'خواندن اجزا: getFullYear() و getMonth() در برابر ویژگی‌های year و month.',
            'افزودن روز: پیچیدگی دستی یا setMonth در برابر add({ days }).',
            'مقایسه: تبدیل به عدد با getTime() در برابر equals() و compare().',
            'امروز: new Date() در برابر Temporal.Now.plainDateISO().'
        ],
        code: {
            caption: 'یک کار با Date و Temporal',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

// هفتهٔ بعد
const d = new Date();
d.setDate(d.getDate() + 7);
console.log(d.toDateString());

const t = Temporal.Now.plainDateISO().add({ days: 7 });
console.log(t.toString());       // مثلاً 2027-01-02

// مقایسه
const a = Temporal.PlainDate.from('2026-01-01');
const b = Temporal.PlainDate.from('2026-06-01');
console.log(Temporal.PlainDate.compare(a, b)); // -1 (a قبل از b)
console.log(a.equals(b));                        // false`
        },
        tip: 'Temporal از تاریخ‌های میلادی (ISO 8601) به‌عنوان پیش‌فرض استفاده می‌کند و تقویم‌های دیگر مثل اسلامی را هم پشتیبانی می‌کند.'
    },
    {
        id: 'js-l199',
        num: '199',
        title: 'Temporal Duration',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal.Duration یک بازهٔ زمانی مثل «۳ روز و ۴ ساعت» را نشان می‌دهد. Duration به تاریخ خاصی وصل نیست و می‌توان آن را به انواع Temporal افزود یا از آن کم کرد. مقدارها می‌توانند منفی باشند.',
        points: [
            'با new Temporal.Duration(years, months, weeks, days, hours, minutes, seconds, ...) ساخته می‌شود.',
            'Temporal.Duration.from({ days: 3, hours: 4 }) روش خواناتر ساخت است.',
            'ویژگی‌ها: years، months، weeks، days، hours، minutes، seconds، milliseconds، microseconds و nanoseconds.',
            'total(unit) کل مدت را برحسب یک واحد می‌دهد؛ مثلاً total({ unit: \'hours\' }).',
            'add() و subtract() دو Duration را ترکیب می‌کنند و with() یک جزء را تغییر می‌دهد.'
        ],
        code: {
            caption: 'کار با Duration',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const d = Temporal.Duration.from({ days: 3, hours: 4 });
console.log(d.days);    // 3
console.log(d.hours);   // 4
console.log(d.total({ unit: 'hours' })); // 76

const longer = d.add({ hours: 2 });
console.log(longer.hours);  // 6

const neg = d.negated();
console.log(neg.days);      // -3

const date = Temporal.PlainDate.from('2026-12-26');
console.log(date.add(d).toString());        // 2026-12-29
console.log(date.subtract({ weeks: 1 }).toString()); // 2026-12-19`
        }
    },
    {
        id: 'js-l200',
        num: '200',
        title: 'Temporal Instant',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal.Instant یک لحظهٔ مطلق و دقیق در زمان است، مستقل از هر منطقهٔ زمانی؛ مثل timestamp ولی با دقت نانوثانیه. Instant برای ثبت رویدادها و ذخیرهٔ زمان در سرور مناسب است.',
        points: [
            'Temporal.Now.instant() لحظهٔ فعلی را می‌دهد.',
            'Temporal.Instant.from(\'2026-12-26T10:00:00Z\') از رشتهٔ ISO با Z می‌سازد.',
            'epochMilliseconds و epochNanoseconds فاصله از Epoch (۱۹۷۰) را می‌دهند.',
            'toZonedDateTimeISO(zone) آن را با منطقهٔ زمانی تبدیل می‌کند.',
            'fromEpochMilliseconds(ms) معادل مستقیم new Date(ms) است.'
        ],
        code: {
            caption: 'کار با Instant',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const now = Temporal.Now.instant();
console.log(now.epochMilliseconds);   // مثلاً 1798...
console.log(now.toString());          // مثلاً 2026-12-26T07:00:00.123Z

const i = Temporal.Instant.from('2026-12-26T10:00:00Z');
const inTehran = i.toZonedDateTimeISO('Asia/Tehran');
console.log(inTehran.toString());     // 2026-12-26T13:30:00+03:30[Asia/Tehran]
console.log(inTehran.hour);           // 13

const fromMs = Temporal.Instant.fromEpochMilliseconds(0);
console.log(fromMs.toString());       // 1970-01-01T00:00:00Z`
        },
        tip: 'همیشه زمان رویدادها را به‌صورت Instant (UTC) ذخیره کنید و فقط هنگام نمایش به منطقهٔ زمانی کاربر تبدیل کنید.'
    },
    {
        id: 'js-l201',
        num: '201',
        title: 'Temporal PlainDateTime',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal.PlainDateTime تاریخ و ساعت را بدون منطقهٔ زمانی نگه می‌دارد. مناسب زمانی است که ساعت «دیواری» مهم است ولی منطقهٔ زمانی مشخص نیست؛ مثل زمان ثبت‌شده در فرم یا یک قرار ملاقات که بعداً منطقهٔ آن مشخص می‌شود.',
        points: [
            'با Temporal.PlainDateTime.from(\'2026-12-26T14:30\') یا از اجزا ساخته می‌شود.',
            'ویژگی‌ها: year، month، day، hour، minute، second و millisecond.',
            'with() یک یا چند جزء را تغییر می‌دهد و شیء جدید می‌دهد.',
            'toZonedDateTime(zone) آن را با یک منطقهٔ زمانی کامل می‌کند.',
            'toPlainDate() و toPlainTime() فقط بخش تاریخ یا ساعت را برمی‌گردانند.'
        ],
        code: {
            caption: 'کار با PlainDateTime',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const dt = Temporal.PlainDateTime.from('2026-12-26T14:30');
console.log(dt.year, dt.month, dt.day);  // 2026 12 26
console.log(dt.hour, dt.minute);         // 14 30

const changed = dt.with({ hour: 9, minute: 0 });
console.log(changed.toString());         // 2026-12-26T09:00:00

const inZone = dt.toZonedDateTime('Asia/Tehran');
console.log(inZone.toString());  // 2026-12-26T14:30:00+03:30[Asia/Tehran]

console.log(dt.toPlainDate().toString()); // 2026-12-26
console.log(dt.toPlainTime().toString()); // 14:30:00`
        }
    },
    {
        id: 'js-l202',
        num: '202',
        title: 'Temporal PlainDate',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal.PlainDate فقط تاریخ (سال، ماه، روز) را نگه می‌دارد بدون ساعت و منطقهٔ زمانی. مناسب تاریخ تولد، سررسید و اعتبار قرارداد است. گاهی روز هفته و شمارهٔ هفته را هم می‌دهد.',
        points: [
            'با Temporal.PlainDate.from(\'2026-12-26\') یا از اجزا ساخته می‌شود.',
            'dayOfWeek (۱ برای دوشنبه تا ۷ برای یکشنبه) و dayOfYear را می‌دهد.',
            'add() و subtract() برای محاسبهٔ تاریخ‌های دیگر.',
            'until() و since() اختلاف را به‌صورت Duration برمی‌گردانند.',
            'برای گرفتن تعداد کل روزها، largestUnit را days بگذارید و مقدار days را بخوانید.'
        ],
        code: {
            caption: 'کار با PlainDate',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const date = Temporal.PlainDate.from('2026-12-26');
console.log(date.year, date.month, date.day);
console.log(date.dayOfWeek);   // 6 (شنبه)
console.log(date.dayOfYear);   // 360

const newYear = date.add({ days: 6 });
console.log(newYear.toString()); // 2027-01-01

console.log(date.until(newYear, { largestUnit: 'days' }).days); // 6
console.log(newYear.since(date).toString()); // P6D

const age = Temporal.PlainDate.from('2000-05-10')
    .until(Temporal.Now.plainDateISO(), { largestUnit: 'years' });
console.log(age.years, age.months);`
        }
    },
    {
        id: 'js-l203',
        num: '203',
        title: 'Temporal PlainYearMonth',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal.PlainYearMonth فقط سال و ماه را نگه می‌دارد؛ مثل «دسامبر ۲۰۲۶». برای گزارش ماهانه، فاکتورها و فیلترهای ماه مناسب است و می‌توان از آن یک روز خاص ساخت.',
        points: [
            'با Temporal.PlainYearMonth.from(\'2026-12\') ساخته می‌شود.',
            'ویژگی‌ها: year، month و daysInMonth (تعداد روز ماه).',
            'toPlainDate({ day }) یک تاریخ کامل از آن می‌سازد.',
            'add() و subtract() ماه‌ها یا سال‌ها را جابه‌جا می‌کنند.',
            'until() و since() اختلاف ماه/سال را می‌دهند.'
        ],
        code: {
            caption: 'کار با PlainYearMonth',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const ym = Temporal.PlainYearMonth.from('2026-12');
console.log(ym.year, ym.month);  // 2026 12
console.log(ym.daysInMonth);     // 31

const first = ym.toPlainDate({ day: 1 });
const last = ym.toPlainDate({ day: ym.daysInMonth });
console.log(first.toString(), last.toString()); // 2026-12-01 2026-12-31

const next = ym.add({ months: 1 });
console.log(next.toString());    // 2027-01

console.log(ym.until(next).months); // 1`
        }
    },
    {
        id: 'js-l204',
        num: '204',
        title: 'Temporal PlainMonthDay',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal.PlainMonthDay فقط ماه و روز را نگه می‌دارد؛ مثل «۲۶ دسامبر». مناسب تاریخ‌های تکرارشوندهٔ سالانه مثل روز تولد و سالگرد است.',
        points: [
            'با Temporal.PlainMonthDay.from(\'12-26\') ساخته می‌شود.',
            'ویژگی‌ها: monthCode (مثل M12) و day.',
            'toPlainDate({ year }) یک تاریخ کامل با سال دلخواه می‌سازد.',
            'parse رشته‌های --12-26 و 12-26 پشتیبانی می‌شود.',
            'برای تقویم‌های غیر از ISO می‌توان calendarId را مشخص کرد.'
        ],
        code: {
            caption: 'کار با PlainMonthDay',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const md = Temporal.PlainMonthDay.from('12-26');
console.log(md.monthCode, md.day);  // M12 26

const thisYear = md.toPlainDate({ year: 2026 });
console.log(thisYear.toString()); // 2026-12-26

const leap = Temporal.PlainMonthDay.from('02-29');
console.log(leap.toPlainDate({ year: 2028 }).toString()); // 2028-02-29`
        }
    },
    {
        id: 'js-l205',
        num: '205',
        title: 'Temporal PlainTime',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal.PlainTime فقط ساعت روز را نگه می‌دارد: ساعت، دقیقه، ثانیه و بخش کسری. برای ساعت باز شدن فروشگاه یا زمان شروع برنامهٔ روزانه مناسب است و با PlainDate ترکیب می‌شود تا PlainDateTime ساخته شود.',
        points: [
            'با Temporal.PlainTime.from(\'14:30:00\') ساخته می‌شود.',
            'ویژگی‌ها: hour، minute، second، millisecond و microsecond.',
            'round() ساعت را به واحد دلخواه گرد می‌کند.',
            'plainDate.toPlainDateTime(time) تاریخ و ساعت را ترکیب می‌کند.',
            'add() و until() روی ساعت کار می‌کنند و اگر از ۲۴ ساعت بگذرند، wrap می‌شود.'
        ],
        code: {
            caption: 'کار با PlainTime',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const t = Temporal.PlainTime.from('14:30:15');
console.log(t.hour, t.minute, t.second);  // 14 30 15
console.log(t.round({ smallestUnit: 'minute' }).toString()); // 14:30:00

const date = Temporal.PlainDate.from('2026-12-26');
const dt = date.toPlainDateTime(t);
console.log(dt.toString());   // 2026-12-26T14:30:15

console.log(t.add({ hours: 10 }).toString());  // 00:30:15 (wrap)`
        }
    },
    {
        id: 'js-l206',
        num: '206',
        title: 'Temporal ZonedDate',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal.ZonedDateTime تاریخ و ساعت را به‌همراه یک منطقهٔ زمانی IANA کامل نگه می‌دارد و به‌درستی با ساعت تابستانی/زمستانی و کبیسه رفتار می‌کند. برای نمایش زمان محلی کاربر بهترین انتخاب است.',
        points: [
            'منطقهٔ زمانی با نام IANA مثل Asia/Tehran یا Europe/Paris مشخص می‌شود.',
            'Temporal.Now.zonedDateTimeISO(zone) زمان فعلی در آن منطقه را می‌دهد.',
            'Temporal.ZonedDateTime.from(\'2026-06-21T10:00[Asia/Tehran]\') از رشتهٔ کامل می‌سازد.',
            'withTimeZone(zone) همان لحظه را در منطقهٔ دیگری نشان می‌دهد.',
            'hour را به‌صورت محلی می‌دهد و با تغییر DST خودکار تنظیم می‌شود.'
        ],
        code: {
            caption: 'کار با ZonedDateTime',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const tehran = Temporal.Now.zonedDateTimeISO('Asia/Tehran');
console.log(tehran.toString());
// مثلاً 2026-12-26T11:00:00+03:30[Asia/Tehran]
console.log(tehran.hour);        // 11
console.log(tehran.timeZoneId);  // Asia/Tehran

const paris = tehran.withTimeZone('Europe/Paris');
console.log(paris.toString());
// 2026-12-26T08:30:00+01:00[Europe/Paris]

const meeting = Temporal.ZonedDateTime.from(
    '2026-06-21T10:00:00[Asia/Tehran]'
);
console.log(meeting.toInstant().epochMilliseconds);`
        },
        tip: 'نام منطقهٔ زمانی را از کاربر بگیرید (Intl.supportedValuesOf(\'timeZone\')) و هرگز از اختلاف ثابت مثل +03:30 استفاده نکنید.'
    },
    {
        id: 'js-l207',
        num: '207',
        title: 'Temporal Now',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal.Now مجموعهٔ توابعی است که زمان فعلی سیستم را به انواع مختلف Temporal تبدیل می‌کند. بسته به نیاز می‌توان لحظهٔ مطلق، تاریخ محلی یا زمان با منطقهٔ زمانی گرفت.',
        points: [
            'Temporal.Now.instant() لحظهٔ مطلق فعلی (UTC) را می‌دهد.',
            'Temporal.Now.plainDateTimeISO() تاریخ و ساعت محلی سیستم را می‌دهد.',
            'Temporal.Now.plainDateISO() فقط تاریخ محلی امروز را می‌دهد.',
            'Temporal.Now.zonedDateTimeISO() زمان فعلی با منطقهٔ زمانی سیستم را می‌دهد.',
            'توابع تاریخ و ساعت محلی می‌توانند منطقهٔ زمانی اختیاری بگیرند؛ مثلاً Temporal.Now.zonedDateTimeISO(\'UTC\').'
        ],
        table: {
            headers: ['تابع', 'خروجی'],
            rows: [
                ['instant()', 'Temporal.Instant'],
                ['zonedDateTimeISO(zone)', 'ZonedDateTime'],
                ['plainDateTimeISO(zone)', 'PlainDateTime'],
                ['plainDateISO(zone)', 'PlainDate'],
                ['plainTimeISO(zone)', 'PlainTime'],
                ['timeZoneId()', 'نام منطقهٔ زمانی سیستم']
            ]
        },
        code: {
            caption: 'زمان فعلی با Temporal.Now',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

console.log(Temporal.Now.instant().toString());
console.log(Temporal.Now.plainDateISO().toString());     // 2026-12-26
console.log(Temporal.Now.plainTimeISO().toString());     // مثلاً 11:00:00.123
console.log(Temporal.Now.timeZoneId());                  // مثلاً Asia/Tehran

const inTokyo = Temporal.Now.zonedDateTimeISO('Asia/Tokyo');
console.log(inTokyo.hour);`
        }
    },
    {
        id: 'js-l208',
        num: '208',
        title: 'Temporal Arithmetic',
        group: 'JavaScript Advanced: Temporal',
        summary: 'محاسبات تاریخ در Temporal با add()، subtract() و with() انجام می‌شود و همیشه نتیجه یک شیء جدید است. رفتار محاسبات با گزینهٔ overflow قابل کنترل است: چه اتفاقی بیفتد اگر نتیجه تاریخ نامعتبر باشد.',
        points: [
            'add({ days: 1 }) و subtract({ weeks: 2 }) یک Duration یا آبجکت مشابه اضافه/کم می‌کنند.',
            'with({ day: 1 }) یک جزء را تغییر می‌دهد؛ رفتار پیش‌فرض overflow مقدار constrain دارد.',
            'با constrain روز ۳۱ در ماه ۳۰روزه به آخرین روز ماه محدود می‌شود.',
            'با reject در تاریخ نامعتبر خطای RangeError گرفته می‌شود.',
            'افزودن یک ماه به ۳۱ ژانویه با constrain نتیجهٔ ۲۸ فوریه می‌دهد.'
        ],
        code: {
            caption: 'محاسبه با add، subtract و with',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const d = Temporal.PlainDate.from('2026-01-31');

console.log(d.add({ months: 1 }).toString());
// 2026-02-28 (constrain)

try {
    d.add({ months: 1 }, { overflow: 'reject' });
} catch (e) {
    console.log(e.name);  // RangeError
}

const changed = d.with({ day: 15 });
console.log(changed.toString());  // 2026-01-15

const earlier = d.subtract({ days: 31 });
console.log(earlier.toString());  // 2025-12-31`
        }
    },
    {
        id: 'js-l209',
        num: '209',
        title: 'Temporal Since / Until',
        group: 'JavaScript Advanced: Temporal',
        summary: 'since() و until() اختلاف بین دو زمان را به‌صورت Duration برمی‌گردانند. a.until(b) اختلاف از a تا b را می‌سنجد و a.since(b) اختلاف از b تا a را.',
        points: [
            'a.until(b) اختلاف از a تا b را می‌دهد؛ اگر b بعد از a باشد نتیجه مثبت است.',
            'b.since(a) همان اختلاف مثبت a.until(b) را می‌دهد و a.since(b) منفی آن است.',
            'گزینهٔ largestUnit بزرگ‌ترین واحد نتیجه را تعیین می‌کند.',
            'گزینهٔ smallestUnit دقت محاسبه را تعیین می‌کند.',
            'برای گرفتن تعداد کل روزها، largestUnit را days بگذارید و مقدار days را بخوانید.'
        ],
        code: {
            caption: 'کار با since و until',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const start = Temporal.PlainDate.from('2026-01-01');
const end = Temporal.PlainDate.from('2026-06-01');

const diff = start.until(end, { largestUnit: 'months' });
console.log(diff.toString());  // P5M
console.log(diff.months);      // 5

const days = start.until(end, { largestUnit: 'days' });
console.log(days.days);        // 151

console.log(end.since(start, { largestUnit: 'months' }).months);  // 5
console.log(start.since(end, { largestUnit: 'months' }).months);  // -5`
        }
    },
    {
        id: 'js-l210',
        num: '210',
        title: 'Temporal Compare',
        group: 'JavaScript Advanced: Temporal',
        summary: 'برای مقایسهٔ دو زمان Temporal سه راه اصلی وجود دارد: equals() برای برابری، compare() برای ترتیب و عملگرهای < و > روی epochNano برای Instant. compare همیشه 1-، 0 یا 1 برمی‌گرداند.',
        points: [
            'a.equals(b) فقط وقتی true است که هر دو یک مقدار داشته باشند.',
            'Temporal.PlainDate.compare(a, b) برای 1- کوچک‌تر، 0 برابر و 1 بزرگ‌تر می‌دهد.',
            'Instant با epochNanoseconds قابل مقایسهٔ عددی است.',
            'ZonedDateTime از نظر لحظهٔ مطلق مقایسه می‌شود، نه رشتهٔ نمایش.',
            'دو شیء با تقویم متفاوت قبل از مقایسه باید به یک تقویم تبدیل شوند.'
        ],
        code: {
            caption: 'مقایسهٔ تاریخ‌ها',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const a = Temporal.PlainDate.from('2026-01-01');
const b = Temporal.PlainDate.from('2026-06-01');
const c = Temporal.PlainDate.from('2026-01-01');

console.log(a.equals(c));                        // true
console.log(Temporal.PlainDate.compare(a, b));  // -1
console.log(Temporal.PlainDate.compare(b, a));  // 1
console.log(Temporal.PlainDate.compare(a, c));  // 0

const i1 = Temporal.Instant.from('2026-01-01T00:00:00Z');
const i2 = Temporal.Instant.from('2027-01-01T00:00:00Z');
console.log(i1.epochNanoseconds < i2.epochNanoseconds); // true`
        }
    },
    {
        id: 'js-l211',
        num: '211',
        title: 'Temporal Conversion',
        group: 'JavaScript Advanced: Temporal',
        summary: 'تبدیل بین انواع Temporal با متدهای toPlainDate، toPlainTime، toZonedDateTime و toInstant انجام می‌شود. هر تبدیل که اطلاعات از دست بدهد صریح است و به منطقهٔ زمانی نیاز دارد.',
        points: [
            'ZonedDateTime.toInstant() لحظهٔ مطلق را می‌دهد.',
            'Instant.toZonedDateTimeISO(zone) آن را با منطقهٔ زمانی تبدیل می‌کند.',
            'PlainDateTime.toZonedDateTime(zone) یک زمان محلی را کامل می‌کند.',
            'PlainDateTime.toPlainDate() و toPlainTime() بخش‌های جدا را می‌دهند.',
            'تبدیل از Instant به PlainDate همیشه به منطقهٔ زمانی نیاز دارد.'
        ],
        code: {
            caption: 'تبدیل بین انواع Temporal',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const zdt = Temporal.ZonedDateTime.from('2026-12-26T14:00[Asia/Tehran]');

const instant = zdt.toInstant();
console.log(instant.toString());   // 2026-12-26T10:30:00Z

const back = instant.toZonedDateTimeISO('Asia/Tehran');
console.log(back.toString());

const pdt = zdt.toPlainDateTime();
console.log(pdt.toString());       // 2026-12-26T14:00:00

console.log(zdt.toPlainDate().toString()); // 2026-12-26
console.log(zdt.toPlainTime().toString()); // 14:00:00

const fromPdt = pdt.toZonedDateTime('Asia/Tehran');
console.log(fromPdt.equals(zdt));  // true`
        }
    },
    {
        id: 'js-l212',
        num: '212',
        title: 'Temporal Formats',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal از قالب ISO 8601 برای رشته‌ها استفاده می‌کند: 2026-12-26 برای تاریخ، 14:30 برای ساعت، Z برای UTC و [Asia/Tehran] برای منطقهٔ زمانی. parse سخت‌گیرانه است و برای قالب‌های دیگر باید از Intl.DateTimeFormat استفاده کرد.',
        points: [
            'toString() همیشه قالب ISO 8601 برمی‌گرداند.',
            'toJSON() همان toString را می‌دهد و برای JSON مناسب است.',
            'Instant همیشه به Z ختم می‌شود؛ مثلاً 2026-12-26T10:30:00Z.',
            'ZonedDateTime رشته‌ای با offset و براکت منطقه می‌دهد؛ مثل [Asia/Tehran].',
            'برای نمایش فارسی از Intl.DateTimeFormat با locale fa استفاده کنید.'
        ],
        table: {
            headers: ['نوع', 'نمونهٔ رشته'],
            rows: [
                ['PlainDate', '2026-12-26'],
                ['PlainTime', '14:30:00'],
                ['PlainDateTime', '2026-12-26T14:30:00'],
                ['Instant', '2026-12-26T10:30:00Z'],
                ['ZonedDateTime', '2026-12-26T14:00:00+03:30[Asia/Tehran]'],
                ['PlainYearMonth', '2026-12'],
                ['PlainMonthDay', '12-26'],
                ['Duration', 'P1Y2M3DT4H']
            ]
        },
        code: {
            caption: 'قالب‌های رشته‌ای Temporal',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const zdt = Temporal.ZonedDateTime.from('2026-12-26T14:00[Asia/Tehran]');
console.log(zdt.toString());
console.log(zdt.toJSON());

const md = Temporal.PlainMonthDay.from('12-26');
console.log(md.toString());     // 12-26

const fmt = new Intl.DateTimeFormat('fa-IR', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Asia/Tehran'
});
console.log(fmt.format(zdt.toInstant().epochMilliseconds));`
        }
    },
    {
        id: 'js-l213',
        num: '213',
        title: 'Temporal Mistakes',
        group: 'JavaScript Advanced: Temporal',
        summary: 'کار با Temporal ساده‌تر از Date است اما اشتباه‌های رایجی دارد: فراموش کردن منطقهٔ زمانی، مقایسهٔ رشته‌ها، سنجیدن برابری با === و انتظار پشتیبانی بومی در همهٔ مرورگرها.',
        points: [
            'تبدیل Instant به PlainDate بدون منطقهٔ زمانی ممکن نیست؛ حتماً zone بدهید.',
            'دو شیء Temporal را با === مقایسه نکنید؛ از equals() استفاده کنید.',
            'اشیاء Temporal تغییرناپذیرند؛ add() شیء اصلی را تغییر نمی‌دهد.',
            'ممکن است Temporal در همهٔ مرورگرها یا نسخه‌های قدیمی بومی نباشد؛ در صورت نیاز polyfill را فراموش نکنید.',
            'ماه‌ها از ۱ شروع می‌شوند، نه از ۰ مثل Date.'
        ],
        code: {
            caption: 'اشتباه‌های رایج',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const a = Temporal.PlainDate.from('2026-01-01');
const b = Temporal.PlainDate.from('2026-01-01');

// اشتباه: دو شیء جدا هستند
console.log(a === b);     // false
// درست:
console.log(a.equals(b)); // true

// اشتباه: انتظار تغییر شیء
a.add({ days: 1 });
console.log(a.toString()); // 2026-01-01 (تغییر نکرد)

// درست:
const tomorrow = a.add({ days: 1 });
console.log(tomorrow.toString()); // 2026-01-02`
        }
    },
    {
        id: 'js-l214',
        num: '214',
        title: 'Temporal Migrate',
        group: 'JavaScript Advanced: Temporal',
        summary: 'مهاجرت از Date به Temporal مرحله‌ای انجام می‌شود: اول polyfill اضافه شود، بعد هر new Date() با نوع مناسب Temporal جایگزین شود. جدول تناظر متدها این کار را ساده می‌کند.',
        points: [
            'new Date() معادل Temporal.Now.zonedDateTimeISO() یا Temporal.Now.instant() است.',
            'getTime() معادل instant.epochMilliseconds است.',
            'toISOString() معادل toString() روی Instant است.',
            'setDate/setMonth در Temporal معادل with() یا add() دارند.',
            'هر جای کد که Date به JSON می‌رود با toJSON() سازگار است.'
        ],
        table: {
            headers: ['Date', 'Temporal'],
            rows: [
                ['new Date()', 'Temporal.Now.instant()'],
                ['new Date(ms)', 'Temporal.Instant.fromEpochMilliseconds(ms)'],
                ['date.getTime()', 'instant.epochMilliseconds'],
                ['date.getFullYear()', 'plainDate.year'],
                ['date.getMonth() + 1', 'plainDate.month'],
                ['date.setDate(d.getDate() + n)', 'plainDate.add({ days: n })'],
                ['date.toISOString()', 'instant.toString()']
            ]
        },
        code: {
            caption: 'مهاجرت یک تابع از Date به Temporal',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

// قبل
function nextWeekOld() {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().slice(0, 10);
}

// بعد
function nextWeek() {
    return Temporal.Now.plainDateISO()
        .add({ days: 7 })
        .toString();
}

console.log(nextWeek()); // مثلاً 2027-01-02`
        }
    },
    {
        id: 'js-l215',
        num: '215',
        title: 'Temporal Standards',
        group: 'JavaScript Advanced: Temporal',
        summary: 'Temporal یک پیشنهاد (proposal) در TC39 است و در مسیر استانداردسازی قرار دارد. این درس وضعیت آن، مرحلهٔ فعلی، پشتیبانی مرورگرها و رابطهٔ آن با ISO 8601 و تقویم‌ها را بررسی می‌کند.',
        points: [
            'Temporal پیشنهادی در TC39 است و وضعیت آن را در GitHub tc39/proposal-temporal دنبال کنید.',
            'پشتیبانی بومی بین مرورگرها و نسخه‌ها متفاوت است؛ پیش از استفاده جدول پشتیبانی را بررسی کنید و در صورت نیاز polyfill را بارگذاری کنید.',
            'polyfill رسمی @js-temporal/polyfill رفتار مشابه نسخهٔ نهایی را می‌دهد.',
            'قالب رشته‌ها بر پایهٔ ISO 8601 و نام منطقه‌های زمانی از IANA Time Zone Database است.',
            'تقویم‌های متعدد (ISO 8601، اسلامی، عبری و...) با calendarId پشتیبانی می‌شوند.'
        ],
        code: {
            caption: 'بررسی پشتیبانی Temporal',
            lang: 'javascript',
            source: `if (typeof Temporal === 'undefined') {
    console.log('Temporal بومی موجود نیست؛ از polyfill استفاده کنید.');
} else {
    console.log('Temporal بومی پشتیبانی می‌شود.');
    console.log(Temporal.Now.plainDateISO().toString());
}`
        },
        tip: 'قبل از تصمیم برای استفاده در پروژهٔ واقعی، جدول پشتیبانی را در MDN یا caniuse بررسی کنید.'
    },
    {
        id: 'js-l216',
        num: '216',
        title: 'Temporal Reference',
        group: 'JavaScript Advanced: Temporal',
        summary: 'این درس مرجع سریع Temporal است: انواع، متدهای ساخت، محاسبات، مقایسه و تبدیل. برای کارهای روزمره همین جدول‌ها کافی است.',
        points: [
            'انواع اصلی: Instant، ZonedDateTime، PlainDateTime، PlainDate، PlainTime، PlainYearMonth، PlainMonthDay و Duration.',
            'ساخت با from()، اجزا و Temporal.Now؛ محاسبه با add، subtract و with.',
            'اختلاف با until و since؛ مقایسه با equals و compare.',
            'تبدیل با toPlainDate، toPlainTime، toZonedDateTime و toInstant.',
            'رشته‌ها ISO 8601 هستند و برای قالب فارسی از Intl.DateTimeFormat استفاده کنید.'
        ],
        table: {
            headers: ['کار', 'نمونه'],
            rows: [
                ['الان', 'Temporal.Now.plainDateISO()'],
                ['از رشته', 'Temporal.PlainDate.from(\'2026-12-26\')'],
                ['افزودن روز', 'date.add({ days: 7 })'],
                ['تغییر جزء', 'date.with({ day: 1 })'],
                ['اختلاف', 'a.until(b).days'],
                ['مقایسه', 'Temporal.PlainDate.compare(a, b)'],
                ['تبدیل', 'zdt.toInstant()'],
                ['رشته', 'date.toString()']
            ]
        },
        code: {
            caption: 'مرجع سریع Temporal',
            lang: 'javascript',
            source: `import { Temporal } from '@js-temporal/polyfill';

const today = Temporal.Now.plainDateISO();
const deadline = Temporal.PlainDate.from('2027-03-20');

console.log(today.toString());
console.log(today.add({ months: 1 }).toString());
console.log(today.with({ day: 1 }).toString());
console.log(today.until(deadline, { largestUnit: 'days' }).days);
console.log(Temporal.PlainDate.compare(today, deadline)); // -1
console.log(Temporal.PlainTime.from('00:00').toString());
console.log(today.toPlainDateTime(Temporal.PlainTime.from('08:30')).toString());`
        }
    }
);
