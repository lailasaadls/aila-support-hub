(function () {
  const STORE_KEY = 'mkdocs_expanded_nav_ids';

  function getSaved() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; }
    catch { return []; }
  }
  function save(ids) {
    localStorage.setItem(STORE_KEY, JSON.stringify(Array.from(new Set(ids))));
  }

  function applySavedState() {
    const saved = new Set(getSaved());
    // 1) اطوِ كل شيء افتراضيًا
    document.querySelectorAll('.md-nav__toggle.md-toggle').forEach(t => {
      t.checked = false;
    });
    // 2) افتح العناصر التي حفظها المستخدم مسبقًا
    document.querySelectorAll('.md-nav__toggle.md-toggle').forEach(t => {
      if (t.id && saved.has(t.id)) t.checked = true;
    });
  }

  function wireChanges() {
    const saved = new Set(getSaved());
    document.querySelectorAll('.md-nav__toggle.md-toggle').forEach(t => {
      // لما المستخدم يفتح/يقفل قسم، حدث الحالة المحفوظة
      t.addEventListener('change', () => {
        if (!t.id) return;
        if (t.checked) saved.add(t.id);
        else saved.delete(t.id);
        save(Array.from(saved));
      });
    });
  }

  function init() {
    applySavedState();
    wireChanges();
  }

  // لأول تحميل
  document.addEventListener('DOMContentLoaded', init);
  // مع التنقل الفوري في Material
  if (window.document$) window.document$.subscribe(init);
})();
