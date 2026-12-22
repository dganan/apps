// Accept decimal inches, simple fractions and mixed numbers such as 3 5/8.
const input = document.getElementById('inches');
const result = document.getElementById('millimeters');
const formatter = new Intl.NumberFormat(document.documentElement.lang, {
  maximumFractionDigits: 5,
  useGrouping: false
});

function parseInches(value) {
  const clean = value.trim().replace(',', '.');
  if (/^(?:\d{1,6}(?:\.\d{1,5})?|\.\d{1,5})$/.test(clean)) return Number(clean);

  const fraction = clean.match(/^(?:(\d{1,6})\s+)?(\d{1,6})\s*\/\s*(\d{1,6})$/);
  if (!fraction) return null;
  const [, whole = '0', numerator, denominator] = fraction;
  if (Number(denominator) === 0) return null;
  return Number(whole) + Number(numerator) / Number(denominator);
}

function showConversion() {
  const inches = parseInches(input.value);
  const invalid = inches === null;
  input.setAttribute('aria-invalid', String(invalid));
  result.classList.toggle('error', invalid);
  if (invalid) {
    result.textContent = result.dataset.error;
    return;
  }
  result.textContent = result.dataset.format.replace('{value}', formatter.format(inches * 25.4));
}

input.addEventListener('input', showConversion);
for (const button of document.querySelectorAll('.presets button')) {
  button.addEventListener('click', () => {
    input.value = button.textContent;
    showConversion();
  });
}
showConversion();
