/*
 * @lc app=leetcode id=3 lang=javascript
 *
 * [3] Longest Substring Without Repeating Characters
 */

// @lc code=start
/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
  const map = new Map()

  let start = 0
  let i = 0
  let max = 0
  for (; i < s.length; i++) {
      if (map.has(s[i])) {
          max = Math.max(max, i - start)
          start = map.get(s[i]) + 1
      } 

      map.set(s[i], i)
  } 

  return start === 0 ? s.length : max
};
// @lc code=end

