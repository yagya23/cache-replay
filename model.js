export function assert(ok, message) {
  if (!ok) throw new RangeError(message)
}
const lines = (s) =>
  s
    .trim()
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean)
function number(s, min = 0, max = 1e6) {
  const n = Number(s)
  assert(
    typeof s === 'string' &&
      s.trim() &&
      Number.isFinite(n) &&
      n >= min &&
      n <= max,
    'Expected a number between ' + min + ' and ' + max,
  )
  return n
}
function integer(s, min = 0, max = 1000000) {
  const value = number(s, min, max)
  assert(Number.isInteger(value), 'Expected a whole number')
  return value
}
export function compute(input) {
  const [head, ...rest] = lines(input),
    size = integer(head, 1, 25)
  const keys = rest.join(' ').split(/\s+/)
  assert(keys[0] && keys.length <= 500, 'Enter 1–500 keys')
  const queues = [new Set(), new Set()],
    hits = [0, 0]
  const rows = keys.map((key) => [
    key,
    ...queues.map((q, i) => {
      const found = q.has(key)
      if (found) {
        hits[i]++
        if (i === 1) q.delete(key)
      }
      q.add(key)
      if (q.size > size) q.delete(q.values().next().value)
      return (found ? 'Hit' : 'Miss') + ' · ' + [...q].join(' ')
    }),
  ])
  return {
    summary: 'Hits · FIFO ' + hits[0] + ' / LRU ' + hits[1],
    columns: ['Key', 'FIFO', 'LRU'],
    rows,
  }
}
export const example = '3\nA B C A D A B C D'
