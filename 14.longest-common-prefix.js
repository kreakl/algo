/*
 * @lc app=leetcode id=14 lang=javascript
 *
 * [14] Longest Common Prefix
 */

// @lc code=start
/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
  if (strs.length === 1) {
    return strs[0]
  }

  strs = strs.sort()
  const a = strs[0]
  const b = strs[strs.length - 1]
  let l = ""

  for (let i = 0; i < a.length; i++) {
    if (b[i] !== a[i]) {
      return l
    }

    l += a[i]
  }

  return l
};

