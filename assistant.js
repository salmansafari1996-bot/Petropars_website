/* Petro Pars customer assistant — hybrid: real AI (secure Cloudflare Worker
   backend, closed knowledge base) with rule-based fallback. No API key here.
   No prices/payment/ISO claims. Unknown topics hand off to WhatsApp/Telegram.
   Set AI_ENDPOINT to the deployed Worker URL to enable the AI layer;
   empty = rule-based only (site never breaks). */
(function(){
"use strict";
var AI_ENDPOINT="https://petropars-assistant.salmansafari1996.workers.dev";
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
 spec:function(g,s){return "آنالیز آزمایشگاهی "+g+" (روغن پایه بازیافتی):\n• ویسکوزیته در ۱۰۰°C: "+s.v+" cSt\n• شاخص ویسکوزیته (VI): "+s.vi+"\n• نقطه اشتعال: "+s.f+" °C\n• نقطه ریزش: "+s.p+" °C\n• رنگ: "+s.c+"\n• چگالی: "+s.d+" g/cm³\nبرای هر محموله COA همان بچ صادر می‌شود."},
 grades:"چهار گرید روغن پایه بازیافتی (تصفیه دوم) تولید می‌کنیم:\n• SN150 — "+APP.fa.SN150+"\n• SN180 — "+APP.fa.SN180+"\n• SN350 — "+APP.fa.SN350+"\n• SN500 — "+APP.fa.SN500+"\nبرای آنالیز هر گرید نامش را بنویسید، مثلاً «آنالیز SN350».",
 app:function(g){return g+" برای "+APP.fa[g]+" مناسب است. آنالیز کاملش را هم می‌توانم بفرستم؛ فقط بنویسید «آنالیز "+g+"»."},
 pack:"بسته‌بندی: فله (bulk)، فلکسی‌تانک، IBC هزار لیتری، بشکه ۲۰۰ لیتری و ایزوتانک؛ متناسب با امکانات دریافت شما.",
 moq:"ظرفیت تولید ماهانه ۲٬۰۰۰ تن و حداقل سفارش ۱۰۰ تن است. عرضه فله در بیشتر گمرکات ایران و خاورمیانه انجام می‌شود.",
 dest:"به خاورمیانه، آسیا، آفریقا و دیگر نقاط جهان صادرات داریم؛ از جمله پاکستان، افغانستان، ترکیه، عراق، هند و امارات. مقصدتان را بگویید تا راهنمایی کنم.",
 docs:"اسناد کامل صادرات برای هر محموله آماده می‌شود: COA (آنالیز بچ)، گواهی مبدأ، پکینگ‌لیست و بارنامه (B/L).",
 insp:"بازرسی شخص ثالث SGS و Bureau Veritas به درخواست مشتری انجام می‌شود.",
 customs:"کارهای اظهار و ترخیص گمرکی برای مشتریان انجام می‌شود و عرضه در بیشتر گمرکات ایران و خاورمیانه ممکن است.",
 recycled:"محصول ما روغن پایه بازیافتیِ تصفیه دوم (re-refined) است، نه روغن ویرجین (بکر). با آنالیز آزمایشگاهی و COA هر محموله عرضه می‌شود.",
 loc:"کارخانه در اشتهارد، ایران است؛ عرضه فله در بیشتر گمرکات ایران و خاورمیانه و صادرات به سراسر جهان.",
 contact:"تماس مستقیم:\n• مدیر کارخانه: محمد زارع (Mohammad Zare)\n• واتساپ: ‎+98 902 909 0743‎\n• تلگرام: @EhsanRaptorbot\n• ایمیل: salmansafari1996@gmail.com",
 price0:"قیمت نهایی را شرکت بعد از بررسی اعلام می‌کند. برای استعلام سریع، چند سؤال کوتاه می‌پرسم. کدام گرید؟ (SN150 / SN180 / SN350 / SN500)",
 priceQ:"چه مقدار لازم دارید؟ (مثلاً ۱۰۰ تن)",priceD:"مقصد تحویل کجاست؟ (شهر/کشور یا گمرک)",priceP:"بسته‌بندی؟ (فله، فلکسی‌تانک، IBC، بشکه، ایزوتانک)",
 priceDone:function(a){return "درخواست استعلام شما آماده شد:\n• گرید: "+a.grade+"\n• مقدار: "+a.qty+"\n• مقصد: "+a.dest+"\n• بسته‌بندی: "+a.pack+"\nبا دکمه زیر مستقیم در واتساپ یا تلگرام بفرستید؛ قیمت را شرکت اعلام می‌کند."},
 sample0:"برای درخواست نمونه، کدام گرید؟ (SN150 / SN180 / SN350 / SN500)",sampleD:"نمونه به کجا ارسال شود؟ (شهر/کشور)",
 sampleDone:function(a){return "درخواست نمونه آماده شد: "+a.grade+" برای "+a.dest+". با دکمه زیر در واتساپ یا تلگرام بفرستید تا هماهنگ شود."},
 thanks:"خواهش می‌کنم! سؤال دیگری دارید؟",bye:"خداحافظ! برای هر سؤالی در واتساپ و تلگرام در خدمتیم.",
 unknown:"این موضوع را باید همکارانم دقیق جواب دهند تا اشتباهی پیش نیاید. می‌توانید از گزینه‌های زیر انتخاب کنید یا مستقیم در واتساپ/تلگرام بپرسید.",
 company:"پترو پارس دیاکو صنعت تولیدکننده مستقیم روغن پایه بازیافتیِ تصفیه دوم در اشتهارد است؛ گریدهای SN150، SN180، SN350 و SN500 با آنالیز آزمایشگاهی و COA هر محموله، عرضه فله در بیشتر گمرکات ایران و خاورمیانه و صادرات جهانی.",
 process:"روغن کارکرده جمع‌آوری و با تصفیه دوم (re-refining) پالایش می‌شود تا روغن پایه با آنالیز مشخص به دست آید؛ هر بچ آزمایش و COA آن صادر می‌شود. جزئیات فنی خط تولید را همکارانم در واتساپ دقیق می‌گویند.",
 quality:"کیفیت با آنالیز آزمایشگاهی هر بچ کنترل می‌شود و COA همان محموله صادر می‌شود. بازرسی SGS یا Bureau Veritas هم به درخواست مشتری انجام می‌شود.",
 payment:"شرایط پرداخت را شرکت هنگام استعلام و با توجه به مقصد و مقدار اعلام می‌کند تا دقیق باشد. مشخصات سفارش را بگویید یا مستقیم در واتساپ بپرسید.",
 delivery:"تحویل و زمان‌بندی به مقصد، مقدار و بسته‌بندی بستگی دارد و هنگام استعلام دقیق اعلام می‌شود. عرضه فله در بیشتر گمرکات ایران و خاورمیانه ممکن است.",
 lead:"زمان آماده‌سازی به مقدار و بسته‌بندی بستگی دارد؛ ظرفیت ماهانه ۲٬۰۰۰ تن و حداقل سفارش ۱۰۰ تن است. برای زمان دقیق سفارشتان در واتساپ بپرسید.",
 catalog:"کاتالوگ و آنالیزها در صفحه دانلودهای سایت هست: petroparsdiyakosanat.loc.cc/downloads.html — یا نام گرید را بنویسید تا آنالیزش را همین‌جا بفرستم.",
 channels:"کانال‌های ما: واتساپ ‎+98 902 909 0743‎، تلگرام @EhsanRaptorbot و یوتیوب @petroparsdiyakosanat.",
 hours:"برای پاسخ سریع در واتساپ یا تلگرام پیام بدهید؛ همکارانم در ساعات کاری پاسخ می‌دهند.",
 visit:"کارخانه در اشتهارد است. بازدید و جلسه با هماهنگی قبلی از طریق واتساپ انجام می‌شود.",
 order:"مراحل سفارش: ۱) گرید، مقدار، مقصد و بسته‌بندی را مشخص کنید؛ ۲) استعلام را در واتساپ/تلگرام بفرستید؛ ۳) شرکت قیمت و شرایط را اعلام می‌کند؛ ۴) اسناد صادرات و COA آماده و محموله ارسال می‌شود.",
 calc:"برای محاسبه حجم و بسته‌بندی، ماشین‌حساب سایت در صفحه اصلی هست. مقدار و گرید را هم بگویید تا راهنمایی کنم.",
 complaint:"متأسفم که مشکلی پیش آمده. برای رسیدگی سریع و دقیق، مستقیم در واتساپ پیام بدهید تا همکارانم همان‌جا پیگیری کنند.",
 why:"مزیت ما: تولیدکننده مستقیم بدون واسطه، آنالیز آزمایشگاهی و COA هر بچ، اسناد کامل صادرات، بازرسی SGS/BV به درخواست مشتری و عرضه در بیشتر گمرکات ایران و خاورمیانه.",
 explain:{v:"ویسکوزیته یعنی غلظت روغن در ۱۰۰ درجه؛ هرچه بالاتر، روغن غلیظ‌تر و برای کار سنگین‌تر مناسب‌تر است.",vi:"شاخص ویسکوزیته (VI) نشان می‌دهد غلظت روغن با تغییر دما چقدر ثابت می‌ماند؛ بالاتر یعنی پایدارتر.",f:"نقطه اشتعال دمایی است که بخار روغن شعله‌ور می‌شود؛ بالاتر یعنی ایمنی حرارتی بیشتر.",p:"نقطه ریزش پایین‌ترین دمایی است که روغن هنوز جاری می‌شود.",c:"رنگ روغن پایه با مقیاس ASTM سنجیده می‌شود؛ عدد کمتر یعنی روشن‌تر.",d:"چگالی جرم هر لیتر روغن است و برای تبدیل تن به لیتر استفاده می‌شود."},
 compare:function(a,b){return "مقایسه "+a+" و "+b+":\n• "+a+": ویسکوزیته "+SPEC[a].v+" cSt، VI "+SPEC[a].vi+"، اشتعال "+SPEC[a].f+" °C — "+APP.fa[a]+"\n• "+b+": ویسکوزیته "+SPEC[b].v+" cSt، VI "+SPEC[b].vi+"، اشتعال "+SPEC[b].f+" °C — "+APP.fa[b]},
 recommend:function(g,why){return "برای "+why+"، گرید "+g+" مناسب است ("+APP.fa[g]+"). آنالیز کاملش را بفرستم یا استعلام قیمت آماده کنم؟"},
 cert:"برای کیفیت، آنالیز آزمایشگاهی هر بچ و COA همان محموله صادر می‌شود و بازرسی SGS یا Bureau Veritas به درخواست مشتری انجام می‌شود. درباره گواهی‌های رسمی مثل ISO 9001، شرکت هنگام استعلام دقیق اعلام می‌کند؛ در واتساپ بپرسید تا سند درست را برایتان بفرستند.",
 priceNote:"قیمت را شرکت بعد از بررسی مشخصات سفارش اعلام می‌کند.",resume:"برای ادامه استعلام: ",invalid:"این مقدار را درست متوجه نشدم. لطفاً دوباره بگویید: ",cancelled:"استعلام لغو شد. هر سؤال دیگری دارید در خدمتم.",
 wa:"ارسال در واتساپ",tg:"ارسال در تلگرام",human:"گفتگو با انسان"},
en:{dir:"ltr",title:"Petro Pars Assistant",sub:"Automatic customer support",ph:"Type your question…",send:"Send",
 greet:"Hello! Welcome to Petro Pars Diyako Sanat. We are the direct manufacturer of recycled, re-refined base oil SN150, SN180, SN350 and SN500 in Eshtehard, Iran. Ask me about grades, analysis, packaging, export or samples.",
 chips:["SN500 analysis","Grades & applications","MOQ & capacity","Packaging","Export documents","Request a sample","Price inquiry","Contact us"],
 spec:function(g,s){return "Laboratory analysis of "+g+" (recycled base oil):\n• Viscosity @100°C: "+s.v+" cSt\n• Viscosity Index (VI): "+s.vi+"\n• Flash point: "+s.f+" °C\n• Pour point: "+s.p+" °C\n• Color: "+s.c+"\n• Density: "+s.d+" g/cm³\nA batch COA is issued with every shipment."},
 grades:"We produce four recycled, re-refined base oil grades:\n• SN150 — "+APP.en.SN150+"\n• SN180 — "+APP.en.SN180+"\n• SN350 — "+APP.en.SN350+"\n• SN500 — "+APP.en.SN500+"\nType a grade name for its full analysis, e.g. “SN350 analysis”.",
 app:function(g){return g+" is suited for "+APP.en[g]+". I can also send its full analysis — just type “"+g+" analysis”."},
 pack:"Packaging: bulk, flexitank, 1000-litre IBC, 200-litre drums and ISO tank — matched to your receiving facilities.",
 moq:"Monthly production capacity is 2,000 tons and the minimum order is 100 tons. Bulk supply is available at most customs points in Iran and the Middle East.",
 dest:"We export to the Middle East, Asia, Africa and worldwide — including Pakistan, Afghanistan, Turkey, Iraq, India and the UAE. Tell me your destination and I will guide you.",
 docs:"Full export documents are prepared for every shipment: COA (batch analysis), certificate of origin, packing list and bill of lading (B/L).",
 insp:"Third-party inspection by SGS and Bureau Veritas is available on customer request.",
 customs:"Customs declaration and clearance work is handled for our customers, with bulk supply at most customs points in Iran and the Middle East.",
 recycled:"Our product is recycled, re-refined (second-refinement) base oil — not virgin base oil. It is supplied with laboratory analysis and a COA for every shipment.",
 loc:"Our factory is in Eshtehard, Iran, with bulk supply at most Iranian and Middle East customs points and export worldwide.",
 contact:"Direct contact:\n• Factory Manager: Mohammad Zare\n• WhatsApp: +98 902 909 0743\n• Telegram: @EhsanRaptorbot\n• Email: salmansafari1996@gmail.com",
 price0:"The final price is given by the company after review. For a fast inquiry I will ask a few short questions. Which grade? (SN150 / SN180 / SN350 / SN500)",
 priceQ:"What quantity do you need? (e.g. 100 tons)",priceD:"Where is the delivery destination? (city/country or customs point)",priceP:"Packaging? (bulk, flexitank, IBC, drums, ISO tank)",
 priceDone:function(a){return "Your price inquiry is ready:\n• Grade: "+a.grade+"\n• Quantity: "+a.qty+"\n• Destination: "+a.dest+"\n• Packaging: "+a.pack+"\nSend it directly via WhatsApp or Telegram below; the company will reply with the price."},
 sample0:"For a sample request, which grade? (SN150 / SN180 / SN350 / SN500)",sampleD:"Where should the sample be sent? (city/country)",
 sampleDone:function(a){return "Sample request ready: "+a.grade+" to "+a.dest+". Send it via WhatsApp or Telegram below and we will arrange it."},
 thanks:"You are welcome! Anything else?",bye:"Goodbye! We are on WhatsApp and Telegram for any question.",
 unknown:"Our team should answer that precisely so nothing is wrong. Please pick an option below or ask directly on WhatsApp/Telegram.",
 company:"Petro Pars Diyako Sanat is the direct manufacturer of recycled, re-refined base oil in Eshtehard, Iran — grades SN150, SN180, SN350 and SN500 with laboratory analysis and a COA per shipment, bulk supply at most Iranian/Middle East customs and worldwide export.",
 process:"Used oil is collected and re-refined (second refinement) into base oil with verified analysis; every batch is lab-tested and issued a COA. Our team can share process details on WhatsApp.",
 quality:"Quality is controlled by laboratory analysis of every batch, with a COA issued per shipment. SGS or Bureau Veritas inspection is available on request.",
 payment:"Payment terms are confirmed by the company with your quotation, based on destination and quantity, so they are exact. Share your order details or ask on WhatsApp.",
 delivery:"Delivery and scheduling depend on destination, quantity and packaging and are confirmed with your quotation. Bulk supply is available at most Iranian and Middle East customs points.",
 lead:"Preparation time depends on quantity and packaging; capacity is 2,000 tons/month with a 100-ton minimum. Ask on WhatsApp for your exact order timing.",
 catalog:"Catalog and analyses are on our downloads page: petroparsdiyakosanat.loc.cc/downloads.html — or type a grade name and I will send its analysis here.",
 channels:"Our channels: WhatsApp +98 902 909 0743, Telegram @EhsanRaptorbot and YouTube @petroparsdiyakosanat.",
 hours:"Message us on WhatsApp or Telegram for a fast reply; our team answers during working hours.",
 visit:"Our factory is in Eshtehard, Iran. Visits and meetings are arranged in advance via WhatsApp.",
 order:"Ordering steps: 1) Choose grade, quantity, destination and packaging; 2) Send the inquiry on WhatsApp/Telegram; 3) The company replies with price and terms; 4) Export documents and COA are prepared and the shipment is dispatched.",
 calc:"Use the volume & packaging calculator on our homepage. Tell me grade and quantity and I will guide you.",
 complaint:"Sorry about the problem. For fast, precise handling please message us directly on WhatsApp and our team will follow up there.",
 why:"Why us: direct manufacturer with no middleman, lab analysis and COA per batch, full export documents, SGS/BV inspection on request, and supply at most Iranian/Middle East customs points.",
 explain:{v:"Viscosity is the oil's thickness at 100°C; higher means thicker oil, suited to heavier duty.",vi:"Viscosity Index (VI) shows how stable thickness stays as temperature changes; higher is more stable.",f:"Flash point is the temperature where oil vapour ignites; higher means better heat safety.",p:"Pour point is the lowest temperature at which the oil still flows.",c:"Base oil colour is measured on the ASTM scale; lower means lighter/clearer.",d:"Density is the mass per litre and is used to convert tons to litres."},
 compare:function(a,b){return a+" vs "+b+":\n• "+a+": viscosity "+SPEC[a].v+" cSt, VI "+SPEC[a].vi+", flash "+SPEC[a].f+" °C — "+APP.en[a]+"\n• "+b+": viscosity "+SPEC[b].v+" cSt, VI "+SPEC[b].vi+", flash "+SPEC[b].f+" °C — "+APP.en[b]},
 recommend:function(g,why){return "For "+why+", grade "+g+" fits best ("+APP.en[g]+"). Shall I send its full analysis or prepare a price inquiry?"},
 cert:"For quality, every batch is lab-tested and a COA is issued for that shipment, and SGS or Bureau Veritas inspection is available on request. For official certificates such as ISO 9001, the company will confirm exactly with your inquiry — please ask on WhatsApp so the correct document is sent to you.",
 priceNote:"The company will announce the price after reviewing your order details.",resume:"To continue your inquiry: ",invalid:"I did not understand that value correctly. Please tell me again: ",cancelled:"Inquiry cancelled. I am here for any other question.",
 wa:"Send on WhatsApp",tg:"Send on Telegram",human:"Talk to a human"},
ar:{dir:"rtl",title:"مساعد بترو بارس",sub:"دعم آلي للعملاء",ph:"اكتب سؤالك…",send:"إرسال",
 greet:"مرحباً! أهلاً بكم في بترو بارس دياكو صنعت. نحن المصنّع المباشر لزيت الأساس المعاد تكريره SN150 وSN180 وSN350 وSN500 في اشتهارد، إيران. اسألني عن الدرجات أو التحليل أو التعبئة أو التصدير أو العينات.",
 chips:["تحليل SN500","الدرجات والتطبيقات","الحد الأدنى والطاقة","التعبئة","وثائق التصدير","طلب عينة","استعلام سعر","اتصل بنا"],
 spec:function(g,s){return "التحليل المخبري لـ "+g+" (زيت أساس معاد تكريره):\n• اللزوجة عند 100°C: "+s.v+" cSt\n• مؤشر اللزوجة (VI): "+s.vi+"\n• نقطة الوميض: "+s.f+" °C\n• نقطة الانسكاب: "+s.p+" °C\n• اللون: "+s.c+"\n• الكثافة: "+s.d+" g/cm³\nتصدر شهادة تحليل (COA) لكل شحنة."},
 grades:"ننتج أربع درجات من زيت الأساس المعاد تكريره :\n• SN150 — "+APP.ar.SN150+"\n• SN180 — "+APP.ar.SN180+"\n• SN350 — "+APP.ar.SN350+"\n• SN500 — "+APP.ar.SN500+"\nاكتب اسم الدرجة لتحليلها الكامل، مثل «تحليل SN350».",
 app:function(g){return g+" مناسب لـ"+APP.ar[g]+". يمكنني أيضاً إرسال تحليله الكامل — اكتب «تحليل "+g+"»."},
 pack:"التعبئة: سائب (bulk)، فليكسي تانك، IBC بسعة 1000 لتر، براميل 200 لتر وإيزو تانك — حسب إمكانيات الاستلام لديكم.",
 moq:"الطاقة الإنتاجية الشهرية 2000 طن والحد الأدنى للطلب 100 طن. التوريد السائب متاح في معظم منافذ إيران والشرق الأوسط الجمركية.",
 dest:"نصدّر إلى الشرق الأوسط وآسيا وأفريقيا والعالم — بما في ذلك باكستان وأفغانستان وتركيا والعراق والهند والإمارات. أخبرني بوجهتك وسأرشدك.",
 docs:"تُجهَّز وثائق تصدير كاملة لكل شحنة: شهادة التحليل COA، شهادة المنشأ، قائمة التعبئة وبوليصة الشحن (B/L).",
 insp:"فحص طرف ثالث من SGS وBureau Veritas متاح عند طلب العميل.",
 customs:"نتولى أعمال التصريح والتخليص الجمركي لعملائنا، مع توريد سائب في معظم منافذ إيران والشرق الأوسط.",
 recycled:"منتجنا زيت أساس معاد تدويره وتكريره (التكرير الثاني) — وليس زيتاً بكراً. يُورَّد مع تحليل مخبري وشهادة COA لكل شحنة.",
 loc:"مصنعنا في اشتهارد، إيران، مع توريد سائب في معظم المنافذ الجمركية الإيرانية والشرق أوسطية وتصدير للعالم.",
 contact:"تواصل مباشر:\n• مدير المصنع: محمد زارع (Mohammad Zare)\n• واتساب: ‎+98 902 909 0743‎\n• تلغرام: @EhsanRaptorbot\n• البريد: salmansafari1996@gmail.com",
 price0:"السعر النهائي تقدمه الشركة بعد المراجعة. لاستعلام سريع سأطرح أسئلة قصيرة. أي درجة؟ (SN150 / SN180 / SN350 / SN500)",
 priceQ:"ما الكمية التي تحتاجها؟ (مثلاً 100 طن)",priceD:"ما وجهة التسليم؟ (مدينة/دولة أو منفذ جمركي)",priceP:"التعبئة؟ (سائب، فليكسي تانك، IBC، براميل، إيزو تانك)",
 priceDone:function(a){return "استعلام السعر جاهز:\n• الدرجة: "+a.grade+"\n• الكمية: "+a.qty+"\n• الوجهة: "+a.dest+"\n• التعبئة: "+a.pack+"\nأرسله مباشرة عبر واتساب أو تلغرام أدناه؛ سترد الشركة بالسعر."},
 sample0:"لطلب عينة، أي درجة؟ (SN150 / SN180 / SN350 / SN500)",sampleD:"إلى أين تُرسل العينة؟ (مدينة/دولة)",
 sampleDone:function(a){return "طلب العينة جاهز: "+a.grade+" إلى "+a.dest+". أرسله عبر واتساب أو تلغرام أدناه وسنرتبه."},
 thanks:"على الرحب والسعة! هل من سؤال آخر؟",bye:"إلى اللقاء! نحن على واتساب وتلغرام لأي سؤال.",
 unknown:"يجب أن يجيب فريقنا عن ذلك بدقة حتى لا يحدث خطأ. اختر خياراً أدناه أو اسأل مباشرة على واتساب/تلغرام.",
 company:"بترو بارس دياكو صنعت هي المصنّع المباشر لزيت الأساس المعاد تكريره في اشتهارد، إيران — درجات SN150 وSN180 وSN350 وSN500 مع تحليل مخبري وشهادة COA لكل شحنة وتوريد سائب في معظم منافذ إيران والشرق الأوسط وتصدير عالمي.",
 process:"يُجمع الزيت المستعمل ويُعاد تكريره (التكرير الثاني) ليصبح زيت أساس بتحليل موثّق؛ كل دفعة تُفحص مخبرياً وتصدر لها شهادة COA.",
 quality:"تُضبط الجودة بتحليل مخبري لكل دفعة مع شهادة COA لكل شحنة. فحص SGS أو Bureau Veritas متاح عند الطلب.",
 payment:"تؤكد الشركة شروط الدفع مع عرض السعر حسب الوجهة والكمية لتكون دقيقة. شارك تفاصيل طلبك أو اسأل على واتساب.",
 delivery:"يعتمد التسليم والجدولة على الوجهة والكمية والتعبئة ويؤكدان مع عرض السعر. التوريد السائب متاح في معظم منافذ إيران والشرق الأوسط.",
 lead:"يعتمد وقت التحضير على الكمية والتعبئة؛ الطاقة 2000 طن شهرياً والحد الأدنى 100 طن. اسأل على واتساب عن توقيت طلبك بدقة.",
 catalog:"الكتالوج والتحليلات في صفحة التنزيلات: petroparsdiyakosanat.loc.cc/downloads.html — أو اكتب اسم الدرجة وسأرسل تحليلها هنا.",
 channels:"قنواتنا: واتساب ‎+98 902 909 0743‎، تلغرام @EhsanRaptorbot ويوتيوب @petroparsdiyakosanat.",
 hours:"راسلنا على واتساب أو تلغرام لرد سريع؛ يجيب فريقنا في ساعات العمل.",
 visit:"مصنعنا في اشتهارد، إيران. الزيارات والاجتماعات تُرتَّب مسبقاً عبر واتساب.",
 order:"خطوات الطلب: ١) اختر الدرجة والكمية والوجهة والتعبئة؛ ٢) أرسل الاستعلام على واتساب/تلغرام؛ ٣) ترد الشركة بالسعر والشروط؛ ٤) تُجهَّز وثائق التصدير وشهادة COA وتُشحن البضاعة.",
 calc:"استخدم حاسبة الحجم والتعبئة في الصفحة الرئيسية. أخبرني بالدرجة والكمية وسأرشدك.",
 complaint:"نأسف للمشكلة. لمعالجة سريعة ودقيقة راسلنا مباشرة على واتساب وسيتابع فريقنا هناك.",
 why:"لماذا نحن: مصنّع مباشر بلا وسيط، تحليل مخبري وشهادة COA لكل دفعة، وثائق تصدير كاملة، فحص SGS/BV عند الطلب وتوريد في معظم منافذ إيران والشرق الأوسط.",
 explain:{v:"اللزوجة هي سماكة الزيت عند 100°C؛ الأعلى يعني زيتاً أسمك لعمل أثقل.",vi:"مؤشر اللزوجة (VI) يبين ثبات السماكة مع تغير الحرارة؛ الأعلى أكثر ثباتاً.",f:"نقطة الوميض هي حرارة اشتعال بخار الزيت؛ الأعلى أمان حراري أفضل.",p:"نقطة الانسكاب هي أدنى حرارة يظل الزيت عندها سائلاً.",c:"يقاس لون زيت الأساس بمقياس ASTM؛ الأقل يعني أفتح.",d:"الكثافة هي كتلة اللتر وتستخدم لتحويل الطن إلى لتر."},
 compare:function(a,b){return "مقارنة "+a+" و"+b+":\n• "+a+": لزوجة "+SPEC[a].v+" cSt، VI "+SPEC[a].vi+"، وميض "+SPEC[a].f+" °C — "+APP.ar[a]+"\n• "+b+": لزوجة "+SPEC[b].v+" cSt، VI "+SPEC[b].vi+"، وميض "+SPEC[b].f+" °C — "+APP.ar[b]},
 recommend:function(g,why){return "لـ"+why+"، الدرجة "+g+" هي الأنسب ("+APP.ar[g]+"). أرسل تحليلها الكامل أم أجهز استعلام سعر؟"},
 cert:"للجودة، تُفحص كل دفعة مخبرياً وتصدر شهادة تحليل COA لتلك الشحنة، وفحص SGS أو Bureau Veritas متاح عند الطلب. بخصوص الشهادات الرسمية مثل ISO 9001، تؤكد الشركة بدقة مع الاستعلام — اسأل على واتساب ليرسلوا لك المستند الصحيح.",
 priceNote:"ستعلن الشركة السعر بعد مراجعة تفاصيل طلبك.",resume:"لمتابعة الاستعلام: ",invalid:"لم أفهم هذه القيمة بشكل صحيح. من فضلك أعدها: ",cancelled:"أُلغي الاستعلام. أنا هنا لأي سؤال آخر.",
 wa:"إرسال عبر واتساب",tg:"إرسال عبر تلغرام",human:"التحدث مع إنسان"},
tr:{dir:"ltr",title:"Petro Pars Asistanı",sub:"Otomatik müşteri desteği",ph:"Sorunuzu yazın…",send:"Gönder",
 greet:"Merhaba! Petro Pars Diyako Sanat'a hoş geldiniz. İran Eshtehard'da geri dönüştürülmüş, yeniden rafine baz yağ SN150, SN180, SN350 ve SN500'ün doğrudan üreticisiyiz. Kaliteler, analiz, ambalaj, ihracat veya numune hakkında sorun.",
 chips:["SN500 analizi","Kaliteler ve kullanım","MOQ ve kapasite","Ambalaj","İhracat belgeleri","Numune iste","Fiyat sorgusu","İletişim"],
 spec:function(g,s){return g+" laboratuvar analizi (geri dönüştürülmüş baz yağ):\n• 100°C'de viskozite: "+s.v+" cSt\n• Viskozite indeksi (VI): "+s.vi+"\n• Parlama noktası: "+s.f+" °C\n• Akma noktası: "+s.p+" °C\n• Renk: "+s.c+"\n• Yoğunluk: "+s.d+" g/cm³\nHer sevkiyatla parti COA'sı verilir."},
 grades:"Dört kalite geri dönüştürülmüş, yeniden rafine baz yağ üretiyoruz:\n• SN150 — "+APP.tr.SN150+"\n• SN180 — "+APP.tr.SN180+"\n• SN350 — "+APP.tr.SN350+"\n• SN500 — "+APP.tr.SN500+"\nTam analiz için kalite adını yazın, örn. “SN350 analizi”.",
 app:function(g){return g+", "+APP.tr[g]+" için uygundur. Tam analizini de gönderebilirim — “"+g+" analizi” yazın."},
 pack:"Ambalaj: dökme (bulk), flexitank, 1000 litrelik IBC, 200 litrelik variller ve ISO tank — teslim alma imkanlarınıza uygun.",
 moq:"Aylık üretim kapasitesi 2.000 ton, minimum sipariş 100 tondur. İran ve Orta Doğu'nun çoğu gümrük noktasında dökme tedarik mümkündür.",
 dest:"Orta Doğu, Asya, Afrika ve dünyaya ihracat yapıyoruz — Pakistan, Afganistan, Türkiye, Irak, Hindistan ve BAE dahil. Varış yerinizi söyleyin, yönlendireyim.",
 docs:"Her sevkiyat için tam ihracat belgeleri hazırlanır: COA (parti analizi), menşe belgesi, çeki listesi ve konşimento (B/L).",
 insp:"Müşteri talebiyle SGS ve Bureau Veritas üçüncü taraf denetimi mümkündür.",
 customs:"Müşterilerimiz için gümrük beyanı ve işlemleri yapılır; İran ve Orta Doğu'nun çoğu gümrüğünde dökme tedarik vardır.",
 recycled:"Ürünümüz geri dönüştürülmüş, yeniden rafine (ikinci rafinasyon) baz yağdır — virgin baz yağ değildir. Laboratuvar analizi ve her sevkiyatta COA ile verilir.",
 loc:"Fabrikamız İran Eshtehard'dadır; İran ve Orta Doğu gümrüklerinin çoğunda dökme tedarik ve dünyaya ihracat yapılır.",
 contact:"Doğrudan iletişim:\n• Fabrika Müdürü: Mohammad Zare\n• WhatsApp: +98 902 909 0743\n• Telegram: @EhsanRaptorbot\n• E-posta: salmansafari1996@gmail.com",
 price0:"Nihai fiyatı inceleme sonrası şirket verir. Hızlı sorgu için birkaç kısa soru soracağım. Hangi kalite? (SN150 / SN180 / SN350 / SN500)",
 priceQ:"Ne kadar miktara ihtiyacınız var? (örn. 100 ton)",priceD:"Teslimat yeri neresi? (şehir/ülke veya gümrük)",priceP:"Ambalaj? (dökme, flexitank, IBC, varil, ISO tank)",
 priceDone:function(a){return "Fiyat sorgunuz hazır:\n• Kalite: "+a.grade+"\n• Miktar: "+a.qty+"\n• Varış: "+a.dest+"\n• Ambalaj: "+a.pack+"\nAşağıdan WhatsApp veya Telegram ile doğrudan gönderin; şirket fiyatla cevap verecek."},
 sample0:"Numune isteği için hangi kalite? (SN150 / SN180 / SN350 / SN500)",sampleD:"Numune nereye gönderilsin? (şehir/ülke)",
 sampleDone:function(a){return "Numune isteği hazır: "+a.grade+", "+a.dest+". Aşağıdan WhatsApp veya Telegram ile gönderin, düzenleyelim."},
 thanks:"Rica ederim! Başka sorunuz var mı?",bye:"Hoşça kalın! Her soru için WhatsApp ve Telegram'dayız.",
 unknown:"Buna ekibimiz kesin cevap vermeli ki hata olmasın. Aşağıdan bir seçenek seçin veya WhatsApp/Telegram'dan doğrudan sorun.",
 company:"Petro Pars Diyako Sanat, İran Eshtehard'da geri dönüştürülmüş, yeniden rafine baz yağın doğrudan üreticisidir — SN150, SN180, SN350 ve SN500, laboratuvar analizi ve sevkiyat başına COA, İran/Orta Doğu gümrüklerinin çoğunda dökme tedarik ve dünya çapında ihracat.",
 process:"Kullanılmış yağ toplanır ve yeniden rafine edilerek (ikinci rafinasyon) doğrulanmış analizli baz yağa dönüşür; her parti laboratuvarda test edilir ve COA verilir.",
 quality:"Kalite, her partinin laboratuvar analiziyle kontrol edilir ve sevkiyat başına COA verilir. Talep üzerine SGS veya Bureau Veritas denetimi mümkündür.",
 payment:"Ödeme şartları, varış ve miktara göre teklifinizle birlikte şirket tarafından kesin olarak onaylanır. Sipariş detaylarınızı paylaşın veya WhatsApp'tan sorun.",
 delivery:"Teslimat ve program; varış, miktar ve ambalaja bağlıdır ve teklifle onaylanır. İran ve Orta Doğu gümrüklerinin çoğunda dökme tedarik vardır.",
 lead:"Hazırlık süresi miktar ve ambalaja bağlıdır; kapasite ayda 2.000 ton, minimum 100 tondur. Kesin süre için WhatsApp'tan sorun.",
 catalog:"Katalog ve analizler indirme sayfamızda: petroparsdiyakosanat.loc.cc/downloads.html — veya kalite adını yazın, analizini burada göndereyim.",
 channels:"Kanallarımız: WhatsApp +98 902 909 0743, Telegram @EhsanRaptorbot ve YouTube @petroparsdiyakosanat.",
 hours:"Hızlı cevap için WhatsApp veya Telegram'dan yazın; ekibimiz çalışma saatlerinde cevap verir.",
 visit:"Fabrikamız İran Eshtehard'dadır. Ziyaret ve toplantılar WhatsApp üzerinden önceden düzenlenir.",
 order:"Sipariş adımları: 1) Kalite, miktar, varış ve ambalajı seçin; 2) Sorguyu WhatsApp/Telegram ile gönderin; 3) Şirket fiyat ve şartlarla cevap verir; 4) İhracat belgeleri ve COA hazırlanır, sevkiyat gönderilir.",
 calc:"Ana sayfadaki hacim ve ambalaj hesaplayıcısını kullanın. Kalite ve miktarı söyleyin, yönlendireyim.",
 complaint:"Sorun için üzgünüz. Hızlı ve kesin çözüm için doğrudan WhatsApp'tan yazın, ekibimiz oradan takip etsin.",
 why:"Neden biz: aracısız doğrudan üretici, parti başına laboratuvar analizi ve COA, tam ihracat belgeleri, talep üzerine SGS/BV denetimi ve İran/Orta Doğu gümrüklerinin çoğunda tedarik.",
 explain:{v:"Viskozite, yağın 100°C'deki kalınlığıdır; yüksek olan daha kalın ve ağır iş içindir.",vi:"Viskozite indeksi (VI), kalınlığın sıcaklıkla ne kadar sabit kaldığını gösterir; yüksek daha kararlıdır.",f:"Parlama noktası, yağ buharının tutuştuğu sıcaklıktır; yüksek daha iyi ısı güvenliği demektir.",p:"Akma noktası, yağın hâlâ aktığı en düşük sıcaklıktır.",c:"Baz yağ rengi ASTM ölçeğiyle ölçülür; düşük daha açık demektir.",d:"Yoğunluk, litre başına kütledir ve ton-litre dönüşümünde kullanılır."},
 compare:function(a,b){return a+" ve "+b+" karşılaştırması:\n• "+a+": viskozite "+SPEC[a].v+" cSt, VI "+SPEC[a].vi+", parlama "+SPEC[a].f+" °C — "+APP.tr[a]+"\n• "+b+": viskozite "+SPEC[b].v+" cSt, VI "+SPEC[b].vi+", parlama "+SPEC[b].f+" °C — "+APP.tr[b]},
 recommend:function(g,why){return why+" için en uygun kalite "+g+" ("+APP.tr[g]+"). Tam analizini göndereyim mi, fiyat sorgusu mu hazırlayayım?"},
 cert:"Kalite için her parti laboratuvarda test edilir ve o sevkiyat için COA verilir; talep üzerine SGS veya Bureau Veritas denetimi mümkündür. ISO 9001 gibi resmi belgeler konusunda şirket sorgunuzla birlikte kesin bilgi verir — doğru belgenin gönderilmesi için WhatsApp'tan sorun.",
 priceNote:"Fiyatı, sipariş detaylarınızı inceledikten sonra şirket bildirecektir.",resume:"Sorgunuza devam etmek için: ",invalid:"Bu değeri doğru anlayamadım. Lütfen tekrar söyleyin: ",cancelled:"Sorgu iptal edildi. Başka sorunuz için buradayım.",
 wa:"WhatsApp ile gönder",tg:"Telegram ile gönder",human:"İnsanla konuş"},
hi:{dir:"ltr",title:"पेट्रो पार्स सहायक",sub:"स्वचालित ग्राहक सहायता",ph:"अपना प्रश्न लिखें…",send:"भेजें",
 greet:"नमस्ते! पेट्रो पार्स डियाको सनात में आपका स्वागत है। हम ईरान के एश्तेहार्ड में पुनर्चक्रित, पुनः-परिष्कृत बेस ऑयल SN150, SN180, SN350 और SN500 के प्रत्यक्ष निर्माता हैं। ग्रेड, विश्लेषण, पैकेजिंग, निर्यात या नमूने के बारे में पूछें।",
 chips:["SN500 विश्लेषण","ग्रेड और उपयोग","MOQ और क्षमता","पैकेजिंग","निर्यात दस्तावेज़","नमूना माँगें","मूल्य पूछताछ","संपर्क करें"],
 spec:function(g,s){return g+" का प्रयोगशाला विश्लेषण (पुनर्चक्रित बेस ऑयल):\n• 100°C पर श्यानता: "+s.v+" cSt\n• श्यानता सूचकांक (VI): "+s.vi+"\n• फ्लैश पॉइंट: "+s.f+" °C\n• पोर पॉइंट: "+s.p+" °C\n• रंग: "+s.c+"\n• घनत्व: "+s.d+" g/cm³\nहर शिपमेंट के साथ बैच COA दिया जाता है।"},
 grades:"हम चार ग्रेड पुनर्चक्रित, पुनः-परिष्कृत बेस ऑयल बनाते हैं:\n• SN150 — "+APP.hi.SN150+"\n• SN180 — "+APP.hi.SN180+"\n• SN350 — "+APP.hi.SN350+"\n• SN500 — "+APP.hi.SN500+"\nपूरे विश्लेषण के लिए ग्रेड का नाम लिखें, जैसे “SN350 विश्लेषण”।",
 app:function(g){return g+" "+APP.hi[g]+" के लिए उपयुक्त है। मैं इसका पूरा विश्लेषण भी भेज सकता हूँ — “"+g+" विश्लेषण” लिखें।"},
 pack:"पैकेजिंग: बल्क, फ्लेक्सीटैंक, 1000-लीटर IBC, 200-लीटर ड्रम और ISO टैंक — आपकी प्राप्ति सुविधाओं के अनुसार।",
 moq:"मासिक उत्पादन क्षमता 2,000 टन है और न्यूनतम ऑर्डर 100 टन है। ईरान और मध्य पूर्व के अधिकांश सीमा-शुल्क बिंदुओं पर बल्क आपूर्ति उपलब्ध है।",
 dest:"हम मध्य पूर्व, एशिया, अफ्रीका और विश्व भर में निर्यात करते हैं — पाकिस्तान, अफगानिस्तान, तुर्की, इराक, भारत और UAE सहित। अपना गंतव्य बताइए, मैं मार्गदर्शन करूँगा।",
 docs:"हर शिपमेंट के लिए पूर्ण निर्यात दस्तावेज़ तैयार होते हैं: COA (बैच विश्लेषण), मूल प्रमाणपत्र, पैकिंग सूची और बिल ऑफ़ लेडिंग (B/L)।",
 insp:"ग्राहक के अनुरोध पर SGS और Bureau Veritas द्वारा तृतीय-पक्ष निरीक्षण उपलब्ध है।",
 customs:"हमारे ग्राहकों के लिए सीमा-शुल्क घोषणा और निकासी का कार्य किया जाता है; ईरान और मध्य पूर्व के अधिकांश बिंदुओं पर बल्क आपूर्ति है।",
 recycled:"हमारा उत्पाद पुनर्चक्रित, पुनः-परिष्कृत (दूसरा परिष्करण) बेस ऑयल है — वर्जिन बेस ऑयल नहीं। यह प्रयोगशाला विश्लेषण और हर शिपमेंट के COA के साथ दिया जाता है।",
 loc:"हमारा कारखाना ईरान के एश्तेहार्ड में है; ईरान और मध्य पूर्व के अधिकांश सीमा-शुल्क बिंदुओं पर बल्क आपूर्ति और विश्व भर में निर्यात होता है।",
 contact:"सीधा संपर्क:\n• फ़ैक्टरी प्रबंधक: Mohammad Zare\n• WhatsApp: +98 902 909 0743\n• Telegram: @EhsanRaptorbot\n• ईमेल: salmansafari1996@gmail.com",
 price0:"अंतिम मूल्य समीक्षा के बाद कंपनी देती है। तेज़ पूछताछ के लिए कुछ छोटे प्रश्न पूछूँगा। कौन-सा ग्रेड? (SN150 / SN180 / SN350 / SN500)",
 priceQ:"आपको कितनी मात्रा चाहिए? (जैसे 100 टन)",priceD:"डिलीवरी गंतव्य कहाँ है? (शहर/देश या सीमा-शुल्क बिंदु)",priceP:"पैकेजिंग? (बल्क, फ्लेक्सीटैंक, IBC, ड्रम, ISO टैंक)",
 priceDone:function(a){return "आपकी मूल्य पूछताछ तैयार है:\n• ग्रेड: "+a.grade+"\n• मात्रा: "+a.qty+"\n• गंतव्य: "+a.dest+"\n• पैकेजिंग: "+a.pack+"\nनीचे WhatsApp या Telegram से सीधे भेजें; कंपनी मूल्य के साथ उत्तर देगी।"},
 sample0:"नमूना अनुरोध के लिए कौन-सा ग्रेड? (SN150 / SN180 / SN350 / SN500)",sampleD:"नमूना कहाँ भेजा जाए? (शहर/देश)",
 sampleDone:function(a){return "नमूना अनुरोध तैयार है: "+a.grade+", "+a.dest+"। नीचे WhatsApp या Telegram से भेजें, हम व्यवस्था करेंगे।"},
 thanks:"आपका स्वागत है! कुछ और?",bye:"अलविदा! किसी भी प्रश्न के लिए हम WhatsApp और Telegram पर हैं।",
 unknown:"इसका सटीक उत्तर हमारी टीम को देना चाहिए ताकि कोई गलती न हो। नीचे विकल्प चुनें या WhatsApp/Telegram पर सीधे पूछें।",
 company:"पेट्रो पार्स डियाको सनात ईरान के एश्तेहार्ड में पुनर्चक्रित, पुनः-परिष्कृत बेस ऑयल का प्रत्यक्ष निर्माता है — SN150, SN180, SN350 और SN500, प्रयोगशाला विश्लेषण और हर शिपमेंट के COA के साथ, ईरान/मध्य पूर्व के अधिकांश सीमा-शुल्क बिंदुओं पर बल्क आपूर्ति और विश्वव्यापी निर्यात।",
 process:"प्रयुक्त तेल एकत्र करके पुनः-परिष्कृत (दूसरा परिष्करण) किया जाता है जिससे सत्यापित विश्लेषण वाला बेस ऑयल बनता है; हर बैच का प्रयोगशाला परीक्षण होता है और COA दिया जाता है।",
 quality:"गुणवत्ता हर बैच के प्रयोगशाला विश्लेषण से नियंत्रित होती है और हर शिपमेंट पर COA दिया जाता है। अनुरोध पर SGS या Bureau Veritas निरीक्षण उपलब्ध है।",
 payment:"भुगतान शर्तें गंतव्य और मात्रा के अनुसार आपके कोटेशन के साथ कंपनी द्वारा निश्चित की जाती हैं। ऑर्डर विवरण साझा करें या WhatsApp पर पूछें।",
 delivery:"डिलीवरी और समय गंतव्य, मात्रा और पैकेजिंग पर निर्भर है और कोटेशन के साथ निश्चित होता है। ईरान और मध्य पूर्व के अधिकांश बिंदुओं पर बल्क आपूर्ति है।",
 lead:"तैयारी का समय मात्रा और पैकेजिंग पर निर्भर है; क्षमता 2,000 टन/माह, न्यूनतम 100 टन। सटीक समय के लिए WhatsApp पर पूछें।",
 catalog:"कैटलॉग और विश्लेषण डाउनलोड पेज पर हैं: petroparsdiyakosanat.loc.cc/downloads.html — या ग्रेड का नाम लिखें, मैं विश्लेषण यहीं भेजूँगा।",
 channels:"हमारे चैनल: WhatsApp +98 902 909 0743, Telegram @EhsanRaptorbot और YouTube @petroparsdiyakosanat।",
 hours:"तेज़ उत्तर के लिए WhatsApp या Telegram पर संदेश भेजें; हमारी टीम कार्य समय में उत्तर देती है।",
 visit:"हमारा कारखाना ईरान के एश्तेहार्ड में है। यात्रा और बैठक WhatsApp से पहले तय होती है।",
 order:"ऑर्डर के चरण: 1) ग्रेड, मात्रा, गंतव्य और पैकेजिंग चुनें; 2) पूछताछ WhatsApp/Telegram से भेजें; 3) कंपनी मूल्य और शर्तों के साथ उत्तर देती है; 4) निर्यात दस्तावेज़ और COA तैयार होकर शिपमेंट भेजा जाता है।",
 calc:"होमपेज पर वॉल्यूम और पैकेजिंग कैलकुलेटर उपयोग करें। ग्रेड और मात्रा बताइए, मैं मार्गदर्शन करूँगा।",
 complaint:"समस्या के लिए क्षमा करें। तेज़ और सटीक समाधान के लिए सीधे WhatsApp पर संदेश भेजें, हमारी टीम वहाँ अनुसरण करेगी।",
 why:"हम क्यों: बिना बिचौलिये प्रत्यक्ष निर्माता, हर बैच का प्रयोगशाला विश्लेषण और COA, पूर्ण निर्यात दस्तावेज़, अनुरोध पर SGS/BV निरीक्षण और ईरान/मध्य पूर्व के अधिकांश बिंदुओं पर आपूर्ति।",
 explain:{v:"श्यानता 100°C पर तेल की मोटाई है; अधिक मतलब गाढ़ा तेल, भारी काम के लिए।",vi:"श्यानता सूचकांक (VI) बताता है कि तापमान बदलने पर मोटाई कितनी स्थिर रहती है; अधिक अधिक स्थिर।",f:"फ्लैश पॉइंट वह तापमान है जहाँ तेल वाष्प जलता है; अधिक बेहतर ताप सुरक्षा।",p:"पोर पॉइंट सबसे कम तापमान है जिस पर तेल बहता है।",c:"बेस ऑयल का रंग ASTM पैमाने पर मापा जाता है; कम मतलब हल्का।",d:"घनत्व प्रति लीटर द्रव्यमान है और टन को लीटर में बदलने में उपयोग होता है।"},
 compare:function(a,b){return a+" बनाम "+b+":\n• "+a+": श्यानता "+SPEC[a].v+" cSt, VI "+SPEC[a].vi+", फ्लैश "+SPEC[a].f+" °C — "+APP.hi[a]+"\n• "+b+": श्यानता "+SPEC[b].v+" cSt, VI "+SPEC[b].vi+", फ्लैश "+SPEC[b].f+" °C — "+APP.hi[b]},
 recommend:function(g,why){return why+" के लिए ग्रेड "+g+" सबसे उपयुक्त है ("+APP.hi[g]+")। पूरा विश्लेषण भेजूँ या मूल्य पूछताछ तैयार करूँ?"},
 cert:"गुणवत्ता के लिए हर बैच का प्रयोगशाला परीक्षण होता है और उस शिपमेंट का COA दिया जाता है; अनुरोध पर SGS या Bureau Veritas निरीक्षण उपलब्ध है। ISO 9001 जैसे आधिकारिक प्रमाणपत्रों के बारे में कंपनी पूछताछ के साथ सटीक जानकारी देगी — सही दस्तावेज़ के लिए WhatsApp पर पूछें।",
 priceNote:"आपके ऑर्डर विवरण की समीक्षा के बाद कंपनी मूल्य बताएगी।",resume:"पूछताछ जारी रखने के लिए: ",invalid:"यह मान सही से समझ नहीं आया। कृपया फिर बताइए: ",cancelled:"पूछताछ रद्द हुई। किसी अन्य प्रश्न के लिए मैं यहाँ हूँ।",
 wa:"WhatsApp पर भेजें",tg:"Telegram पर भेजें",human:"इंसान से बात करें"}};
/* intent keywords (normalized, lowercase) */
var KW=[
["complaint",["شکایت","خراب","مشکل دارم","ناراضی","complaint","problem","damaged","wrong","شكوى","مشكله","şikayet","sorun","शिकायत","समस्या"]],
["payment",["پرداخت","شرایط پرداخت","پیش پرداخت","اعتباری","payment","pay","lc","letter of credit","دفع","شروط الدفع","ödeme","भुगतान"]],
["lead",["چند روز","زمان آماده","کی آماده","lead time","how long","delivery time","كم يوم","مدة","kaç gün","süre","कितने दिन"]],
["delivery",["تحویل","ارسال","حمل","delivery","shipping","transport","تسليم","شحن","teslimat","nakliye","डिलीवरी","परिवहन"]],
["catalog",["کاتالوگ","دانلود","catalog","download","pdf","كتالوج","تنزيل","katalog","indir","कैटलॉग","डाउनलोड"]],
["channels",["یوتیوب","کانال","youtube","channel","قناه","يوتيوب","kanal","चैनल","यूट्यूब"]],
["visit",["بازدید","جلسه","ملاقات","visit","meeting","زياره","اجتماع","ziyaret","toplantı","यात्रा","बैठक"]],
["process",["تولید چطور","فرآیند","چطور ساخته","how is it made","process","refining process","عمليه","كيف يصنع","üretim süreci","nasıl üretilir","प्रक्रिया","कैसे बनता"]],
["quality",["کیفیت","آزمایشگاه","کنترل کیفیت","quality","lab","laboratory","جوده","مختبر","kalite kontrol","laboratuvar","गुणवत्ता","प्रयोगशाला"]],
["company",["شرکت","درباره شما","معرفی","about","company","who are you","شركه","عنكم","şirket","hakkında","कंपनी","बारे में"]],
["order",["سفارش چطور","چطور سفارش","مراحل خرید","how to order","ordering","order steps","كيف اطلب","nasıl sipariş","sipariş adımları","ऑर्डर कैसे"]],
["calc",["محاسبه","حجم","لیتر","calculator","calculate","volume","litre","liter","حاسبه","حجم","hesap","hacim","कैलकुलेटर","आयतन"]],
["hours",["ساعات کاری","کی پاسخ","working hours","open hours","ساعات العمل","çalışma saatleri","कार्य समय"]],
["why",["چرا شما","مزیت","why you","advantage","لماذا انتم","neden siz","avantaj","क्यों आप"]],
["compare",["مقایسه","تفاوت","فرق","compare","difference","vs","مقارنه","فرق","karşılaştır","fark","तुलना","अंतर"]],
["price",["قیمت","نرخ","چند","قیمط","بهاش","قیمتش","ارزون","تخفیف","استعلام","price","cost","quote","quotation","how much","سعر","کم سعر","استعلام سعر","fiyat","ücret","ne kadar","मूल्य","कीमत","दाम","कितना","कितने का","कितने में"]],
["sample",["نمونه","سمپل","نمونهش","sample","عینه","numune","नमूना"]],
["spec",["آنالیز","انالیز","مشخصات","مشخصاط","آنالیزش","ویسکوزیته","فلش","چگالی","رنگ","نقطه","analysis","spec","viscosity","flash","density","pour","color","coa","تحلیل","مواصفات","لزوجه","کثافه","analiz","viskozite","yoğunluk","विश्लेषण","श्यानता","घनत्व"]],
["app",["کاربرد","مناسب","استفاده","application","use for","suitable","تطبیق","استخدام","مناسب","kullanım","uygun","उपयोग","उपयुक्त"]],
["grades",["گرید","انواع","محصول","grade","product","درجات","منتج","kalite","ürün","ग्रेड","उत्पाद"]],
["pack",["بسته بندی","بسته‌بندی","بستهبندی","پکینگ","فله","فلکسی","بشکه","packag","bulk","flexi","ibc","drum","iso tank","تعبئه","سائب","برامیل","ambalaj","dökme","varil","पैकेजिंग","बल्क","ड्रम"]],
["moq",["حداقل","ظرفیت","تولید ماهانه","moq","minimum","capacity","production","حد أدنى","الحد الأدنى","طاقه","إنتاج","minimum","kapasite","üretim","न्यूनतम","क्षमता","उत्पादन"]],
["docs",["سند","اسناد","مدرک","مدارک","مستندات","گواهی مبدأ","بارنامه","document","certificate of origin","packing list","bill of lading","وثائق","شهاده منشأ","بولیصه","belge","menşe","konşimento","दस्तावेज़","प्रमाणपत्र"]],
["cert",["iso","ایزو","گواهی","certificate","certification","شهاده","شهادة","sertifika","belgesi","आईएसओ"]],
["insp",["بازرسی","sgs","bureau veritas","inspection","فحص","معاینه","denetim","निरीक्षण"]],
["customs",["گمرک","ترخیص","اظهار","customs","clearance","جمرک","تخلیص","gümrük","सीमा शुल्क","कस्टम"]],
["dest",["صادرات","مقصد","کشور","export","destination","ship to","deliver","تصدیر","وجهه","ihracat","varış","निर्यात","गंतव्य"]],
["recycled",["بازیافتی","ویرجین","بکر","تصفیه دوم","recycl","virgin","re-refin","معاد","بکر","geri dönüş","virgin","पुनर्चक्रित","वर्जिन"]],
["loc",["کجاست","آدرس کارخانه","موقعیت","where","location","address","factory","أین","عنوان","مصنع","nerede","adres","fabrika","कहाँ","पता","कारखाना"]],
["contact",["تماس","شماره تماس","شماره تلفن","شماره واتساپ","شماره","تلفن","واتساپ","تلگرام","ایمیل","موبایل","راه ارتباطی","چطور تماس","contact number","phone number","whatsapp number","how can i contact","contact","phone","whatsapp","telegram","email","رقم الهاتف","رقم التواصل","رقم الواتساب","كيف اتواصل","كيف أتواصل","أتواصل","تواصل معكم","كيف اتصل","اتصل بكم","اتصال","هاتف","واتساب","تلغرام","تيليغرام","بريد","جوال","iletişim numarası","telefon numarası","whatsapp numarası","nasıl ulaşabilirim","iletişim","telefon","whatsapp","telegram","e-posta","संपर्क नंबर","फ़ोन नंबर","फोन नंबर","व्हाट्सएप नंबर","संपर्क कैसे","संपर्क","फ़ोन","फोन","व्हाट्सएप","टेलीग्राम","ईमेल"]],
["thanks",["ممنون","تشکر","مرسی","thank","شکرا","teşekkür","धन्यवाद","शुक्रिया"]],
["bye",["خداحافظ","bye","goodbye","مع السلامه","hoşça","अलविदा"]],
["greet",["سلام","درود","hello","hi ","hey","مرحبا","أهلا","merhaba","selam","नमस्ते","हैलो"]]];
function norm(s){return (" "+s.toLowerCase()+" ")
 .replace(/[ً-ٰٟ]/g,"").replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/ة/g,"ه")
 .replace(/[۰-۹]/g,function(c){return "۰۱۲۳۴۵۶۷۸۹".indexOf(c)})
 .replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c)})
 .replace(/sn\s*-?\s*(150|180|350|500)/g,"sn$1")
 .replace(/[\u200c\u0640]/g," ").replace(/([^\d])\1{2,}/g,"$1$1")
 .replace(/قیمط/g,"قیمت").replace(/انالیز/g,"آنالیز").replace(/مشخصاط/g,"مشخصات")
 .replace(/ویسکوزیتهه/g,"ویسکوزیته").replace(/viscocity/g,"viscosity")
 .replace(/analisys/g,"analysis").replace(/packeging/g,"packaging");}
function detectLang(s,cur){
 if(/[\u0900-\u097F]/.test(s))return "hi";
 if(/[çğışöüİ]/i.test(s)||/\b(fiyat|merhaba|teşekkür|ambalaj|kalite|telefon|iletişim|numarası|numune|istiyorum)\b/i.test(s)||/ne kadar/i.test(s))return "tr";
 if(/[\u0600-\u06FF]/.test(s)){
   if(/(مرحبا|شكرا|سعر|تحليل|تعبئة|تصدير|عينة|وثائق|اتصل|هل|لديكم|شهادة|كمية|سائب|براميل|طن|تركيا|العراق|رقم|هاتف|تواصل|واتساب|مواصفات|الحد الأدنى|للطلب|ما هو|ما هي|أريد|اريد|كم سعر|كم رقم|المستندات|الوثائق)/.test(s))return "ar";
   return "fa";}
 if(/[a-z]/i.test(s.replace(/sn\s*-?\s*\d+/gi,"").replace(/\b(coa|sgs|ibc|iso|b\/l)\b/gi,"").replace(/\d+/g,"")))return "en";
 return cur;}
function gradeOf(s){var m=s.match(/sn(150|180|350|500)/);return m?("SN"+m[1]):null;}
function intentOf(s){for(var i=0;i<KW.length;i++){var ks=KW[i][1];
  for(var j=0;j<ks.length;j++){if(s.indexOf(ks[j])>-1)return KW[i][0];}}return null;}
/* parse grade/quantity/destination/packaging already given in a message,
   so the price/sample flow only asks for what is actually missing */
var DESTS=["ترکیه","turkey","türkiye","ترکیا","پاکستان","pakistan","باکستان","افغانستان","afghanistan","عراق","iraq","هند","india","امارات","uae","الإمارات","الامارات","دبی","dubai","عمان","oman","قطر","qatar","کویت","kuwait","عربستان","saudi","آذربایجان","azerbaijan","ازبکستان","uzbekistan","ترکمنستان","turkmenistan","قزاقستان","kazakhstan","روسیه","russia","چین","china","کنیا","kenya","نیجریه","nigeria","گرجستان","georgia","ارمنستان","armenia","تاجیکستان","tajikistan","قرقیزستان","kyrgyzstan","تركيا","العراق","الهند","باكستان","तुर्की","इराक","पाकिस्तान","अफगानिस्तान","भारत","दुबई","چابهار","دوغارون","dogharon","ریمدان","rimdan","بندرعباس","تهران","tehran"];
var PACKS=[[{fa:"فله",en:"bulk",ar:"سائب",tr:"dökme",hi:"बल्क"},["فله","bulk","سائب","dökme","बल्क","تانکر فله"]],
[{fa:"فلکسی‌تانک",en:"flexitank",ar:"فليكسي تانك",tr:"flexitank",hi:"फ्लेक्सीटैंक"},["فلکسی","flexi","فلیکسی"]],
[{fa:"IBC",en:"IBC",ar:"IBC",tr:"IBC",hi:"IBC"},["ibc"]],
[{fa:"بشکه",en:"drums",ar:"برامیل",tr:"varil",hi:"ड्रम"},["بشکه","drum","برامیل","varil","ड्रम","درام"]],
[{fa:"ایزوتانک",en:"ISO tank",ar:"إيزو تانك",tr:"ISO tank",hi:"ISO टैंक"},["ایزوتانک","ایزو تانک","iso tank","isotank","إیزو"]]];
var NOTDEST=["چقدر","است","قیمت","نرخ","برای","به","از","تن","tons","ton","فله","bulk","فلکسی","ibc","بشکه","drum","ایزوتانک","نمونه","سمپل","نمونهش","استعلام","میخواهم","می‌خواهم","لطفا","لطفاً","please","price","how","much"];
function qtyTons(numStr,unit){var n=parseFloat(String(numStr).replace(/[,٬]/g,""));if(!isFinite(n))return NaN;
 if(/^(kg|کیلوگرم|کیلو)$/i.test(unit))n=n/1000;return n;}
function qtyOk(numStr,unit){var n=qtyTons(numStr,unit);return isFinite(n)&&n>0&&n<=100000;}
function qtyStringOk(q){if(!q)return false;var m=String(q).trim().match(/^(-?\d[\d,٬]*(?:\.\d+)?)\s*(تن|tons?|tonnes?|طن|टन|kg|کیلوگرم|کیلو|t)$/i);
 return !!m&&qtyOk(m[1],m[2]);}
function parseDetails(s,lg){
 var out={},x=s.replace(/sn(150|180|350|500)/g," ");
 var q=x.match(/(-?\d[\d,٬]*(?:\.\d+)?)\s*(تن|tons?|tonnes?|طن|टन|kg|کیلوگرم|کیلو|t\b)/);
 if(q&&qtyOk(q[1],q[2]))out.qty=q[0].trim();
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
"#ppChat{position:fixed;inset-inline-start:18px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:97;box-sizing:border-box;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100dvh - 120px));max-height:calc(100dvh - 80px);display:none;flex-direction:column;border-radius:20px;overflow:hidden;box-shadow:0 30px 70px -20px rgba(0,0,0,.6);background:#fff;color:#14232a;font-family:inherit}"+
"#ppChat.open{display:flex}"+
".float-btns{transition:opacity .2s ease,visibility .2s}"+
"body.ppChatOpen .float-btns,body.ppChatOpen .float-btn{opacity:0!important;visibility:hidden!important;pointer-events:none!important}"+
"html[data-theme=dark] #ppChat{background:#12262b;color:#eef6f7}"+
"#ppChatHead{flex:0 0 auto;background:linear-gradient(135deg,#0e7c86,#0a4d55);color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}"+
"#ppChatHead b{font-size:16px;display:block}#ppChatHead small{opacity:.85;font-size:12px}"+
"#ppChatClose{margin-inline-start:auto;background:rgba(255,255,255,.18);border:0;color:#fff;width:40px;height:40px;min-width:40px;min-height:40px;border-radius:50%;cursor:pointer;font-size:16px}"+
"#ppMsgs{flex:1 1 auto;min-height:0;overflow-y:auto;padding:18px 14px 14px;scroll-padding-top:18px;display:flex;flex-direction:column;align-content:flex-start;gap:10px;background:#f4f8f8}"+
".ppLine{display:block;unicode-bidi:plaintext}"+
"html[data-theme=dark] #ppMsgs{background:#0d1d21}"+
".ppMsg{max-width:86%;padding:10px 13px;border-radius:16px;line-height:1.75;font-size:14.5px;white-space:pre-wrap;word-break:break-word}"+
".ppLtr{direction:ltr;unicode-bidi:isolate}"+
".ppBot{align-self:flex-start;background:#fff;border:1px solid #dde8e8;border-start-start-radius:4px}"+
"html[data-theme=dark] .ppBot{background:#1a343a;border-color:#27474f}"+
".ppUser{align-self:flex-end;background:#0e7c86;color:#fff;border-end-end-radius:4px}"+
".ppChips{flex:0 0 auto;display:flex;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;gap:7px;padding:10px 18px;scroll-padding-inline:18px;-webkit-overflow-scrolling:touch;background:#f4f8f8;scrollbar-width:thin;-webkit-mask-image:linear-gradient(to left,transparent,#000 14px,#000 calc(100% - 14px),transparent);mask-image:linear-gradient(to left,transparent,#000 14px,#000 calc(100% - 14px),transparent)}"+
"html[data-theme=dark] .ppChips{background:#0d1d21}"+
".ppChip{flex:0 0 auto;white-space:nowrap;min-height:40px;border:1px solid #0e7c86;color:#0a5a62;background:#fff;border-radius:999px;padding:8px 14px;font-size:13px;cursor:pointer;font-family:inherit}"+
"html[data-theme=dark] .ppChip{background:#1a343a;color:#9fd8de}"+
".ppLinks{display:flex;gap:8px;flex-wrap:wrap}.ppLinks a{flex:1;display:flex;align-items:center;justify-content:center;min-height:44px;text-align:center;padding:10px;border-radius:12px;color:#fff!important;text-decoration:none;font-weight:700;font-size:14px}"+
"#ppForm{flex:0 0 auto;display:flex;gap:8px;padding:10px;border-top:1px solid #dde8e8;background:#fff}"+
"html[data-theme=dark] #ppForm{background:#12262b;border-color:#27474f}"+
"#ppInput{flex:1;border:1px solid #c9dcdc;border-radius:999px;padding:10px 14px;font-size:14.5px;font-family:inherit;background:transparent;color:inherit;min-width:0}"+
"#ppSend{border:0;border-radius:999px;background:#0e7c86;color:#fff;padding:0 18px;min-height:44px;font-weight:700;cursor:pointer;font-family:inherit}"+
"#ppInput{min-height:44px}"+
".ppTyping{display:inline-flex;gap:4px}.ppTyping i{width:7px;height:7px;border-radius:50%;background:#0e7c86;animation:ppB 1s infinite}.ppTyping i:nth-child(2){animation-delay:.15s}.ppTyping i:nth-child(3){animation-delay:.3s}"+
"@keyframes ppB{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}"+
"@media(max-width:640px){#ppChatBtn{inset-inline-start:12px;width:44px;height:44px;bottom:calc(12px + env(safe-area-inset-bottom,0px))}#ppChatBtn svg{width:24px;height:24px}#ppChat{inset-inline-start:12px;bottom:calc(66px + env(safe-area-inset-bottom,0px))}"+
".float-btns{gap:8px!important;inset-inline-end:12px!important;bottom:calc(12px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))!important}"+
".float-btn{width:44px!important;height:44px!important}.float-btn svg{width:24px!important;height:24px!important;margin:0 10px!important}"+
"body{padding-bottom:132px}}";
document.head.appendChild(css);
var lang=(function(){try{var q=new URLSearchParams(location.search).get("lang");if(L[q])return q;}catch(e){}
 var h=(document.documentElement.lang||"").slice(0,2);if(L[h])return h;
 try{var s=localStorage.getItem("petropars-lang");if(L[s])return s;}catch(e){}
 return "en";})();
var btn=document.createElement("button");btn.id="ppChatBtn";btn.type="button";
btn.setAttribute("aria-label",L[lang].title);btn.title=L[lang].title;btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","ppChat");
btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="2.6"/></svg><span class="ppDot"></span>';
var panel=document.createElement("div");panel.id="ppChat";panel.setAttribute("role","dialog");panel.setAttribute("aria-labelledby","ppTitle");
panel.innerHTML='<div id="ppChatHead"><div><b id="ppTitle"></b><small id="ppSub"></small></div><button id="ppChatClose" type="button" aria-label="Close">✕</button></div>'+
'<div id="ppMsgs" aria-live="polite" aria-atomic="false"></div><div class="ppChips" id="ppChips"></div>'+
'<form id="ppForm"><input id="ppInput" autocomplete="off"><button id="ppSend" type="submit"></button></form>';
document.body.appendChild(btn);document.body.appendChild(panel);
var msgs=panel.querySelector("#ppMsgs"),chips=panel.querySelector("#ppChips"),
    input=panel.querySelector("#ppInput"),started=false,flow=null;
function applyLang(){var t=L[lang];panel.dir=t.dir;
 panel.querySelector("#ppTitle").textContent=t.title;
 panel.querySelector("#ppSub").textContent=t.sub;
 input.placeholder=t.ph;input.setAttribute("aria-label",t.ph);panel.querySelector("#ppSend").textContent=t.send;
 btn.setAttribute("aria-label",t.title);btn.title=t.title;renderChips();}
function renderChips(){chips.innerHTML="";L[lang].chips.forEach(function(c){
 var b=document.createElement("button");b.type="button";b.className="ppChip";setRich(b,c);
 b.onclick=function(){ask(c);};chips.appendChild(b);});}
/* in RTL answers wrap numeric ranges/units/Latin terms in LTR-isolated spans
   so e.g. 8.4–8.9 cSt never displays reversed as 8.9–8.4 */
/* Phone FIRST as one token: if +98 / 902 / 909 / 0743 were separate LTR
   isolates, RTL layout would display the groups reversed (Ehsan, 2026-12-27). */
var PHONE_RE=/(^|[^\d۰-۹٠-٩])(?:(?:\+|00)?[9۹٩][\s-]?[8۸٨][\s-]?|[0۰٠][\s-]?)?[9۹٩][\s-]?[0۰٠][\s-]?[2۲٢][\s-]?[9۹٩][\s-]?[0۰٠][\s-]?[9۹٩][\s-]?[0۰٠][\s-]?[7۷٧][\s-]?[4۴٤][\s-]?[3۳٣](?![\d۰-۹٠-٩])/g;
var LTR_RE=/(\+98 902 909 0743|\+\d{1,3}(?:[ -]\d{2,4}){2,4}|[۰-۹٠-٩]+\s*°C|ISO\s*\d{4}|SN\d{3}|@[\w.]+|[-−+]?\d{1,3}(?:,\d{3})+(?:\.\d+)?|[-−+]?\d+(?:\.\d+)?(?:\s*[–-]\s*[-−+]?\d+(?:\.\d+)?)?(?:\s*(?:cSt|°C|g\/cm³|%))?|°C|[A-Za-z][A-Za-z0-9@._\/-]*(?:\s+(?:[A-Za-z][A-Za-z0-9@._\/-]*|\d[\d.]*))*)/g;
function setRich(el,text){
 text=String(text).replace(PHONE_RE,"$1+98 902 909 0743")
   .replace(/(\d+(?:\.\d+)?)\s*°C\s*[-−]/g,"−$1 °C")
   .replace(/°C\s*[-−]\s*(\d+(?:\.\d+)?)/g,"−$1 °C");
 if(L[lang].dir!=="rtl"){el.textContent=text;return;}
 if(text.indexOf("\n")>-1){el.textContent="";text.split("\n").forEach(function(line){
   var dv=document.createElement("div");dv.className="ppLine";dv.dir="rtl";setRich(dv,line);el.appendChild(dv);});return;}
 el.textContent="";var last=0,m;LTR_RE.lastIndex=0;
 while((m=LTR_RE.exec(text))!==null){
   if(m.index>last)el.appendChild(document.createTextNode(text.slice(last,m.index)));
   var sp=document.createElement("span");sp.className="ppLtr";sp.dir="ltr";sp.style.unicodeBidi="isolate";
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
 a.style.background="#147a3c";a.textContent=t.wa;
 var b=document.createElement("a");b.href=TG;b.style.background="#14719e";b.textContent=t.tg;
 b.addEventListener("click",function(){try{
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).catch(function(){});
   var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
   document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}ta.remove();
 }catch(e){}});
 row.appendChild(a);row.appendChild(b);d.appendChild(row);
 msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
function reply(text,links){var ty=add("","bot");
 ty.innerHTML='<span class="ppTyping"><i></i><i></i><i></i></span>';
 msgs.scrollTop=msgs.scrollHeight;
 setTimeout(function(){ty.remove();if(links)addLinks(text);else add(text,"bot");},650);}

var ctx={grade:null};
var APPKEY=[
["SN150",["هیدرولیک","hydraulic","هيدروليك","hidrolik","हाइड्रोलिक","نساجی","textile","نسيج","tekstil","टेक्सटाइल"]],
["SN180",["موتور سبک","light engine","محرك خفيف","hafif motor","हल्के इंजन"]],
["SN350",["دنده","gear","ترس","dişli","गियर","موتور متوسط","medium engine"]],
["SN500",["سنگین","heavy","دریایی","marine","ثقيل","بحري","ağır","deniz","भारी","समुद्री"]]];
function recommendOf(s){for(var i=0;i<APPKEY.length;i++)
 for(var j=0;j<APPKEY[i][1].length;j++)
  if(s.indexOf(APPKEY[i][1][j])>-1)return APPKEY[i][0];return null;}
function termOf(s){
 if(/شاخص ویسکوزیته|viscosity index|\bvi\b|مؤشر اللزوجة|viskozite indeksi|श्यानता सूचकांक/.test(s))return "vi";
 if(/ویسکوزیته|viscosity|لزوجة|اللزوجة|viskozite|श्यानता/.test(s))return "v";
 if(/اشتعال|flash|وميض|parlama|फ्लैश/.test(s))return "f";
 if(/ریزش|pour|انسكاب|akma|पोर/.test(s))return "p";
 if(/چگالی|density|كثافة|yoğunluk|घनत्व/.test(s))return "d";
 if(/رنگ|color|colour|لون|renk|रंग/.test(s))return "c";
 return null;}
function gradesOf(s){var out=[],m,re=/sn(150|180|350|500)/g;
 while((m=re.exec(s))!==null){var g="SN"+m[1];if(out.indexOf(g)<0)out.push(g);}return out;}
function intentsOf(s){var out=[];
 for(var i=0;i<KW.length;i++)for(var j=0;j<KW[i][1].length;j++)
  if(s.indexOf(KW[i][1][j])>-1){if(out.indexOf(KW[i][0])<0)out.push(KW[i][0]);break;}
 return out;}
function textFor(it,g,s){var t=L[lang];
 switch(it){
  case "spec":return g?t.spec(g,SPEC[g]):t.grades;
  case "app":return g?t.app(g):t.grades;
  case "grades":return t.grades;case "pack":return t.pack;
  case "moq":return t.moq;case "docs":return t.docs;
  case "insp":return t.insp;case "customs":return t.customs;
  case "dest":return t.dest;case "recycled":return t.recycled;
  case "loc":return t.loc;case "contact":return t.contact;
  case "company":return t.company;case "process":return t.process;
  case "quality":return t.quality;case "cert":return t.cert;case "payment":return t.payment;
  case "delivery":return t.delivery;case "lead":return t.lead;
  case "catalog":return t.catalog;case "channels":return t.channels;
  case "visit":return t.visit;case "order":return t.order;
  case "calc":return t.calc;case "complaint":return t.complaint;
  case "why":return t.why;case "hours":return t.hours;
  case "thanks":return t.thanks;case "bye":return t.bye;
  case "greet":return t.greet;}
 return null;}

/* ---- flow safety: a question asked mid-flow is answered, never recorded
   as a field value; field values are validated against allowed sets ---- */
var ANSWER_INTENTS=["complaint","cert","payment","lead","delivery","catalog","channels","visit","process","quality","company","order","calc","hours","why","compare","spec","app","grades","pack","dest","moq","docs","insp","customs","recycled","loc","contact","thanks","bye","greet"];
function isQuestionMsg(raw,s){
 return /[؟?]/.test(raw)||/(^|\s)(آیا|چرا|چطور|چگونه|چیست|چیه|کدام|کجا|کی|چقدر|دارید|میشه|می‌شود|هل|لماذا|كيف|متى|أين|do you|can you|is there|are there|what|why|how|when|where|which|neden|nasıl|hangi|var mı|क्या|क्यों|कैसे|कब|कहाँ)(?=\s|[؟?.,،؛:]|$)/.test(s);}
function promptFor(step){var t=L[lang];
 if(step==="grade")return flow.kind==="price"?t.price0:t.sample0;
 if(step==="qty")return t.priceQ;
 if(step==="dest")return flow.kind==="price"?t.priceD:t.sampleD;
 return t.priceP;}
function missingStep(){var a=flow.a;
 if(!a.grade)return "grade";
 if(flow.kind==="price"&&!a.qty)return "qty";
 if(!a.dest)return "dest";
 if(flow.kind==="price"&&!a.pack)return "pack";
 return null;}
function validQty(s){var pd=parseDetails(s,lang);
 if(pd.qty)return pd.qty;
 var m=s.trim().match(/^(\d+(?:\.\d+)?)$/);
 if(m){var n=parseFloat(m[1]);
   if(n>0&&n<=100000)return m[1]+" "+({fa:"تن",en:"tons",ar:"طن",tr:"ton",hi:"टन"})[lang];}
 return null;}
function validDest(raw,s){var v=raw.trim().replace(/[؟?.,،؛:]+$/,"").replace(/\s+/g," ");
 if(!v||v.length>40||v.split(" ").length>4)return null;
 if(/[؟?]/.test(raw)||/[\d۰-۹٠-٩]/.test(v))return null;
 if(isQuestionMsg(raw,s))return null;
 var its=intentsOf(s);
 for(var i=0;i<its.length;i++)if(ANSWER_INTENTS.indexOf(its[i])>-1)return null;
 if(!/[A-Za-z\u0600-\u06FF\u0900-\u097Fçğışöüİ]/.test(v))return null;
 if(/^[a-z]/.test(v))v=v.charAt(0).toUpperCase()+v.slice(1);
 return v;}
function interruptText(raw,s,its,g){var t=L[lang],useG=g||ctx.grade;
 if(/(^|\s)iso(\s|$|\d)|ایزو/.test(s)&&s.indexOf("iso tank")<0&&s.indexOf("ایزوتانک")<0)return t.cert;
 var gs=gradesOf(s);
 if(gs.length>=2&&(its.indexOf("compare")>-1||its.indexOf("spec")>-1))
   return t.compare(gs[0],gs[1]);
 var term=termOf(s);
 if(term){var ex=t.explain[term];
   if(useG)ex+="\n"+useG+": "+SPEC[useG][term]+(term==="v"?" cSt":term==="f"||term==="p"?" °C":term==="d"?" g/cm³":"");
   return ex;}
 var rec=recommendOf(s);
 if(rec&&!g&&(its.indexOf("app")>-1||its.indexOf("grades")>-1))
   return t.recommend(rec,raw.trim().slice(0,60));
 var texts=[];
 for(var i=0;i<its.length&&texts.length<2;i++){
   if(its[i]==="price"||its[i]==="sample")continue;
   var tx=textFor(its[i],useG,s);
   if(tx&&texts.indexOf(tx)<0)texts.push(tx);}
 if(texts.length)return texts.join("\n\n");
 if(g)return t.spec(g,SPEC[g]);
 return t.unknown;}
function flowInterrupt(raw,s,its,g){var t=L[lang];
 /* merge only explicit details volunteered alongside the question;
    a pure question about the current field records nothing */
 var pd=parseDetails(s,lang);
 var pureQ=isQuestionMsg(raw,s)&&!/[,،;؛]/.test(raw);
 if(pd.qty)mergeParsed({qty:pd.qty});
 if(pd.dest&&validDest(pd.dest,norm(pd.dest)))mergeParsed({dest:pd.dest});
 if(pd.pack&&!(pureQ&&flow.step==="pack"))mergeParsed({pack:pd.pack});
 var ans=interruptText(raw,s,its,g);
 var miss=missingStep();
 if(!miss){var done=flow.kind==="price"?t.priceDone(flow.a):t.sampleDone(flow.a);
   flow=null;return reply(ans+"\n\n"+done,true);}
 flow.step=miss;
 return reply(ans+"\n\n"+t.resume+promptFor(miss));}
function answer(raw){
 var s=norm(raw),gs=gradesOf(s),g=gs[0]||null,t=L[lang];
 var its=intentsOf(s);
 if(flow){
   if(/(لغو|کنسل|cancel|iptal|إلغاء|रद्द)/.test(s)){flow=null;return reply(t.cancelled);}
   var other=its.filter(function(x){return ANSWER_INTENTS.indexOf(x)>-1;});
   var fieldIntent=(flow.step==="pack"&&its.indexOf("pack")>-1)||
     (flow.step==="dest"&&its.indexOf("dest")>-1);
   if(other.length||(isQuestionMsg(raw,s)&&(fieldIntent||other.length||
       (its.indexOf("pack")>-1&&flow.step!=="pack")||
       !parseDetails(s,lang).qty&&!parseDetails(s,lang).dest&&
       !parseDetails(s,lang).pack&&!g)))
     return flowInterrupt(raw,s,its,g);
   if(g)ctx.grade=g;return flowStep(raw,s,g);}
 /* negation: "price no, just analysis" -> drop negated price/sample */
 if(/(نمیخواهم|نمی خواهم|نه قیمت|قیمت نه|no price|not price|لا سعر)/.test(s))
   its=its.filter(function(x){return x!=="price";});
 if(g)ctx.grade=g;
 var useG=g||ctx.grade;
 /* generic quantity words (چند/چنده, how much, كم, ne kadar, कितना) are
    NOT a price question when a real topic is present: flash point,
    minimum order, documents, sample... Only an explicit price noun
    keeps the price intent. (2026-12-27 five-language audit) */
 if(its.indexOf("price")>-1&&
    !/(قیمت|نرخ|بهاش|تخفیف|استعلام|price|cost|quote|quotation|سعر|fiyat|ücret|मूल्य|कीमत|दाम)/.test(s)&&
    (termOf(s)||its.indexOf("sample")>-1||
     its.some(function(x){return ANSWER_INTENTS.indexOf(x)>-1&&
       x!=="greet"&&x!=="thanks"&&x!=="bye";})))
   its=its.filter(function(x){return x!=="price";});
 /* compare two grades */
 if(gs.length>=2&&(its.indexOf("compare")>-1||its.indexOf("spec")>-1||its.length===0))
   return reply(t.compare(gs[0],gs[1]));
 /* explain a technical term (with grade value when known) */
 var term=termOf(s);
 if(term&&its.indexOf("price")<0&&its.indexOf("sample")<0){
   var ex=t.explain[term];
   if(useG)ex+="\n"+useG+": "+SPEC[useG][term]+(term==="v"?" cSt":term==="f"||term==="p"?" °C":term==="d"?" g/cm³":"");
   return reply(ex);}
 /* recommendation by application */
 var rec=recommendOf(s);
 if(rec&&!g&&(its.indexOf("app")>-1||its.indexOf("grades")>-1||
    /کدام|چی بخرم|پیشنهاد|which|recommend|suitable for|أي|hangi|कौन/.test(s))){
   ctx.grade=rec;return reply(t.recommend(rec,raw.trim().slice(0,60)));}
 /* contact priority: «شماره تماس چنده؟» / "what is your phone number?"
    asks for contact details, NOT a price — generic quantity words
    (چند/چنده, how much, كم, kaç, कितना) must never start the price flow
    when a contact noun is present. Only an explicit price noun
    (قیمت/نرخ/price/cost/سعر/fiyat/कीमत…) keeps the price intent, and
    then contact is answered first, then the inquiry continues. */
 if(its.indexOf("contact")>-1){
   var explicitPrice=/(قیمت|نرخ|بهاش|تخفیف|استعلام|price|cost|quote|quotation|سعر|fiyat|ücret|मूल्य|कीमत|दाम)/.test(s);
   if(!explicitPrice){
     its=its.filter(function(x){return x!=="price";});
   }else if(its.indexOf("sample")<0){
     flow={kind:"price",step:null,a:{}};
     if(useG)flow.a.grade=useG;
     mergeParsed(parseDetails(s,lang));
     var missC=missingStep();
     if(!missC){var doneC=t.priceDone(flow.a);flow=null;
       return reply(t.contact+"\n\n"+doneC,true);}
     flow.step=missC;
     return reply(t.contact+"\n\n"+promptFor(missC),true);
   }
 }
 /* price / sample flows (use remembered grade for follow-ups like «قیمتش؟») */
 var it=its[0]||null;
 if(it==="price"||it==="sample"){
   var kind=its.indexOf("sample")>-1&&its.indexOf("price")<0?"sample":"price";
   flow={kind:kind,step:null,a:{}};
   if(useG)flow.a.grade=useG;
   mergeParsed(parseDetails(s,lang));
   return nextStep(true);}
 /* multi-intent: answer up to 3 topics in one professional reply */
 var texts=[],links=false;
 for(var i=0;i<its.length&&texts.length<3;i++){
   var tx=textFor(its[i],useG,s);
   if(tx&&texts.indexOf(tx)<0){texts.push(tx);
     if(its[i]==="contact"||its[i]==="complaint"||its[i]==="payment")links=true;}}
 if(texts.length)return reply(texts.join("\n\n"),links);
 if(g)return reply(t.spec(g,SPEC[g])+"\n"+t.app(g));
 if(useG&&/^(و|and|peki|और)?\s*(sn\d+)?\s*[؟?]?\s*$/.test(s.trim())&&g)
   return reply(t.spec(g,SPEC[g]));
 return reply(t.unknown,true);}
function mergeParsed(p){var a=flow.a;
 if(p.qty&&qtyStringOk(p.qty)&&!a.qty)a.qty=p.qty;
 if(p.dest&&!a.dest)a.dest=p.dest;
 if(p.pack&&!a.pack)a.pack=p.pack;}
function ackLine(){var a=flow.a,parts=[];
 if(a.grade)parts.push(a.grade);if(a.qty)parts.push(a.qty);
 if(a.dest)parts.push(a.dest);if(a.pack)parts.push(a.pack);
 return parts.length?("✓ "+parts.join(" · ")+"\n"):"";}
function nextStep(first){var t=L[lang],f=flow,a=f.a,ack=first?ackLine():"";
 if(first&&f.kind==="price"&&a.grade)ack=t.priceNote+"\n"+ack;
 if(!a.grade){f.step="grade";
   return reply(f.kind==="price"?t.price0:t.sample0);}
 if(f.kind==="price"&&!a.qty){f.step="qty";return reply(ack+t.priceQ);}
 if(!a.dest){f.step="dest";
   return reply(ack+(f.kind==="price"?t.priceD:t.sampleD));}
 if(f.kind==="price"&&!a.pack){f.step="pack";return reply(ack+t.priceP);}
 var done=f.kind==="price"?t.priceDone(a):t.sampleDone(a);
 flow=null;return reply(done,true);}
function flowStep(raw,s,g){var t=L[lang],f=flow;
 var pd=parseDetails(s,lang),hadQty=!!f.a.qty;
 if(pd.qty)mergeParsed({qty:pd.qty});
 if(pd.dest&&validDest(pd.dest,norm(pd.dest)))mergeParsed({dest:pd.dest});
 if(pd.pack)mergeParsed({pack:pd.pack});
 if(g&&!f.a.grade&&f.step==="grade")f.a.grade=g;
 else if(g&&!f.a.grade)f.a.grade=g;
 var miss=missingStep();
 if(miss==="dest"&&pd.qty&&!hadQty&&!pd.dest)return nextStep(false);
 if(miss===f.step||(miss&&!f.a[miss])){
   var v=null;
   if(miss==="qty")v=validQty(s);
   else if(miss==="dest")v=(pd.qty&&!hadQty&&!pd.dest)?null:validDest(raw,s);
   else if(miss==="pack")v=pd.pack||null;
   else if(miss==="grade")v=g;
   if(v)f.a[miss]=v;
   else{f.step=miss;return reply(t.invalid+promptFor(miss));}}
 return nextStep(false);}
/* ---- Real-AI layer (secure backend) with rule-based fallback ---- */
var aiHistory=[];
var AI_ALLOWED=[150,180,350,500,100,6,7.5,115,125,120,130,185,190,200,8,8.5,205,210,8.4,8.9,215,225,-3,3,1.5,2.5,2,0.78,0.88,0.79,0.89,2000,98,902,909,743,1,1000,36,2026,2025,24,5,4,14,13];
var AI_BANNED=[/(\$|€|£|usd|eur|dollar|تومان|ریال|درهم)\s*[\d۰-۹]/i,
 /[\d۰-۹][\d۰-۹,.]*\s*(\$|€|£|usd|eur|dollars?|تومان|ریال|درهم|per ton|per tonne|\/t\b|هر تن)/i,
 /iso\s*\d{4}/i,/\biso\b[^.\n]{0,40}\b(certification|certified|certificate)\b/i,/\b(certification|certified)\b[^.\n]{0,40}\biso\b/i,/(certified|گواهی\s*iso|دارای\s*گواهی)/i,
 /\b(payment in advance|advance payment|prepayment|pre-payment|pay in advance|paid in advance)\b/i,
 /(\d+\s*%\s*(advance|prepayment|پیش\s*پرداخت))|(پیش\s*پرداخت\s*\d+)/i,
 /\b(l\/c|letter of credit|اعتبار اسنادی)\b/i,/\bgroup\s*(i|1)\b/i,/(گروه\s*یک|المجموعة\s*الأولى|grup\s*1|समूह\s*1)/];
function aiSafe(text){
 if(!text||typeof text!=="string")return false;
 var t=text.trim();if(t.length<2||t.length>1800)return false;if(/[\u3000-\u9fff]/.test(t))return false;
 for(var i=0;i<AI_BANNED.length;i++)if(AI_BANNED[i].test(t))return false;
 var norm=t.replace(/[۰-۹]/g,function(c){return "۰۱۲۳۴۵۶۷۸۹".indexOf(c);})
  .replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c);})
  .replace(/(\d)\s*[–—-]\s*(?=\d)/g,"$1 ").replace(/(\d),(\d)/g,"$1$2").replace(/\+?98[\s-]?902[\s-]?909[\s-]?0743/g," ").replace(/902[\s-]?909[\s-]?0743/g," ");
 var nums=norm.match(/-?\d+(?:\.\d+)?/g)||[];
 for(var j=0;j<nums.length;j++){var v=parseFloat(nums[j]),ok=false;
  for(var k=0;k<AI_ALLOWED.length;k++)if(Math.abs(AI_ALLOWED[k]-v)<0.0005){ok=true;break;}
  if(!ok)return false;}
 return true;}
function aiAnswer(text){
 var ty=add("","bot");
 ty.innerHTML='<span class="ppTyping"><i></i><i></i><i></i></span>';
 msgs.scrollTop=msgs.scrollHeight;
 var done=false;
 function fallback(){if(done)return;done=true;ty.remove();answer(text);}
 var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
 var timer=setTimeout(function(){if(ctrl)ctrl.abort();fallback();},12000);
 fetch(AI_ENDPOINT,{method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({message:text.slice(0,800),history:aiHistory.slice(-6)}),
  signal:ctrl?ctrl.signal:undefined})
 .then(function(r){if(!r.ok)throw new Error("ai");return r.json();})
 .then(function(d){clearTimeout(timer);if(done)return;
  if(!d||!aiSafe(d.reply))return fallback();
  done=true;ty.remove();
  aiHistory.push({role:"user",content:text});
  aiHistory.push({role:"assistant",content:d.reply});
  if(aiHistory.length>12)aiHistory=aiHistory.slice(-12);
  var gs=gradesOf(norm(text));if(gs[0])ctx.grade=gs[0];
  add(d.reply,"bot");})
 .catch(function(){clearTimeout(timer);fallback();});}
function ask(text){text=(text||"").trim();if(!text)return;
 var nl=detectLang(text,lang);
 if(nl!==lang){lang=nl;applyLang();}
 add(text,"user");
 /* Price/sample flows stay deterministic (exact collection + handoff);
    everything else goes to the real AI first, rules as fallback. */
 var its=intentsOf(norm(text));
 if(!AI_ENDPOINT||flow||its.indexOf("price")>-1||its.indexOf("sample")>-1||its.indexOf("contact")>-1)
  return answer(text);
 aiAnswer(text);}
panel.querySelector("#ppForm").addEventListener("submit",function(e){
 e.preventDefault();var v=input.value;input.value="";ask(v);});
function closeChat(){if(!panel.classList.contains("open"))return;
 panel.classList.remove("open");document.body.classList.remove("ppChatOpen");
 btn.setAttribute("aria-expanded","false");btn.focus();}
btn.onclick=function(){var open=panel.classList.toggle("open");
 document.body.classList.toggle("ppChatOpen",open);
 btn.setAttribute("aria-expanded",open?"true":"false");
 btn.querySelector(".ppDot").style.display="none";
 if(open&&!started){started=true;applyLang();reply(L[lang].greet);}
 if(open)setTimeout(function(){input.focus();},80);else btn.focus();};
panel.querySelector("#ppChatClose").onclick=closeChat;
document.addEventListener("keydown",function(e){
 if(e.key==="Escape")closeChat();});
try{new MutationObserver(function(){var h=(document.documentElement.lang||"").slice(0,2);
 if(L[h]&&h!==lang){lang=h;applyLang();}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});}catch(e){}
applyLang();
})();
