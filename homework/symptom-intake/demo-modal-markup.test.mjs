import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');

test('demo modalas yra aiškiai atskirtas nuo simptomų formos', () => {
  assert.match(html, /<button class="preview-button" id="open-demo" type="button">Peržiūrėti demonstracinį maketą<\/button>/);
  assert.match(html, /<dialog id="demo-dialog" aria-labelledby="demo-title" aria-describedby="demo-description">/);
  assert.match(html, /neanalizuoja jūsų įvesties ir nepateikia medicininio vertinimo/);
});

test('demo modalas rodo tik neutralius vietaženklius, ne medicininį turinį', () => {
  const modal = html.match(/<dialog[\s\S]*?<\/dialog>/)?.[0];
  assert.ok(modal, 'dialog elementas turi egzistuoti');
  assert.match(modal, /\[Rezultato antraštė\]/);
  assert.match(modal, /\[Vietaženklių turinys\]/);
  assert.match(modal, /\[Papildomos informacijos vieta\]/);
  assert.doesNotMatch(modal, /diagnozė|gydymas|simptomų priežastys/i);
});

test('modalo valdymas neatlieka tinklo ar naršyklės saugyklos veiksmų', async () => {
  const controller = await readFile(new URL('./demo-modal.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(controller, /fetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|navigator\.sendBeacon/);
});
