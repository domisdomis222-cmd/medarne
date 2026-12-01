import test from 'node:test';
import assert from 'node:assert/strict';
import { connectDemoModal } from './demo-modal.mjs';

class FakeControl extends EventTarget {
  constructor() {
    super();
    this.focusCount = 0;
  }

  focus() {
    this.focusCount += 1;
  }
}

class FakeDialog extends FakeControl {
  open = false;

  showModal() {
    this.open = true;
  }

  close() {
    this.open = false;
    this.dispatchEvent(new Event('close'));
  }

  pressEscape() {
    const event = new Event('cancel', { cancelable: true });
    this.dispatchEvent(event);
    return event.defaultPrevented;
  }
}

test('atidaro modalą, fokusuoja uždarymo mygtuką ir jį uždaro', () => {
  const openButton = new FakeControl();
  const closeButton = new FakeControl();
  const dialog = new FakeDialog();
  connectDemoModal({ openButton, closeButton, dialog });

  openButton.dispatchEvent(new Event('click'));

  assert.equal(dialog.open, true);
  assert.equal(closeButton.focusCount, 1);

  closeButton.dispatchEvent(new Event('click'));
  assert.equal(dialog.open, false);
});

test('uždaro modalą mygtuku ir grąžina fokusą jį atvėrusiam mygtukui', () => {
  const openButton = new FakeControl();
  const closeButton = new FakeControl();
  const dialog = new FakeDialog();
  connectDemoModal({ openButton, closeButton, dialog });

  openButton.dispatchEvent(new Event('click'));
  closeButton.dispatchEvent(new Event('click'));

  assert.equal(dialog.open, false);
  assert.equal(openButton.focusCount, 1);
});

test('Escape atšaukia modalą ir grąžina fokusą jį atvėrusiam mygtukui', () => {
  const openButton = new FakeControl();
  const closeButton = new FakeControl();
  const dialog = new FakeDialog();
  connectDemoModal({ openButton, closeButton, dialog });

  openButton.dispatchEvent(new Event('click'));
  const escapeWasHandled = dialog.pressEscape();

  assert.equal(escapeWasHandled, true);
  assert.equal(dialog.open, false);
  assert.equal(openButton.focusCount, 1);
});
