// --- 1. تهيئة الرسم البياني ---
var chartDom = document.getElementById('tree-container');
var myChart = echarts.init(chartDom);
var option;

// --- 2. دالة مساعدة لتنسيق النصوص الطويلة ---
// وظيفتها: منع تداخل الكلام عن طريق تقسيم الجمل الطويلة إلى عدة أسطر
function wrapText(text) {
    const limit = 35; // أقصى عدد أحرف في السطر الواحد
    if (text.length > limit) {
        const words = text.split(' ');
        let line = '';
        let result = '';
        for (let i = 0; i < words.length; i++) {
            if ((line + words[i]).length > limit) {
                result += line + '\n';
                line = '';
            }
            line += words[i] + ' ';
        }
        return result + line;
    }
    return text;
}

// --- 3. بيانات المنهج كاملة (The Data) ---
const treeData = {
    name: "اقتصاديات\nالخدمة العامة",
    symbolSize: 40,
    // اللون الأحمر للجذر
    itemStyle: { color: '#e11d48', shadowBlur: 20, shadowColor: '#e11d48' },
    label: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
    children: [
        {
            name: "1. الإطار المفاهيمي",
            itemStyle: { color: '#3b82f6' }, // أزرق
            collapsed: false, // مفتوح افتراضياً
            children: [
                {
                    name: "المرافق العامة",
                    children: [
                        { name: wrapText("التعريف: نشاط حكومي لإشباع حاجات المجتمع بانتظام واطراد") },
                        { name: wrapText("الاتجاهات: مدرسة المرفق (النشاط) vs مدرسة المشروع (المنظمة)") },
                        { 
                            name: "الأنواع",
                            children: [
                                { name: wrapText("إدارية (تنظيمية): أمن/قضاء - لا تهدف للربح - تمول من الضرائب") },
                                { name: wrapText("اقتصادية: كهرباء/مياه - تهدف للربح - ميزانية مستقلة - قابلة للاستبعاد") }
                            ]
                        }
                    ]
                },
                {
                    name: "المشروعات العامة",
                    children: [
                        { name: wrapText("التعريف: وحدة اقتصادية تملكها الدولة (كلياً أو جزئياً)") },
                        { name: wrapText("السمات: شخصية مستقلة - تدار بأسس تجارية - تنافس القطاع الخاص") }
                    ]
                }
            ]
        },
        {
            name: "2. المنتجات العامة",
            itemStyle: { color: '#10b981' }, // أخضر
            collapsed: true, // مغلق لتوفير المساحة
            children: [
                { name: wrapText("المفهوم: سلع يفشل السوق في توفيرها كلياً أو جزئياً") },
                {
                    name: "الخصائص الجوهرية",
                    children: [
                        { name: wrapText("الآثار الخارجية: منافع أو تكاليف تعود على المجتمع لا يعكسها السعر") },
                        { name: wrapText("عدم الاستبعاد: استحالة منع المستفيدين (مثل الدفاع)") },
                        { name: wrapText("عدم التنافس: استهلاك الفرد لا ينقص حصة الآخرين") }
                    ]
                },
                {
                    name: "التصنيف",
                    children: [
                        { name: wrapText("اجتماعية (عامة بحتة): لا استبعاد + لا تنافس (مثل الأمن)") },
                        { name: wrapText("جديرة بالإشباع (شبه عامة): تخضع للاستبعاد (مثل التعليم)") }
                    ]
                }
            ]
        },
        {
            name: "3. هيكل الصناعة",
            itemStyle: { color: '#f59e0b' }, // برتقالي
            collapsed: true,
            children: [
                { name: wrapText("الاحتكار الطبيعي: وجود منتج واحد أكثر كفاءة من المنافسة") },
                { name: wrapText("تزايد غلة الحجم: زيادة الإنتاج تؤدي لانخفاض التكلفة المتوسطة") },
                { name: wrapText("كثافة رأس المال: تتطلب استثمارات ضخمة وعائد طويل الأجل") },
                { name: wrapText("الطاقة الفائضة: ضرورة التصميم لتغطية أوقات الذروة") }
            ]
        },
        {
            name: "4. سياسات التسعير (هام)",
            itemStyle: { color: '#8b5cf6' }, // بنفسجي
            collapsed: true,
            children: [
                {
                    name: "أهداف التسعير",
                    children: [
                        { name: "الكفاءة الاقتصادية" },
                        { name: "العدالة الاجتماعية" },
                        { name: "توفير الموارد المالية" },
                        { name: "ترشيد الاستهلاك" }
                    ]
                },
                {
                    name: "طرق التسعير الخمسة",
                    children: [
                        { 
                            name: "1. أقصى ربح (MC=MR)",
                            children: [
                                { name: "نادر الاستخدام في القطاع العام" },
                                { name: "يؤدي لرفع السعر وتقليل الكمية (فقدان رفاهية)" }
                            ]
                        },
                        { 
                            name: "2. سعر التعادل (P=AC)",
                            children: [
                                { name: "السعر = التكلفة المتوسطة" },
                                { name: "يغطي التكاليف بالكامل ولا يحتاج دعم" },
                                { name: "عيوبه: لا يحقق الكفاءة المثلى" }
                            ]
                        },
                        { 
                            name: "3. التسعير الحدي (P=MC)",
                            itemStyle: { color: '#22c55e' }, // لون أخضر مميز للأمثل
                            children: [
                                { name: "هو السعر الأمثل لتحقيق الكفاءة الاقتصادية" },
                                { name: "المشكلة: يسبب خسائر مالية في حالة تناقص التكاليف" },
                                { name: "الحل: تغطية الخسائر من الضرائب أو التسعير المزدوج" }
                            ]
                        },
                        { name: wrapText("4. التسعير المزدوج: (شق ثابت للتكاليف الثابتة + شق متغير للاستهلاك)") },
                        { name: wrapText("5. التمييز السعري: (أسعار مختلفة لشرائح مختلفة لزيادة الرفاهية)") }
                    ]
                }
            ]
        },
        {
            name: "5. الإدارة والرقابة",
            itemStyle: { color: '#ec4899' }, // وردي
            collapsed: true,
            children: [
                {
                    name: "مشاكل الرقابة",
                    children: [
                        { name: wrapText("تضارب الأدوار بين الوزارة والإدارة") },
                        { name: wrapText("التدخل السياسي في القرارات التنفيذية") }
                    ]
                },
                {
                    name: "تحديات الكوادر",
                    children: [
                        { name: wrapText("أزمة الاختيار: الاعتماد على الثقة الشخصية لا الكفاءة") },
                        { name: wrapText("ضعف الحوافز: الرواتب أقل من القطاع الخاص") },
                        { name: wrapText("الحاجة لتأهيل قيادات وطنية") }
                    ]
                }
            ]
        }
    ]
};

// --- 4. إعدادات الرسم (ECharts Option) ---
option = {
    tooltip: {
        trigger: 'item',
        triggerOn: 'mousemove',
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        borderColor: '#38bdf8',
        textStyle: { color: '#fff', fontFamily: 'Tajawal' }
    },
    series: [
        {
            type: 'tree',
            data: [treeData],

            // الاتجاه من اليمين لليسار (الحل السحري للتداخل)
            orient: 'RL',
            
            top: '5%',
            bottom: '5%',
            left: '5%',
            right: '15%',

            symbol: 'circle',
            symbolSize: 15,

            // تفعيل الزوم والتحريك
            roam: true,
            
            // حالة الفتح الأولي
            initialTreeDepth: 1,

            // إعدادات النصوص
            label: {
                position: 'top',
                verticalAlign: 'middle',
                align: 'center',
                fontSize: 16,
                color: '#e2e8f0',
                fontFamily: 'Tajawal',
                fontWeight: 'bold',
                backgroundColor: 'rgba(0,0,0,0.5)',
                padding: [5, 10],
                borderRadius: 5
            },

            leaves: {
                label: {
                    position: 'left', // النص النهائي يظهر على اليسار
                    verticalAlign: 'middle',
                    align: 'right',
                    fontSize: 14,
                    color: '#94a3b8',
                    backgroundColor: 'transparent'
                }
            },

            // شكل الخطوط
            lineStyle: {
                color: '#475569',
                width: 1.5,
                curveness: 0.5
            },

            // الأنيميشن
            expandAndCollapse: true,
            animationDuration: 550,
            animationDurationUpdate: 750
        }
    ]
};

// تشغيل الرسم
myChart.setOption(option);

// ضبط الحجم عند تغيير حجم الشاشة
window.addEventListener('resize', function() {
    myChart.resize();
});