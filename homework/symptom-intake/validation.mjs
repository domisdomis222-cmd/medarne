export function validateSymptomDescription(value) {
  const description = value.trim();
  return description.length >= 10 && description.length <= 500;
}
