import './index.css';
import { defineCustomElement } from 'vue';
import CorneliusButton from './components/CorneliusButton.ce.vue';

export function registerCorneliusWebComponents() {
  if (typeof customElements !== 'undefined' && !customElements.get('cornelius-button')) {
    const BtnElement = defineCustomElement(CorneliusButton);
    customElements.define('cornelius-button', BtnElement);
  }
}

/**
 * Enable ArrowRight / ArrowDown keyboard navigation across inputs inside [data-cui-keyboard-nav].
 * Framework-agnostic: works in plain HTML, Thymeleaf, ASP.NET Core, and Vue.
 */
export function enableKeyboardFormNav(root = document) {
  if (!root || typeof root.addEventListener !== 'function') return;

  root.addEventListener('keydown', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const container = target.closest('[data-cui-keyboard-nav]');
    if (!container) return;
    if (!target.matches('input.cui-input, select.cui-select')) return;

    const isNext = event.key === 'ArrowDown' || event.key === 'ArrowRight';
    const isPrev = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
    if (!isNext && !isPrev) return;

    // For ArrowRight / ArrowLeft on text-like inputs, only jump at cursor boundary
    if (target instanceof HTMLInputElement && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
      const len = target.value.length;
      if (event.key === 'ArrowRight' && target.selectionStart !== null && target.selectionStart < len) return;
      if (event.key === 'ArrowLeft' && target.selectionStart !== null && target.selectionStart > 0) return;
    }

    const fields = Array.from(
      container.querySelectorAll('input.cui-input:not(:disabled), select.cui-select:not(:disabled)')
    ).filter((el) => el.offsetParent !== null);

    const idx = fields.indexOf(target);
    if (idx === -1) return;

    const nextIdx = isNext ? idx + 1 : idx - 1;
    if (nextIdx >= 0 && nextIdx < fields.length) {
      event.preventDefault();
      fields[nextIdx].focus();
    }
  });
}
