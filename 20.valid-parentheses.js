/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
  const tokens = s.split('')
  const stack = new Array()
  const m = {} 
  m['('] = ')'
  m['{'] = '}'
  m['['] = ']'

  for (const t of tokens) {
      const top = stack[stack.length - 1]

      if (m[top] == t) {
          stack.pop()
      } else {
          stack.push(t)
      }
  }

  return stack.length === 0
};

