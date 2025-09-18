export function optionsValue(obj) {
  return Object.values(obj).map((value) => ({
    label: value,
    value,
  }));
}
