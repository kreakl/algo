/*
 * @lc app=leetcode id=11 lang=javascript
 *
 * [11] Container With Most Water
 */

// @lc code=start
/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
  let i = 0
  let j = height.length - 1
  let S = Math.min(height[i], height[j]) * (j - i)

  while (i < j) {
    if (height[i] < height[j]) {
      i++
    } else {
      j--
    }

    S = Math.max(S, Math.min(height[i], height[j]) * (j - i))
  }


  return S
};
