/* Ripple 2.2 and later have a new signing key: ask before every download of the current Ripple APK. */
(function () {
  var box, go;
  function current(a) { return /\/Ripple\.apk$/.test(a.pathname) && !/\/archive\//.test(a.pathname); }
  function build() {
    box = document.createElement('dialog');
    box.id = 'rippleNote';
    box.setAttribute('aria-labelledby', 'rippleNoteTitle');
    box.style.cssText = 'max-width:min(420px,calc(100vw - 32px));margin:auto;border:0;border-radius:20px;padding:22px;background:#101826;color:#fff;font:16px/1.5 system-ui,sans-serif';
    box.innerHTML = '<h3 id="rippleNoteTitle" style="margin:0 0 10px">Have Ripple 2.1 or older?</h3>' +
      '<p style="margin:0 0 10px">If so, you will need to <b>uninstall the old version</b> before installing this one. It has a new signing key, so Android will not update over it. 2.2 updates normally.</p>' +
      '<p style="margin:0 0 18px">Before you uninstall, make sure you know your <b>password or recovery codes</b>. New to Ripple? Just continue.</p>' +
      '<div style="display:flex;gap:10px;justify-content:flex-end">' +
      '<button type="button" data-no style="padding:10px 18px;border-radius:99px;border:1px solid #6b7a90;background:transparent;color:#fff;font:inherit;cursor:pointer">Cancel</button>' +
      '<button type="button" data-yes style="padding:10px 18px;border-radius:99px;border:0;background:#1565ff;color:#fff;font:inherit;cursor:pointer">Continue</button></div>';
    document.body.appendChild(box);
    box.querySelector('[data-no]').addEventListener('click', function () { box.close(); });
    box.querySelector('[data-yes]').addEventListener('click', function () {
      box.close();
      var t = document.createElement('a');
      t.href = go; t.setAttribute('download', 'Ripple.apk'); t.dataset.ok = '1'; t.hidden = true;
      document.body.appendChild(t); t.click(); t.remove();
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.dataset.ok || !current(a) || !window.HTMLDialogElement) return;
    e.preventDefault();
    if (!box) build();
    go = a.href;
    if (!box.open) box.showModal();
  }, true);
})();
