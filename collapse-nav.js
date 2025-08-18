(function () {
  function collapseNav() {
    // اقفلي جميع المجموعات المنسدلة في السايدبار
    document.querySelectorAll('.md-nav__toggle.md-toggle').forEach(t => {
      t.checked = false;
    });
  }

  // أول تحميل للصفحة
  document.addEventListener('DOMContentLoaded', collapseNav);

  // مع MkDocs Material (instant navigation) لازم نعيد التطبيق بعد كل تنقل
  if (window.document$) {
    window.document$.subscribe(collapseNav);
  }
})();
