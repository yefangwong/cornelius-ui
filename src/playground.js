import { registerCorneliusWebComponents, enableKeyboardFormNav } from './index.js';

registerCorneliusWebComponents();
enableKeyboardFormNav();

window.CorneliusUI = {
  openDialog(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  },
  closeDialog(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  },
};

window.copyCode = async function copyCode(btn) {
  const editor = btn?.closest('.code-editor');
  const pre = editor?.querySelector('.code-content');
  if (!pre) return;
  try {
    await navigator.clipboard.writeText(pre.textContent || '');
    const original = btn.innerHTML;
    btn.textContent = '✓ 已複製';
    setTimeout(() => {
      btn.innerHTML = original;
    }, 1500);
  } catch {
    // Ignore if clipboard access is denied
  }
};
