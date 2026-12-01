import { validateSymptomDescription } from './validation.mjs';
import { connectDemoModal } from './demo-modal.mjs';

const form = document.querySelector('#symptom-form');
const input = document.querySelector('#description');
const error = document.querySelector('#field-error');
const count = document.querySelector('#char-count');
const success = document.querySelector('#success-message');

connectDemoModal({
  openButton: document.querySelector('#open-demo'),
  closeButton: document.querySelector('#close-demo'),
  dialog: document.querySelector('#demo-dialog'),
});

input.addEventListener('input', () => {
  count.textContent = `${input.value.length} / 500`;
  if (!error.hidden) error.hidden = true;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  success.hidden = true;

  if (!validateSymptomDescription(input.value)) {
    error.hidden = false;
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }

  error.hidden = true;
  input.removeAttribute('aria-invalid');
  form.hidden = true;
  success.hidden = false;
});
