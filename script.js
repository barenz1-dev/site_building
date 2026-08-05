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
  });
});

closeButton.addEventListener('click', () => dialog.close());

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener('close', () => {
  triggerButton?.focus();
});
