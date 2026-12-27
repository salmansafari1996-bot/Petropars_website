/* Petro Pars customer assistant — client-side, closed knowledge base.
   No prices/payment/ISO claims. Unknown topics hand off to WhatsApp/Telegram. */
(function(){
"use strict";
var WA="https://wa.me/989029090743", TG="https://t.me/EhsanRaptorbot";
var SPEC={
 SN150:{v:"6–7.5",vi:"115–125",f:"180–185",p:"−3",c:"1.5–2.5",d:"0.780–0.880"},
 SN180:{v:"6–7.5",vi:"120–130",f:"190–200",p:"−3",c:"1.5–2.5",d:"0.780–0.880"},
 SN350:{v:"8–8.5",vi:"115–125",f:"205–210",p:"−3",c:"2–2.5",d:"0.790–0.890"},
 SN500:{v:"8.4–8.9",vi:"120–130",f:"215–225",p:"−3",c:"1.5–2.5",d:"0.880–0.890"}};
var APP={
 fa:{SN150:"روغن هیدرولیک، روغن نساجی و روان‌کارهای صنعتی سبک",SN180:"روغن موتورهای سبک",SN350:"روغن موتور متوسط و روغن دنده سبک/متوسط",SN500:"روغن موتور سنگین، روغن دنده سنگین، صنعتی سنگین و دریایی"},
 en:{SN150:"hydraulic oils, textile oils and light industrial lubricants",SN180:"light engine oils",SN350:"medium engine oils and light/medium gear oils",SN500:"heavy-duty engine oils, heavy gear oils, heavy industrial and marine lubricants"},
 ar:{SN150:"الزيوت الهيدروليكية وزيوت النسيج والزيوت الصناعية الخفيفة",SN180:"زيوت المحركات الخفيفة",SN350:"زيوت المحركات المتوسطة وزيوت التروس الخفيفة/المتوسطة",SN500:"زيوت المحركات الثقيلة وزيوت التروس الثقيلة والصناعية الثقيلة والبحرية"},
 tr:{SN150:"hidrolik yağlar, tekstil yağları ve hafif endüstriyel yağlayıcılar",SN180:"hafif motor yağları",SN350:"orta motor yağları ve hafif/orta dişli yağları",SN500:"ağır hizmet motor yağları, ağır dişli yağları, ağır endüstriyel ve deniz yağlayıcıları"},
 hi:{SN150:"हाइड्रोलिक तेल, टेक्सटाइल तेल और हल्के औद्योगिक स्नेहक",SN180:"हल्के इंजन तेल",SN350:"मध्यम इंजन तेल और हल्के/मध्यम गियर तेल",SN500:"भारी इंजन तेल, भारी गियर तेल, भारी औद्योगिक और समुद्री स्नेहक"}};
var L={
fa:{dir:"rtl",title:"دستیار پترو پارس",sub:"پاسخ‌گوی خودکار مشتریان",ph:"سؤالتان را بنویسید…",send:"ارسال",
 greet:"سلام! به پترو پارس دیاکو صنعت خوش آمدید. تولیدکننده مستقیم روغن پایه بازیافتی (تصفیه دوم) SN150، SN180، SN350 و SN500 در اشتهارد هستیم. درباره گریدها، آنالیز، بسته‌بندی، صادرات یا نمونه بپرسید.",
 chips:["آنالیز SN500","گریدها و کاربردها","حداقل سفارش و ظرفیت","بسته‌بندی","اسناد صادرات","درخواست نمونه","استعلام قیمت","تماس با ما"],
 spec:function(g,s){return "آنالیز آزمایشگاهی "+g+" (روغن پایه بازیافتی، گروه I):\n• ویسکوزیته در ۱۰۰°C: "+s.v+" cSt\n• شاخص ویسکوزیته (VI): "+s.vi+"\n• نقطه اشتعال: "+s.f+" °C\n• نقطه ریزش: "+s.p+" °C\n• رنگ: "+s.c+"\n• چگالی: "+s.d+" g/cm³\nبرای هر محموله COA همان بچ صادر می‌شود."},
 grades:"چهار گرید روغن پایه بازیافتی (تصفیه دوم، گروه I) تولید می‌کنیم:\n• SN150 — "+APP.fa.SN150+"\n• SN180 — "+APP.fa.SN180+"\n• SN350 — "+APP.fa.SN350+"\n• SN500 — "+APP.fa.SN500+"\nبرای آنالیز هر گرید نامش را بنویسید، مثلاً «آنالیز SN350».",
 app:function(g){return g+" برای "+APP.fa[g]+" مناسب است. آنالیز کاملش را هم می‌توانم بفرستم؛ فقط بنویسید «آنالیز "+g+"»."},
 pack:"بسته‌بندی: فله (bulk)، فلکسی‌تانک، IBC هزار لیتری، بشکه ۲۰۰ لیتری و ایزوتانک؛ متناسب با امکانات دریافت شما.",
 moq:"ظرفیت تولید ماهانه ۲٬۰۰۰ تن و حداقل سفارش ۱۰۰ تن است. عرضه فله در بیشتر گمرکات ایران و خاورمیانه انجام می‌شود.",
 dest:"به خاورمیانه، آسیا، آفریقا و دیگر نقاط جهان صادرات داریم؛ از جمله پاکستان، افغانستان، ترکیه، عراق، هند و امارات. مقصدتان را بگویید تا راهنمایی کنم.",
 docs:"اسناد کامل صادرات برای هر محموله آماده می‌شود: COA (آنالیز بچ)، گواهی مبدأ، پکینگ‌لیست و بارنامه (B/L).",
 insp:"بازرسی شخص ثالث SGS و Bureau Veritas به درخواست مشتری انجام می‌شود.",
 customs:"کارهای اظهار و ترخیص گمرکی برای مشتریان انجام می‌شود و عرضه در بیشتر گمرکات ایران و خاورمیانه ممکن است.",
 recycled:"محصول ما روغن پایه بازیافتیِ تصفیه دوم (re-refined) گروه I است، نه روغن ویرجین (بکر). با آنالیز آزمایشگاهی و COA هر محموله عرضه می‌شود.",
 loc:"کارخانه در اشتهارد، ایران است؛ عرضه فله در بیشتر گمرکات ایران و خاورمیانه و صادرات به سراسر جهان.",
 contact:"تماس مستقیم:\n• واتساپ: ‎+98 902 909 0743‎\n• تلگرام: @EhsanRaptorbot\n• ایمیل: salmansafari1996@gmail.com",
 price0:"قیمت نهایی را شرکت بعد از بررسی اعلام می‌کند. برای استعلام سریع، چند سؤال کوتاه می‌پرسم. کدام گرید؟ (SN150 / SN180 / SN350 / SN500)",
 priceQ:"چه مقدار لازم دارید؟ (مثلاً ۱۰۰ تن)",priceD:"مقصد تحویل کجاست؟ (شهر/کشور یا گمرک)",priceP:"بسته‌بندی؟ (فله، فلکسی‌تانک، IBC، بشکه، ایزوتانک)",
 priceDone:function(a){return "درخواست استعلام شما آماده شد:\n• گرید: "+a.grade+"\n• مقدار: "+a.qty+"\n• مقصد: "+a.dest+"\n• بسته‌بندی: "+a.pack+"\nبا دکمه زیر مستقیم در واتساپ یا تلگرام بفرستید؛ قیمت را شرکت اعلام می‌کند."},
 sample0:"برای درخواست نمونه، کدام گرید؟ (SN150 / SN180 / SN350 / SN500)",sampleD:"نمونه به کجا ارسال شود؟ (شهر/کشور)",
 sampleDone:function(a){return "درخواست نمونه آماده شد: "+a.grade+" برای "+a.dest+". با دکمه زیر در واتساپ یا تلگرام بفرستید تا هماهنگ شود."},
 thanks:"خواهش می‌کنم! سؤال دیگری دارید؟",bye:"خداحافظ! برای هر سؤالی در واتساپ و تلگرام در خدمتیم.",
 unknown:"این موضوع را باید همکارانم دقیق جواب دهند تا اشتباهی پیش نیاید. می‌توانید از گزینه‌های زیر انتخاب کنید یا مستقیم در واتساپ/تلگرام بپرسید.",
 wa:"ارسال در واتساپ",tg:"ارسال در تلگرام",human:"گفتگو با انسان"},
en:{dir:"ltr",title:"Petro Pars Assistant",sub:"Automatic customer support",ph:"Type your question…",send:"Send",
 greet:"Hello! Welcome to Petro Pars Diaco Sanat. We are the direct manufacturer of recycled, re-refined base oil SN150, SN180, SN350 and SN500 in Eshtehard, Iran. Ask me about grades, analysis, packaging, export or samples.",
 chips:["SN500 analysis","Grades & applications","MOQ & capacity","Packaging","Export documents","Request a sample","Price inquiry","Contact us"],
 spec:function(g,s){return "Laboratory analysis of "+g+" (recycled base oil, Group I):\n• Viscosity @100°C: "+s.v+" cSt\n• Viscosity Index (VI): "+s.vi+"\n• Flash point: "+s.f+" °C\n• Pour point: "+s.p+" °C\n• Color: "+s.c+"\n• Density: "+s.d+" g/cm³\nA batch COA is issued with every shipment."},
 grades:"We produce four recycled, re-refined Group I base oil grades:\n• SN150 — "+APP.en.SN150+"\n• SN180 — "+APP.en.SN180+"\n• SN350 — "+APP.en.SN350+"\n• SN500 — "+APP.en.SN500+"\nType a grade name for its full analysis, e.g. “SN350 analysis”.",
 app:function(g){return g+" is suited for "+APP.en[g]+". I can also send its full analysis — just type “"+g+" analysis”."},
 pack:"Packaging: bulk, flexitank, 1000-litre IBC, 200-litre drums and ISO tank — matched to your receiving facilities.",
 moq:"Monthly production capacity is 2,000 tons and the minimum order is 100 tons. Bulk supply is available at most customs points in Iran and the Middle East.",
 dest:"We export to the Middle East, Asia, Africa and worldwide — including Pakistan, Afghanistan, Turkey, Iraq, India and the UAE. Tell me your destination and I will guide you.",
 docs:"Full export documents are prepared for every shipment: COA (batch analysis), certificate of origin, packing list and bill of lading (B/L).",
 insp:"Third-party inspection by SGS and Bureau Veritas is available on customer request.",
 customs:"Customs declaration and clearance work is handled for our customers, with bulk supply at most customs points in Iran and the Middle East.",
 recycled:"Our product is recycled, re-refined (second-refinement) Group I base oil — not virgin base oil. It is supplied with laboratory analysis and a COA for every shipment.",
 loc:"Our factory is in Eshtehard, Iran, with bulk supply at most Iranian and Middle East customs points and export worldwide.",
 contact:"Direct contact:\n• WhatsApp: +98 902 909 0743\n• Telegram: @EhsanRaptorbot\n• Email: salmansafari1996@gmail.com",
 price0:"The final price is given by the company after review. For a fast inquiry I will ask a few short questions. Which grade? (SN150 / SN180 / SN350 / SN500)",
 priceQ:"What quantity do you need? (e.g. 100 tons)",priceD:"Where is the delivery destination? (city/country or customs point)",priceP:"Packaging? (bulk, flexitank, IBC, drums, ISO tank)",
 priceDone:function(a){return "Your price inquiry is ready:\n• Grade: "+a.grade+"\n• Quantity: "+a.qty+"\n• Destination: "+a.dest+"\n• Packaging: "+a.pack+"\nSend it directly via WhatsApp or Telegram below; the company will reply with the price."},
 sample0:"For a sample request, which grade? (SN150 / SN180 / SN350 / SN500)",sampleD:"Where should the sample be sent? (city/country)",
 sampleDone:function(a){return "Sample request ready: "+a.grade+" to "+a.dest+". Send it via WhatsApp or Telegram below and we will arrange it."},
 thanks:"You are welcome! Anything else?",bye:"Goodbye! We are on WhatsApp and Telegram for any question.",
 unknown:"Our team should answer that precisely so nothing is wrong. Please pick an option below or ask directly on WhatsApp/Telegram.",
 wa:"Send on WhatsApp",tg:"Send on Telegram",human:"Talk to a human"},
ar:{dir:"rtl",title:"مساعد بترو بارس",sub:"دعم آلي للعملاء",ph:"اكتب سؤالك…",send:"إرسال",
 greet:"مرحباً! أهلاً بكم في بترو بارس دياكو صنعت. نحن المصنّع المباشر لزيت الأساس المعاد تكريره SN150 وSN180 وSN350 وSN500 في اشتهارد، إيران. اسألني عن الدرجات أو التحليل أو التعبئة أو التصدير أو العينات.",
 chips:["تحليل SN500","الدرجات والتطبيقات","الحد الأدنى والطاقة","التعبئة","وثائق التصدير","طلب عينة","استعلام سعر","اتصل بنا"],
 spec:function(g,s){return "التحليل المخبري لـ "+g+" (زيت أساس معاد تكريره، المجموعة I):\n• اللزوجة عند 100°C: "+s.v+" cSt\n• مؤشر اللزوجة (VI): "+s.vi+"\n• نقطة الوميض: "+s.f+" °C\n• نقطة الانسكاب: "+s.p+" °C\n• اللون: "+s.c+"\n• الكثافة: "+s.d+" g/cm³\nتصدر شهادة تحليل (COA) لكل شحنة."},
 grades:"ننتج أربع درجات من زيت الأساس المعاد تكريره (المجموعة I):\n• SN150 — "+APP.ar.SN150+"\n• SN180 — "+APP.ar.SN180+"\n• SN350 — "+APP.ar.SN350+"\n• SN500 — "+APP.ar.SN500+"\nاكتب اسم الدرجة لتحليلها الكامل، مثل «تحليل SN350».",
 app:function(g){return g+" مناسب لـ"+APP.ar[g]+". يمكنني أيضاً إرسال تحليله الكامل — اكتب «تحليل "+g+"»."},
 pack:"التعبئة: سائب (bulk)، فليكسي تانك، IBC بسعة 1000 لتر، براميل 200 لتر وإيزو تانك — حسب إمكانيات الاستلام لديكم.",
 moq:"الطاقة الإنتاجية الشهرية 2000 طن والحد الأدنى للطلب 100 طن. التوريد السائب متاح في معظم منافذ إيران والشرق الأوسط الجمركية.",
 dest:"نصدّر إلى الشرق الأوسط وآسيا وأفريقيا والعالم — بما في ذلك باكستان وأفغانستان وتركيا والعراق والهند والإمارات. أخبرني بوجهتك وسأرشدك.",
 docs:"تُجهَّز وثائق تصدير كاملة لكل شحنة: شهادة التحليل COA، شهادة المنشأ، قائمة التعبئة وبوليصة الشحن (B/L).",
 insp:"فحص طرف ثالث من SGS وBureau Veritas متاح عند طلب العميل.",
 customs:"نتولى أعمال التصريح والتخليص الجمركي لعملائنا، مع توريد سائب في معظم منافذ إيران والشرق الأوسط.",
 recycled:"منتجنا زيت أساس معاد تدويره وتكريره (التكرير الثاني) من المجموعة I — وليس زيتاً بكراً. يُورَّد مع تحليل مخبري وشهادة COA لكل شحنة.",
 loc:"مصنعنا في اشتهارد، إيران، مع توريد سائب في معظم المنافذ الجمركية الإيرانية والشرق أوسطية وتصدير للعالم.",
 contact:"تواصل مباشر:\n• واتساب: ‎+98 902 909 0743‎\n• تلغرام: @EhsanRaptorbot\n• البريد: salmansafari1996@gmail.com",
 price0:"السعر النهائي تقدمه الشركة بعد المراجعة. لاستعلام سريع سأطرح أسئلة قصيرة. أي درجة؟ (SN150 / SN180 / SN350 / SN500)",
 priceQ:"ما الكمية التي تحتاجها؟ (مثلاً 100 طن)",priceD:"ما وجهة التسليم؟ (مدينة/دولة أو منفذ جمركي)",priceP:"التعبئة؟ (سائب، فليكسي تانك، IBC، براميل، إيزو تانك)",
 priceDone:function(a){return "استعلام السعر جاهز:\n• الدرجة: "+a.grade+"\n• الكمية: "+a.qty+"\n• الوجهة: "+a.dest+"\n• التعبئة: "+a.pack+"\nأرسله مباشرة عبر واتساب أو تلغرام أدناه؛ سترد الشركة بالسعر."},
 sample0:"لطلب عينة، أي درجة؟ (SN150 / SN180 / SN350 / SN500)",sampleD:"إلى أين تُرسل العينة؟ (مدينة/دولة)",
 sampleDone:function(a){return "طلب العينة جاهز: "+a.grade+" إلى "+a.dest+". أرسله عبر واتساب أو تلغرام أدناه وسنرتبه."},
 thanks:"على الرحب والسعة! هل من سؤال آخر؟",bye:"إلى اللقاء! نحن على واتساب وتلغرام لأي سؤال.",
 unknown:"يجب أن يجيب فريقنا عن ذلك بدقة حتى لا يحدث خطأ. اختر خياراً أدناه أو اسأل مباشرة على واتساب/تلغرام.",
 wa:"إرسال عبر واتساب",tg:"إرسال عبر تلغرام",human:"التحدث مع إنسان"},
tr:{dir:"ltr",title:"Petro Pars Asistanı",sub:"Otomatik müşteri desteği",ph:"Sorunuzu yazın…",send:"Gönder",
 greet:"Merhaba! Petro Pars Diaco Sanat'a hoş geldiniz. İran Eshtehard'da geri dönüştürülmüş, yeniden rafine baz yağ SN150, SN180, SN350 ve SN500'ün doğrudan üreticisiyiz. Kaliteler, analiz, ambalaj, ihracat veya numune hakkında sorun.",
 chips:["SN500 analizi","Kaliteler ve kullanım","MOQ ve kapasite","Ambalaj","İhracat belgeleri","Numune iste","Fiyat sorgusu","İletişim"],
 spec:function(g,s){return g+" laboratuvar analizi (geri dönüştürülmüş baz yağ, Grup I):\n• 100°C'de viskozite: "+s.v+" cSt\n• Viskozite indeksi (VI): "+s.vi+"\n• Parlama noktası: "+s.f+" °C\n• Akma noktası: "+s.p+" °C\n• Renk: "+s.c+"\n• Yoğunluk: "+s.d+" g/cm³\nHer sevkiyatla parti COA'sı verilir."},
 grades:"Dört kalite geri dönüştürülmüş, yeniden rafine Grup I baz yağ üretiyoruz:\n• SN150 — "+APP.tr.SN150+"\n• SN180 — "+APP.tr.SN180+"\n• SN350 — "+APP.tr.SN350+"\n• SN500 — "+APP.tr.SN500+"\nTam analiz için kalite adını yazın, örn. “SN350 analizi”.",
 app:function(g){return g+", "+APP.tr[g]+" için uygundur. Tam analizini de gönderebilirim — “"+g+" analizi” yazın."},
 pack:"Ambalaj: dökme (bulk), flexitank, 1000 litrelik IBC, 200 litrelik variller ve ISO tank — teslim alma imkanlarınıza uygun.",
 moq:"Aylık üretim kapasitesi 2.000 ton, minimum sipariş 100 tondur. İran ve Orta Doğu'nun çoğu gümrük noktasında dökme tedarik mümkündür.",
 dest:"Orta Doğu, Asya, Afrika ve dünyaya ihracat yapıyoruz — Pakistan, Afganistan, Türkiye, Irak, Hindistan ve BAE dahil. Varış yerinizi söyleyin, yönlendireyim.",
 docs:"Her sevkiyat için tam ihracat belgeleri hazırlanır: COA (parti analizi), menşe belgesi, çeki listesi ve konşimento (B/L).",
 insp:"Müşteri talebiyle SGS ve Bureau Veritas üçüncü taraf denetimi mümkündür.",
 customs:"Müşterilerimiz için gümrük beyanı ve işlemleri yapılır; İran ve Orta Doğu'nun çoğu gümrüğünde dökme tedarik vardır.",
 recycled:"Ürünümüz geri dönüştürülmüş, yeniden rafine (ikinci rafinasyon) Grup I baz yağdır — virgin baz yağ değildir. Laboratuvar analizi ve her sevkiyatta COA ile verilir.",
 loc:"Fabrikamız İran Eshtehard'dadır; İran ve Orta Doğu gümrüklerinin çoğunda dökme tedarik ve dünyaya ihracat yapılır.",
 contact:"Doğrudan iletişim:\n• WhatsApp: +98 902 909 0743\n• Telegram: @EhsanRaptorbot\n• E-posta: salmansafari1996@gmail.com",
 price0:"Nihai fiyatı inceleme sonrası şirket verir. Hızlı sorgu için birkaç kısa soru soracağım. Hangi kalite? (SN150 / SN180 / SN350 / SN500)",
 priceQ:"Ne kadar miktara ihtiyacınız var? (örn. 100 ton)",priceD:"Teslimat yeri neresi? (şehir/ülke veya gümrük)",priceP:"Ambalaj? (dökme, flexitank, IBC, varil, ISO tank)",
 priceDone:function(a){return "Fiyat sorgunuz hazır:\n• Kalite: "+a.grade+"\n• Miktar: "+a.qty+"\n• Varış: "+a.dest+"\n• Ambalaj: "+a.pack+"\nAşağıdan WhatsApp veya Telegram ile doğrudan gönderin; şirket fiyatla cevap verecek."},
 sample0:"Numune isteği için hangi kalite? (SN150 / SN180 / SN350 / SN500)",sampleD:"Numune nereye gönderilsin? (şehir/ülke)",
 sampleDone:function(a){return "Numune isteği hazır: "+a.grade+", "+a.dest+". Aşağıdan WhatsApp veya Telegram ile gönderin, düzenleyelim."},
 thanks:"Rica ederim! Başka sorunuz var mı?",bye:"Hoşça kalın! Her soru için WhatsApp ve Telegram'dayız.",
 unknown:"Buna ekibimiz kesin cevap vermeli ki hata olmasın. Aşağıdan bir seçenek seçin veya WhatsApp/Telegram'dan doğrudan sorun.",
 wa:"WhatsApp ile gönder",tg:"Telegram ile gönder",human:"İnsanla konuş"},
hi:{dir:"ltr",title:"पेट्रो पार्स सहायक",sub:"स्वचालित ग्राहक सहायता",ph:"अपना प्रश्न लिखें…",send:"भेजें",
 greet:"नमस्ते! पेट्रो पार्स डियाको सनात में आपका स्वागत है। हम ईरान के एश्तेहार्ड में पुनर्चक्रित, पुनः-परिष्कृत बेस ऑयल SN150, SN180, SN350 और SN500 के प्रत्यक्ष निर्माता हैं। ग्रेड, विश्लेषण, पैकेजिंग, निर्यात या नमूने के बारे में पूछें।",
 chips:["SN500 विश्लेषण","ग्रेड और उपयोग","MOQ और क्षमता","पैकेजिंग","निर्यात दस्तावेज़","नमूना माँगें","मूल्य पूछताछ","संपर्क करें"],
 spec:function(g,s){return g+" का प्रयोगशाला विश्लेषण (पुनर्चक्रित बेस ऑयल, ग्रुप I):\n• 100°C पर श्यानता: "+s.v+" cSt\n• श्यानता सूचकांक (VI): "+s.vi+"\n• फ्लैश पॉइंट: "+s.f+" °C\n• पोर पॉइंट: "+s.p+" °C\n• रंग: "+s.c+"\n• घनत्व: "+s.d+" g/cm³\nहर शिपमेंट के साथ बैच COA दिया जाता है।"},
 grades:"हम चार ग्रेड पुनर्चक्रित, पुनः-परिष्कृत ग्रुप I बेस ऑयल बनाते हैं:\n• SN150 — "+APP.hi.SN150+"\n• SN180 — "+APP.hi.SN180+"\n• SN350 — "+APP.hi.SN350+"\n• SN500 — "+APP.hi.SN500+"\nपूरे विश्लेषण के लिए ग्रेड का नाम लिखें, जैसे “SN350 विश्लेषण”।",
 app:function(g){return g+" "+APP.hi[g]+" के लिए उपयुक्त है। मैं इसका पूरा विश्लेषण भी भेज सकता हूँ — “"+g+" विश्लेषण” लिखें।"},
 pack:"पैकेजिंग: बल्क, फ्लेक्सीटैंक, 1000-लीटर IBC, 200-लीटर ड्रम और ISO टैंक — आपकी प्राप्ति सुविधाओं के अनुसार।",
 moq:"मासिक उत्पादन क्षमता 2,000 टन है और न्यूनतम ऑर्डर 100 टन है। ईरान और मध्य पूर्व के अधिकांश सीमा-शुल्क बिंदुओं पर बल्क आपूर्ति उपलब्ध है।",
 dest:"हम मध्य पूर्व, एशिया, अफ्रीका और विश्व भर में निर्यात करते हैं — पाकिस्तान, अफगानिस्तान, तुर्की, इराक, भारत और UAE सहित। अपना गंतव्य बताइए, मैं मार्गदर्शन करूँगा।",
 docs:"हर शिपमेंट के लिए पूर्ण निर्यात दस्तावेज़ तैयार होते हैं: COA (बैच विश्लेषण), मूल प्रमाणपत्र, पैकिंग सूची और बिल ऑफ़ लेडिंग (B/L)।",
 insp:"ग्राहक के अनुरोध पर SGS और Bureau Veritas द्वारा तृतीय-पक्ष निरीक्षण उपलब्ध है।",
 customs:"हमारे ग्राहकों के लिए सीमा-शुल्क घोषणा और निकासी का कार्य किया जाता है; ईरान और मध्य पूर्व के अधिकांश बिंदुओं पर बल्क आपूर्ति है।",
 recycled:"हमारा उत्पाद पुनर्चक्रित, पुनः-परिष्कृत (दूसरा परिष्करण) ग्रुप I बेस ऑयल है — वर्जिन बेस ऑयल नहीं। यह प्रयोगशाला विश्लेषण और हर शिपमेंट के COA के साथ दिया जाता है।",
 loc:"हमारा कारखाना ईरान के एश्तेहार्ड में है; ईरान और मध्य पूर्व के अधिकांश सीमा-शुल्क बिंदुओं पर बल्क आपूर्ति और विश्व भर में निर्यात होता है।",
 contact:"सीधा संपर्क:\n• WhatsApp: +98 902 909 0743\n• Telegram: @EhsanRaptorbot\n• ईमेल: salmansafari1996@gmail.com",
 price0:"अंतिम मूल्य समीक्षा के बाद कंपनी देती है। तेज़ पूछताछ के लिए कुछ छोटे प्रश्न पूछूँगा। कौन-सा ग्रेड? (SN150 / SN180 / SN350 / SN500)",
 priceQ:"आपको कितनी मात्रा चाहिए? (जैसे 100 टन)",priceD:"डिलीवरी गंतव्य कहाँ है? (शहर/देश या सीमा-शुल्क बिंदु)",priceP:"पैकेजिंग? (बल्क, फ्लेक्सीटैंक, IBC, ड्रम, ISO टैंक)",
 priceDone:function(a){return "आपकी मूल्य पूछताछ तैयार है:\n• ग्रेड: "+a.grade+"\n• मात्रा: "+a.qty+"\n• गंतव्य: "+a.dest+"\n• पैकेजिंग: "+a.pack+"\nनीचे WhatsApp या Telegram से सीधे भेजें; कंपनी मूल्य के साथ उत्तर देगी।"},
 sample0:"नमूना अनुरोध के लिए कौन-सा ग्रेड? (SN150 / SN180 / SN350 / SN500)",sampleD:"नमूना कहाँ भेजा जाए? (शहर/देश)",
 sampleDone:function(a){return "नमूना अनुरोध तैयार है: "+a.grade+", "+a.dest+"। नीचे WhatsApp या Telegram से भेजें, हम व्यवस्था करेंगे।"},
 thanks:"आपका स्वागत है! कुछ और?",bye:"अलविदा! किसी भी प्रश्न के लिए हम WhatsApp और Telegram पर हैं।",
 unknown:"इसका सटीक उत्तर हमारी टीम को देना चाहिए ताकि कोई गलती न हो। नीचे विकल्प चुनें या WhatsApp/Telegram पर सीधे पूछें।",
 wa:"WhatsApp पर भेजें",tg:"Telegram पर भेजें",human:"इंसान से बात करें"}};
/* intent keywords (normalized, lowercase) */
var KW=[
["price",["قیمت","نرخ","چند","استعلام","price","cost","quote","quotation","how much","سعر","کم سعر","استعلام سعر","fiyat","ücret","ne kadar","मूल्य","कीमत","दाम","कितना"]],
["sample",["نمونه","sample","عینه","numune","नमूना"]],
["spec",["آنالیز","مشخصات","ویسکوزیته","فلش","چگالی","رنگ","نقطه","analysis","spec","viscosity","flash","density","pour","color","coa","تحلیل","مواصفات","لزوجه","کثافه","analiz","viskozite","yoğunluk","विश्लेषण","श्यानता","घनत्व"]],
["app",["کاربرد","مناسب","استفاده","application","use for","suitable","تطبیق","استخدام","مناسب","kullanım","uygun","उपयोग","उपयुक्त"]],
["grades",["گرید","انواع","محصول","grade","product","درجات","منتج","kalite","ürün","ग्रेड","उत्पाद"]],
["pack",["بسته بندی","بسته‌بندی","پکینگ","فله","فلکسی","بشکه","packag","bulk","flexi","ibc","drum","iso tank","تعبئه","سائب","برامیل","ambalaj","dökme","varil","पैकेजिंग","बल्क","ड्रम"]],
["moq",["حداقل","ظرفیت","تولید ماهانه","moq","minimum","capacity","production","حد أدنى","طاقه","إنتاج","minimum","kapasite","üretim","न्यूनतम","क्षमता","उत्पादन"]],
["docs",["سند","اسناد","مدرک","گواهی مبدأ","بارنامه","document","certificate of origin","packing list","bill of lading","وثائق","شهاده منشأ","بولیصه","belge","menşe","konşimento","दस्तावेज़","प्रमाणपत्र"]],
["insp",["بازرسی","sgs","bureau veritas","inspection","فحص","معاینه","denetim","निरीक्षण"]],
["customs",["گمرک","ترخیص","اظهار","customs","clearance","جمرک","تخلیص","gümrük","सीमा शुल्क","कस्टम"]],
["dest",["صادرات","مقصد","کشور","export","destination","ship to","deliver","تصدیر","وجهه","ihracat","varış","निर्यात","गंतव्य"]],
["recycled",["بازیافتی","ویرجین","بکر","تصفیه دوم","recycl","virgin","re-refin","معاد","بکر","geri dönüş","virgin","पुनर्चक्रित","वर्जिन"]],
["loc",["کجاست","آدرس کارخانه","موقعیت","where","location","address","factory","أین","عنوان","مصنع","nerede","adres","fabrika","कहाँ","पता","कारखाना"]],
["contact",["تماس","شماره","واتساپ","تلگرام","ایمیل","contact","phone","whatsapp","telegram","email","اتصال","هاتف","واتساب","iletişim","telefon","संपर्क","फ़ोन"]],
["thanks",["ممنون","تشکر","مرسی","thank","شکرا","teşekkür","धन्यवाद","शुक्रिया"]],
["bye",["خداحافظ","bye","goodbye","مع السلامه","hoşça","अलविदा"]],
["greet",["سلام","درود","hello","hi ","hey","مرحبا","أهلا","merhaba","selam","नमस्ते","हैलो"]]];
function norm(s){return (" "+s.toLowerCase()+" ")
 .replace(/[ً-ٰٟ]/g,"").replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/ة/g,"ه")
 .replace(/[۰-۹]/g,function(c){return "۰۱۲۳۴۵۶۷۸۹".indexOf(c)})
 .replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c)})
 .replace(/sn\s*-?\s*(150|180|350|500)/g,"sn$1");}
function detectLang(s,cur){
 if(/[\u0900-\u097F]/.test(s))return "hi";
 if(/[çğışöüİ]/i.test(s)||/\b(fiyat|merhaba|teşekkür|ambalaj|kalite)\b/i.test(s))return "tr";
 if(/[\u0600-\u06FF]/.test(s)){
   if(/(مرحبا|شكرا|سعر|تحليل|تعبئة|تصدير|عينة|وثائق|اتصل)/.test(s))return "ar";
   return "fa";}
 if(/[a-z]/i.test(s.replace(/sn\s*-?\s*(150|180|350|500)/gi,"").replace(/\b(coa|sgs|ibc|b\/l)\b/gi,"")))return "en";
 return cur;}
function gradeOf(s){var m=s.match(/sn(150|180|350|500)/);return m?("SN"+m[1]):null;}
function intentOf(s){for(var i=0;i<KW.length;i++){var ks=KW[i][1];
  for(var j=0;j<ks.length;j++){if(s.indexOf(ks[j])>-1)return KW[i][0];}}return null;}
/* parse grade/quantity/destination/packaging already given in a message,
   so the price/sample flow only asks for what is actually missing */
var DESTS=["ترکیه","turkey","türkiye","ترکیا","پاکستان","pakistan","باکستان","افغانستان","afghanistan","عراق","iraq","هند","india","امارات","uae","الإمارات","الامارات","دبی","dubai","عمان","oman","قطر","qatar","کویت","kuwait","عربستان","saudi","آذربایجان","azerbaijan","ازبکستان","uzbekistan","ترکمنستان","turkmenistan","قزاقستان","kazakhstan","روسیه","russia","چین","china","کنیا","kenya","نیجریه","nigeria","گرجستان","georgia","ارمنستان","armenia","تاجیکستان","tajikistan","قرقیزستان","kyrgyzstan","چابهار","دوغارون","dogharon","ریمدان","rimdan","بندرعباس","تهران","tehran"];
var PACKS=[[{fa:"فله",en:"bulk",ar:"سائب",tr:"dökme",hi:"बल्क"},["فله","bulk","سائب","dökme","बल्क"]],
[{fa:"فلکسی‌تانک",en:"flexitank",ar:"فليكسي تانك",tr:"flexitank",hi:"फ्लेक्सीटैंक"},["فلکسی","flexi","فلیکسی"]],
[{fa:"IBC",en:"IBC",ar:"IBC",tr:"IBC",hi:"IBC"},["ibc"]],
[{fa:"بشکه",en:"drums",ar:"برامیل",tr:"varil",hi:"ड्रम"},["بشکه","drum","برامیل","varil","ड्रम"]],
[{fa:"ایزوتانک",en:"ISO tank",ar:"إيزو تانك",tr:"ISO tank",hi:"ISO टैंक"},["ایزوتانک","iso tank","isotank","إیزو"]]];
var NOTDEST=["چقدر","است","قیمت","نرخ","برای","به","از","تن","tons","ton","فله","bulk","فلکسی","ibc","بشکه","drum","ایزوتانک","نمونه","استعلام","میخواهم","می‌خواهم","لطفا","لطفاً","please","price","how","much"];
function parseDetails(s,lg){
 var out={},x=s.replace(/sn(150|180|350|500)/g," ");
 var q=x.match(/(\d[\d,٬]*(?:\.\d+)?)\s*(تن|tons?|tonnes?|طن|kg|کیلوگرم|کیلو|t\b)/);
 if(q)out.qty=q[0].trim();
 for(var i=0;i<PACKS.length;i++){for(var j=0;j<PACKS[i][1].length;j++){
   if(s.indexOf(PACKS[i][1][j])>-1){out.pack=PACKS[i][0][lg]||PACKS[i][0].en;break;}}if(out.pack)break;}
 for(var d=0;d<DESTS.length;d++){if(s.indexOf(DESTS[d])>-1){out.dest=DESTS[d];break;}}
 if(!out.dest){
   var m=null;
   if(q){var after=x.slice(x.indexOf(q[0])+q[0].length);
     m=after.match(/^\s*(?:برای|به|در|to|for)?\s*([^\s؟?.,،؛:]+)/);}
   if(!m)m=s.match(/(?:مقصد|تحویل|destination|deliver(?:y)? to)\s*:?\s*([^\s؟?.,،؛:]+)/);
   if(m&&NOTDEST.indexOf(m[1])<0&&!/^\d+$/.test(m[1]))out.dest=m[1];}
 if(out.dest&&/^[a-z]/.test(out.dest))
   out.dest=out.dest.charAt(0).toUpperCase()+out.dest.slice(1);
 return out;}
/* ---------- UI ---------- */
var css=document.createElement("style");
css.textContent=
"#ppChatBtn{position:fixed;inset-inline-start:18px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:96;width:56px;height:56px;border-radius:999px;border:0;cursor:pointer;background:linear-gradient(135deg,#0e7c86,#0a4d55);color:#fff;box-shadow:0 16px 34px -12px rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;touch-action:manipulation;-webkit-tap-highlight-color:transparent}"+
"#ppChatBtn svg{width:28px;height:28px}"+
"#ppChatBtn .ppDot{position:absolute;top:2px;inset-inline-end:2px;width:14px;height:14px;border-radius:50%;background:#f2c96b;border:2px solid #fff}"+
"#ppChat{position:fixed;inset-inline-start:18px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:97;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100dvh - 120px));display:none;flex-direction:column;border-radius:20px;overflow:hidden;box-shadow:0 30px 70px -20px rgba(0,0,0,.6);background:#fff;color:#14232a;font-family:inherit}"+
"#ppChat.open{display:flex}"+
"html[data-theme=dark] #ppChat{background:#12262b;color:#eef6f7}"+
"#ppChatHead{background:linear-gradient(135deg,#0e7c86,#0a4d55);color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}"+
"#ppChatHead b{font-size:16px;display:block}#ppChatHead small{opacity:.85;font-size:12px}"+
"#ppChatClose{margin-inline-start:auto;background:rgba(255,255,255,.18);border:0;color:#fff;width:32px;height:32px;border-radius:50%;cursor:pointer;font-size:16px}"+
"#ppMsgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f4f8f8}"+
"html[data-theme=dark] #ppMsgs{background:#0d1d21}"+
".ppMsg{max-width:86%;padding:10px 13px;border-radius:16px;line-height:1.75;font-size:14.5px;white-space:pre-wrap;word-break:break-word}"+
".ppLtr{direction:ltr;unicode-bidi:isolate}"+
".ppBot{align-self:flex-start;background:#fff;border:1px solid #dde8e8;border-start-start-radius:4px}"+
"html[data-theme=dark] .ppBot{background:#1a343a;border-color:#27474f}"+
".ppUser{align-self:flex-end;background:#0e7c86;color:#fff;border-end-end-radius:4px}"+
".ppChips{display:flex;flex-wrap:wrap;gap:7px;padding:0 14px 10px;background:#f4f8f8}"+
"html[data-theme=dark] .ppChips{background:#0d1d21}"+
".ppChip{border:1px solid #0e7c86;color:#0a5a62;background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;font-family:inherit}"+
"html[data-theme=dark] .ppChip{background:#1a343a;color:#9fd8de}"+
".ppLinks{display:flex;gap:8px;flex-wrap:wrap}.ppLinks a{flex:1;text-align:center;padding:10px;border-radius:12px;color:#fff!important;text-decoration:none;font-weight:700;font-size:14px}"+
"#ppForm{display:flex;gap:8px;padding:10px;border-top:1px solid #dde8e8;background:#fff}"+
"html[data-theme=dark] #ppForm{background:#12262b;border-color:#27474f}"+
"#ppInput{flex:1;border:1px solid #c9dcdc;border-radius:999px;padding:10px 14px;font-size:14.5px;font-family:inherit;background:transparent;color:inherit;min-width:0}"+
"#ppSend{border:0;border-radius:999px;background:#0e7c86;color:#fff;padding:0 18px;font-weight:700;cursor:pointer;font-family:inherit}"+
".ppTyping{display:inline-flex;gap:4px}.ppTyping i{width:7px;height:7px;border-radius:50%;background:#0e7c86;animation:ppB 1s infinite}.ppTyping i:nth-child(2){animation-delay:.15s}.ppTyping i:nth-child(3){animation-delay:.3s}"+
"@keyframes ppB{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}"+
"@media(max-width:640px){#ppChatBtn{inset-inline-start:12px;width:44px;height:44px;bottom:calc(12px + env(safe-area-inset-bottom,0px))}#ppChatBtn svg{width:24px;height:24px}#ppChat{inset-inline-start:12px;bottom:calc(66px + env(safe-area-inset-bottom,0px))}"+
".float-btns{gap:8px!important;inset-inline-end:12px!important;bottom:calc(12px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))!important}"+
".float-btn{width:44px!important;height:44px!important}.float-btn svg{width:24px!important;height:24px!important;margin:0 10px!important}"+
"body{padding-bottom:72px}}";
document.head.appendChild(css);
var lang=(function(){try{var s=localStorage.getItem("petropars-lang");if(L[s])return s;}catch(e){}
 var h=(document.documentElement.lang||"en").slice(0,2);return L[h]?h:"en";})();
var btn=document.createElement("button");btn.id="ppChatBtn";btn.type="button";
btn.setAttribute("aria-label",L[lang].title);
btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="2.6"/></svg><span class="ppDot"></span>';
var panel=document.createElement("div");panel.id="ppChat";panel.setAttribute("role","dialog");
panel.innerHTML='<div id="ppChatHead"><div><b id="ppTitle"></b><small id="ppSub"></small></div><button id="ppChatClose" type="button" aria-label="Close">✕</button></div>'+
'<div id="ppMsgs"></div><div class="ppChips" id="ppChips"></div>'+
'<form id="ppForm"><input id="ppInput" autocomplete="off"><button id="ppSend" type="submit"></button></form>';
document.body.appendChild(btn);document.body.appendChild(panel);
var msgs=panel.querySelector("#ppMsgs"),chips=panel.querySelector("#ppChips"),
    input=panel.querySelector("#ppInput"),started=false,flow=null;
function applyLang(){var t=L[lang];panel.dir=t.dir;
 panel.querySelector("#ppTitle").textContent=t.title;
 panel.querySelector("#ppSub").textContent=t.sub;
 input.placeholder=t.ph;panel.querySelector("#ppSend").textContent=t.send;
 btn.setAttribute("aria-label",t.title);renderChips();}
function renderChips(){chips.innerHTML="";L[lang].chips.forEach(function(c){
 var b=document.createElement("button");b.type="button";b.className="ppChip";setRich(b,c);
 b.onclick=function(){ask(c);};chips.appendChild(b);});}
/* in RTL answers wrap numeric ranges/units/Latin terms in LTR-isolated spans
   so e.g. 8.4–8.9 cSt never displays reversed as 8.9–8.4 */
var LTR_RE=/(SN\d{3}|@[\w.]+|−?\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?(?:\s*(?:cSt|°C|g\/cm³|%))?|\+\d[\d ]*\d|°C|[A-Za-z][A-Za-z0-9@._\/-]*(?:\s+[A-Za-z][A-Za-z0-9@._\/-]*)*)/g;
function setRich(el,text){
 if(L[lang].dir!=="rtl"){el.textContent=text;return;}
 el.textContent="";var last=0,m;LTR_RE.lastIndex=0;
 while((m=LTR_RE.exec(text))!==null){
   if(m.index>last)el.appendChild(document.createTextNode(text.slice(last,m.index)));
   var sp=document.createElement("span");sp.className="ppLtr";sp.dir="ltr";
   sp.textContent=m[0];el.appendChild(sp);last=m.index+m[0].length;}
 if(last<text.length)el.appendChild(document.createTextNode(text.slice(last)));}
function add(text,who){var d=document.createElement("div");
 d.className="ppMsg "+(who==="user"?"ppUser":"ppBot");
 if(who==="user")d.textContent=text;else setRich(d,text);
 msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d;}
function addLinks(text){var t=L[lang],d=document.createElement("div");
 d.className="ppMsg ppBot";d.style.maxWidth="96%";
 var p=document.createElement("div");setRich(p,text);d.appendChild(p);
 var row=document.createElement("div");row.className="ppLinks";row.style.marginTop="10px";
 var a=document.createElement("a");a.href=WA+"?text="+encodeURIComponent(text);
 a.style.background="#1faa55";a.textContent=t.wa;
 var b=document.createElement("a");b.href=TG;b.style.background="#229ed9";b.textContent=t.tg;
 row.appendChild(a);row.appendChild(b);d.appendChild(row);
 msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
function reply(text,links){var ty=add("","bot");
 ty.innerHTML='<span class="ppTyping"><i></i><i></i><i></i></span>';
 msgs.scrollTop=msgs.scrollHeight;
 setTimeout(function(){ty.remove();if(links)addLinks(text);else add(text,"bot");},650);}
function answer(raw){
 var s=norm(raw),g=gradeOf(s),t=L[lang];
 if(flow){return flowStep(raw,s,g);}
 var it=intentOf(s);
 if(it==="price"||it==="sample"){
   flow={kind:it,step:null,a:{}};
   if(g)flow.a.grade=g;
   mergeParsed(parseDetails(s,lang));
   return nextStep(true);}
 if(it==="spec"&&g)return reply(t.spec(g,SPEC[g]));
 if(it==="app"&&g)return reply(t.app(g));
 if(g&&!it)return reply(t.spec(g,SPEC[g])+"\n"+t.app(g));
 if(it==="grades")return reply(t.grades);
 if(it==="pack")return reply(t.pack);
 if(it==="moq")return reply(t.moq);
 if(it==="docs")return reply(t.docs);
 if(it==="insp")return reply(t.insp);
 if(it==="customs")return reply(t.customs);
 if(it==="dest")return reply(t.dest);
 if(it==="recycled")return reply(t.recycled);
 if(it==="loc")return reply(t.loc);
 if(it==="contact")return reply(t.contact,true);
 if(it==="thanks")return reply(t.thanks);
 if(it==="bye")return reply(t.bye);
 if(it==="greet")return reply(t.greet);
 return reply(t.unknown,true);}
function mergeParsed(p){var a=flow.a;
 if(p.qty&&!a.qty)a.qty=p.qty;
 if(p.dest&&!a.dest)a.dest=p.dest;
 if(p.pack&&!a.pack)a.pack=p.pack;}
function ackLine(){var a=flow.a,parts=[];
 if(a.grade)parts.push(a.grade);if(a.qty)parts.push(a.qty);
 if(a.dest)parts.push(a.dest);if(a.pack)parts.push(a.pack);
 return parts.length?("✓ "+parts.join(" · ")+"\n"):"";}
function nextStep(first){var t=L[lang],f=flow,a=f.a,ack=first?ackLine():"";
 if(!a.grade){f.step="grade";
   return reply(f.kind==="price"?t.price0:t.sample0);}
 if(f.kind==="price"&&!a.qty){f.step="qty";return reply(ack+t.priceQ);}
 if(!a.dest){f.step="dest";
   return reply(ack+(f.kind==="price"?t.priceD:t.sampleD));}
 if(f.kind==="price"&&!a.pack){f.step="pack";return reply(ack+t.priceP);}
 var done=f.kind==="price"?t.priceDone(a):t.sampleDone(a);
 flow=null;return reply(done,true);}
function flowStep(raw,s,g){var t=L[lang],f=flow;
 if(g&&!f.a.grade)f.a.grade=g;
 mergeParsed(parseDetails(s,lang));
 if(f.step==="grade"&&!f.a.grade)
   return reply(f.kind==="price"?t.price0:t.sample0);
 if(f.step==="qty"&&!f.a.qty)f.a.qty=raw.trim();
 if(f.step==="dest"&&!f.a.dest)f.a.dest=raw.trim();
 if(f.step==="pack"&&!f.a.pack)f.a.pack=raw.trim();
 return nextStep(false);}
function ask(text){text=(text||"").trim();if(!text)return;
 var nl=detectLang(text,lang);
 if(nl!==lang){lang=nl;applyLang();}
 add(text,"user");answer(text);}
panel.querySelector("#ppForm").addEventListener("submit",function(e){
 e.preventDefault();var v=input.value;input.value="";ask(v);});
btn.onclick=function(){var open=panel.classList.toggle("open");
 btn.querySelector(".ppDot").style.display="none";
 if(open&&!started){started=true;applyLang();reply(L[lang].greet);}
 if(open)setTimeout(function(){input.focus();},80);};
panel.querySelector("#ppChatClose").onclick=function(){panel.classList.remove("open");};
document.addEventListener("keydown",function(e){
 if(e.key==="Escape")panel.classList.remove("open");});
applyLang();
})();
