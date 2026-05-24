export function prettyDate(iso) {
  return new Date(iso).toLocaleString();
}

export function countBy(logs, key, value) {
  return logs.filter((log) => log[key] === value).length;
}
