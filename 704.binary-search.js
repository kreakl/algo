/*
 * @lc app=leetcode id=704 lang=javascript
 *
 * [704] Binary Search
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let r = 0;
  let l = nums.length - 1;

  while (r <= l) {
    const m = r + Math.floor((l - r) / 2);
    
    if (nums[m] === target) {
      return m
    } else if (nums[m] > target) {
      l = m - 1
    } else {
      r = m + 1
    }
  }

  return -1;
};
// @lc code=end
