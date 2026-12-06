(function(){
  // ====== الإعدادات: غيّر رقم الواتساب (بصيغة دولية بدون + أو أصفار) ======
  var WHATSAPP_NUMBER = "9647700000000";
  var $ = function(s){return document.querySelector(s)};
  var html = document.documentElement;

  // قائمة الجوال
  var burger = $(".burger"), nav = $("#nav");
  burger.addEventListener("click", function(){
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function(e){ if(e.target.tagName==="A") nav.classList.remove("open"); });

  // تبديل الاتجاه RTL / LTR
  $("#dirBtn").addEventListener("click", function(){
    var rtl = html.dir === "rtl";
    html.dir = rtl ? "ltr" : "rtl";
    html.lang = rtl ? "en" : "ar";
    this.textContent = rtl ? "ع" : "EN";
  });

  // زر واتساب العائم
  $("#waBtn").href = "https://wa.me/" + WHATSAPP_NUMBER;

  // نموذج الحجز: يفتح واتساب برسالة جاهزة
  var form = $("#bookForm"), msg = $("#formMsg");
  var today = new Date().toISOString().split("T")[0];
  form.date.min = today;
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var d = new FormData(form);
    var text = "طلب حجز موعد\nالاسم: " + d.get("name") + "\nالجوال: " + d.get("phone") +
               "\nالخدمة: " + d.get("service") + "\nالتاريخ: " + d.get("date");
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
    msg.textContent = "تم تجهيز الطلب، أكمل الإرسال من واتساب.";
    form.reset();
  });
})();
