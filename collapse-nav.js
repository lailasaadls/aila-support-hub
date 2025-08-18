(function () {
  const STORE_KEY = 'mkdocs_expanded_nav_ids';

  // نستخدم فقط التوجلات في السايدبار الأساسي
  const TOGGLE_SELECTOR = '.md-sidebar--primary input.md-nav__toggle';
  const LINK_SELECTOR   = '.md-sidebar--primary label.md-nav__link';

  function getSaved() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; }
    catch { return []; }
  }
  function save(ids) {
    localStorage.setItem(STORE_KEY, JSON.stringify(Array.from(new Set(ids))));
  }

  // نضمن أن كل toggle له id (بعض الثيمات قد لا تولده دائمًا)
  function ensureIds() {
    document.querySelectorAll(TOGGLE_SELECTOR).forEach((t, i) => {
      if (!t.id) t.id = 'md-toggle-' + i;
      const lbl = t.parentElement && t.parentElement.querySelector(LINK_SELECTOR);
      if (lbl && !lbl.getAttribute('for')) lbl.setAttribute('for', t.id);
    });
  }

  function collapseAll() {
    document.querySelectorAll(TOGGLE_SELECTOR).forEach(t => { t.checked = false; });
  }

  function expandOnly(idToOpen) {
    document.querySelectorAll(TOGGLE_SELECTOR).forEach(t => {
      t.checked = (t.id === idToOpen);
    });
  }

  function applySavedState() {
    const saved = getSaved();
    collapseAll(); // اطوِ كل شيء دائمًا عند التحميل
    if (saved.length > 0) {
      // افتح واحد فقط (آخر واحد مستخدم)
      const last = saved[saved.length - 1];
      const target = document.getElementById(last);
      if (target) target.checked = true;
    }
  }

  function wireChanges() {
    let saved = getSaved();

    document.querySelectorAll(TOGGLE_SELECTOR).forEach(t => {
      t.addEventListener('change', () => {
        // سلوك أكورديون: إذا فتحنا واحد نقفل الباقي
        if (t.checked) {
          expandOnly(t.id);
          saved = saved.filter(id => id !== t.id);
          saved.push(t.id); // اجعله آخر واحد
        } else {
          // لو قفلناه احذفه من المحفوظ
          saved = saved.filter(id => id !== t.id);
        }
        save(saved);
      });
    });

    // دعم النقر على العنوان (label) أيضًا
    document.querySelectorAll(LINK_SELECTOR).forEach(lbl => {
      lbl.addEventListener('click', () => {
        const forId = lbl.getAttribute('for');
        if (!forId) return;
        const t = document.getElementById(forId);
        if (!t) return;

        // نحاكي نفس منطق الأكورديون ونحفظ الحالة
        if (!t.checked) {
          expandOnly(t.id);
          saved = saved.filter(id => id !== t.id);
          saved.push(t.id);
        } else {
          t.checked = false;
          saved = saved.filter(id => id !== t.id);
        }
        save(saved);
      });
    });
  }

  function init() {
    ensureIds();
    applySavedState();
    wireChanges();
  }

  // أول تحميل
  document.addEventListener('DOMContentLoaded', init);
  // مع التنقل الفوري في Material
  if (window.document$) window.document$.subscribe(init);
})();
