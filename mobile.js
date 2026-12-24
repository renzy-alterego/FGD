'use strict';
(() => {
  const body = document.body;
  const preview = document.getElementById('previewMode');
  const modes = ['builderMode', 'sourceMode'].map(id => document.getElementById(id));
  function showPreview(active) {
    body.classList.toggle('preview-only', active);
    preview.setAttribute('aria-pressed', String(active));
  }
  preview.addEventListener('click', () => showPreview(true));
  modes.forEach(button => button.addEventListener('click', () => showPreview(false)));
})();
