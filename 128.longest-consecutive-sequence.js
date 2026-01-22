/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
  const m = new Set()
  let l = 1

  for (const i of nums) {
      m.add(i)
  }

  for (const i of nums.values()) {
    let s = m.has(i - 1) ? i - 1 : i
    let newL = 1
    while (m.has(s += 1)) {
      newL += 1
    }

    l = Math.max(l, newL)
  }

  return l
};
