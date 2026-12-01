export function connectDemoModal({ openButton, closeButton, dialog }) {
  openButton.addEventListener('click', () => {
    dialog.showModal();
    closeButton.focus();
  });

  closeButton.addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    dialog.close();
  });

  dialog.addEventListener('close', () => {
    openButton.focus();
  });
}
