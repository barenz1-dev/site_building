const dialog = document.getElementById('step-dialog');
const kicker = dialog.querySelector('.step-dialog-kicker');
const title = document.getElementById('step-dialog-title');
const body = dialog.querySelector('.step-dialog-body');
const closeButton = dialog.querySelector('.step-dialog-close');
const stepItems = document.querySelectorAll('.step-item');

let triggerButton = null;

stepItems.forEach((item, index) => {
  const button = item.querySelector('.step-node');
  const heading = item.querySelector('.step-node-title');
  const detail = item.querySelector('.step-detail');

  button.addEventListener('click', () => {
    triggerButton = button;
    kicker.textContent = `Step ${index + 1} of ${stepItems.length}`;
    title.textContent = heading.textContent;
    body.replaceChildren(detail.content.cloneNode(true));
    dialog.showModal();
    // showModal() auto-focuses the close button, which drags the dialog's
    // scroll position along with it on long steps — force back to the top.
    dialog.scrollTop = 0;
  });
});

closeButton.addEventListener('click', () => dialog.close());

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener('close', () => {
  triggerButton?.focus();
});

// Native <dialog> blocks focus from escaping to the inert page, but it doesn't
// loop Tab back onto the dialog's own focusable elements — without this, Tab
// lands on <body> instead of wrapping, silently dropping the visible focus ring.
dialog.addEventListener('keydown', (event) => {
  if (event.key !== 'Tab') return;
  const focusable = dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
