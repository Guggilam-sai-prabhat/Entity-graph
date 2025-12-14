export function getTopCenter(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return {
    x: r.left + r.width / 2 + window.scrollX,
    y: r.top + window.scrollY
  };
}

export function getBottomCenter(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return {
    x: r.left + r.width / 2 + window.scrollX,
    y: r.bottom + window.scrollY
  };
}
