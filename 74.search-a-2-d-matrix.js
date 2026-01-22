/*
 * @lc app=leetcode id=74 lang=javascript
 *
 * [74] Search a 2D Matrix
 */

// @lc code=start
/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(matrix, target) {
  let r = 0;
  let cols = matrix[0].length
  let length = matrix.length * cols
  let l = length - 1;

  while (r <= l) {
    const m = r + Math.floor((l - r) / 2);
    const el = matrix[Math.floor(m / cols)][m % cols]
    
    if (el === target) {
      return true
    } else if (el > target) {
      l = m - 1
    } else {
      r = m + 1
    }
  }

  return false;
};
// @lc code=end
