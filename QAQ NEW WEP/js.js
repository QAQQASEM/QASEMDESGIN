document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.navbar-links');

  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('active');
    hamburger.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.textContent = '☰';
      document.body.style.overflow = '';
    });
  });
});




function sendViaWhatsApp() {
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const notes = document.getElementById('notes').value.trim();

  if (!name || !phone || !service || !notes) {
    alert("الرجاء تعبئة جميع الحقول");
    return;
  }

  const message = `مرحباً، أنا ${name}\n` +
                  `رقم الجوال: ${phone}\n` +
                  `نوع التصميم: ${service}\n` +
                  `الملاحظات:\n${notes}`;

  const encoded = encodeURIComponent(message);
  const whatsappNumber = "967718740462";
  const whatsappURL = `https://wa.me/${+967718740462}?text=${encoded}`;

  window.open(whatsappURL, "_blank");
}
