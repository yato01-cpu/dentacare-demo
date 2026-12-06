(function(){
  // ====== Settings: change the WhatsApp number (international format, no + or leading zeros) ======
  var WHATSAPP_NUMBER = "9647700000000";
  var $ = function(s){return document.querySelector(s)};
  var html = document.documentElement;

  // ====== English translations: key = Arabic text, value = English text. Add your own pairs here. ======
  var EN = {
  "الخدمات":"Services","الأطباء":"Doctors","قبل وبعد":"Before & After","الأسعار":"Prices","أسئلة شائعة":"FAQ","تواصل معنا":"Contact",
  "ابتسامة صحية تبدأ من زيارة واحدة":"A healthy smile starts with one visit",
  "فحص شامل، علاج بدون ألم، وأسعار واضحة قبل البدء. نستقبلكم يومياً من التاسعة صباحاً حتى التاسعة مساءً.":"Full check-up, pain-free treatment and clear prices before we start. Open daily from 9 am to 9 pm.",
  "سنة خبرة":"years of experience","مريض راضٍ":"happy patients","دقيقة متوسط الجلسة":"minutes average session",
  "احجز موعدك":"Book your appointment","الاسم":"Name","رقم الجوال":"Phone number","الخدمة":"Service","التاريخ":"Date",
  "أرسل الطلب عبر واتساب":"Send request via WhatsApp",
  "فحص وتنظيف":"Check-up & cleaning","تبييض الأسنان":"Teeth whitening","تقويم":"Braces","زراعة":"Implants","حشو وعلاج عصب":"Fillings & root canal",
  "خدماتنا":"Our services","تنظيف وتبييض":"Cleaning & whitening","إزالة الجير والتصبغات وتبييض آمن يدوم أطول.":"Scaling, stain removal and safe, long-lasting whitening.",
  "تقويم الأسنان":"Orthodontics","تقويم معدني وشفاف حسب حالتك وميزانيتك.":"Metal or clear braces to suit your case and budget.",
  "زراعة الأسنان":"Dental implants","زرعات عالية الجودة مع خطة علاج واضحة.":"High-quality implants with a clear treatment plan.",
  "علاج بتخدير موضعي وجلسات قصيرة.":"Local anesthesia and short sessions.",
  "أسنان الأطفال":"Children's dentistry","بيئة هادئة تجعل الطفل يحب زيارة العيادة.":"A calm setting that kids enjoy visiting.",
  "ابتسامة هوليود":"Hollywood smile","قشور خزفية بتصميم يناسب ملامح وجهك.":"Porcelain veneers designed to suit your face.",
  "فريق الأطباء":"Our doctors","د. أحمد الكريم":"Dr. Ahmad Al-Karim","استشاري زراعة وجراحة الفم":"Implant & oral surgery consultant",
  "د. سارة المنصور":"Dr. Sara Al-Mansour","أخصائية تقويم الأسنان":"Orthodontist","د. عمر الحداد":"Dr. Omar Al-Haddad","أخصائي علاج الجذور والتجميل":"Endodontics & cosmetic dentist",
  "نتائج قبل وبعد":"Before & after results","قبل":"Before","بعد":"After","تبييض الأسنان، جلسة واحدة":"Teeth whitening, one session","تقويم شفاف، 8 أشهر":"Clear aligners, 8 months","قشور خزفية":"Porcelain veneers",
  "استبدل المربعات بصورك: ضع صورة داخل كل span أو غيّر background في style.css (.ba .b و .ba .a).":"Replace the boxes with your own photos: edit the .ba .b and .ba .a backgrounds in style.css.",
  "آراء المرضى":"Patient reviews",
  "\"الطبيب شرح لي الخطة والسعر قبل البدء، ولم أشعر بأي ألم.\"":"\"The doctor explained the plan and price before starting, and I felt no pain.\"",
  "\"ابني كان يخاف الأطباء، وخرج من العيادة مبتسماً.\"":"\"My son was afraid of dentists and left the clinic smiling.\"",
  "\"مواعيد دقيقة ونظافة عالية. أنصح بها.\"":"\"On-time appointments and a very clean clinic. Recommended.\"",
  "محمد ع.":"Mohammed A.","نور ح.":"Noor H.","ليث ك.":"Layth K.",
  "الفحص والاستشارة":"Check-up & consultation","مجاناً":"Free","تنظيف الأسنان":"Teeth cleaning","حشو تجميلي":"Cosmetic filling","زراعة سن واحد":"Single implant",
  "الأسعار تجريبية، عدّلها من ملف index.html.":"Sample prices, edit them in index.html.",
  "هل الفحص الأول مجاني؟":"Is the first check-up free?","نعم، الفحص والاستشارة الأولى مجانيان.":"Yes, the first check-up and consultation are free.",
  "هل العلاج مؤلم؟":"Is treatment painful?","نستخدم التخدير الموضعي، ومعظم المرضى لا يشعرون بألم.":"We use local anesthesia and most patients feel no pain.",
  "كم تستغرق جلسة التبييض؟":"How long does a whitening session take?","نحو 60 دقيقة في جلسة واحدة.":"About 60 minutes in a single session.",
  "هل أستطيع تغيير موعدي؟":"Can I change my appointment?","نعم، أخبرنا قبل 24 ساعة عبر واتساب.":"Yes, let us know 24 hours ahead via WhatsApp.",
  "العنوان: شارع الجامعة، بناية 12، الطابق 2":"Address: University St., Building 12, 2nd floor","الهاتف: +000 000 0000":"Phone: +000 000 0000","الدوام: يومياً 9:00 – 21:00":"Hours: daily 9:00 – 21:00",
  "© 2026 DentaCare. جميع الحقوق محفوظة.":"© 2026 DentaCare. All rights reserved.","واتساب":"WhatsApp","أ":"A","س":"S","ع":"O"
  };
  var TITLE_AR = document.title, TITLE_EN = "DentaCare | Dental Clinic";
  var nodes = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode:function(n){
    var p = n.parentNode.nodeName;
    return (p==="SCRIPT"||p==="STYLE"||n.parentNode.id==="dirBtn"||!n.nodeValue.trim()) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;}});
  while (walker.nextNode()) nodes.push({n:walker.currentNode, ar:walker.currentNode.nodeValue});

  function setLang(en){
    html.dir = en ? "ltr" : "rtl";
    html.lang = en ? "en" : "ar";
    document.title = en ? TITLE_EN : TITLE_AR;
    $("#dirBtn").textContent = en ? "ع" : "EN";
    nodes.forEach(function(o){
      var key = o.ar.trim(), t = EN[key];
      if (en && t) o.n.nodeValue = o.ar.replace(key, t); else o.n.nodeValue = o.ar;
    });
  }

  // Mobile menu
  var burger = $(".burger"), nav = $("#nav");
  burger.addEventListener("click", function(){
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function(e){ if(e.target.tagName==="A") nav.classList.remove("open"); });

  // Arabic / English switch (also flips RTL / LTR)
  $("#dirBtn").addEventListener("click", function(){ setLang(html.lang !== "en"); });

  // Floating WhatsApp button
  $("#waBtn").href = "https://wa.me/" + WHATSAPP_NUMBER;

  // Booking form: opens WhatsApp with a ready message
  var form = $("#bookForm"), msg = $("#formMsg");
  form.date.min = new Date().toISOString().split("T")[0];
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var en = html.lang === "en", d = new FormData(form);
    var text = en
      ? "Appointment request\nName: "+d.get("name")+"\nPhone: "+d.get("phone")+"\nService: "+d.get("service")+"\nDate: "+d.get("date")
      : "طلب حجز موعد\nالاسم: "+d.get("name")+"\nالجوال: "+d.get("phone")+"\nالخدمة: "+d.get("service")+"\nالتاريخ: "+d.get("date");
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
    msg.textContent = en ? "Request ready. Finish sending it in WhatsApp." : "تم تجهيز الطلب، أكمل الإرسال من واتساب.";
    form.reset();
  });
})();
