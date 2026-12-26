export function luminance(hex) {
  if (typeof hex !== 'string' || !/^#([a-f0-9]{3}|[a-f0-9]{6})$/i.test(hex))
    throw new TypeError('Expected #RGB or #RRGGBB')
  const full = hex.length === 4 ? hex.slice(1).replace(/./g, '$&$&') : hex.slice(1)
  const [r, g, b] = full.match(/../g).map(pair => {
    const x = parseInt(pair, 16) / 255
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a, b) {
  const x = luminance(a), y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

export function grade(a, b, large = false) {
  const ratio = contrast(a, b)
  return ratio >= (large ? 4.5 : 7) ? 'AAA' : ratio >= (large ? 3 : 4.5) ? 'AA' : 'Fail'
}
