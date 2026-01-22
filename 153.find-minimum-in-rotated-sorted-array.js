/*
 * @lc app=leetcode id=153 lang=javascript
 *
 * [153] Find Minimum in Rotated Sorted Array
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function(nums) {
  const f = nums[0]
  let l = 1
  let r = nums.length - 1
  while (l <= r) {
      const m = l + Math.floor((r - l) / 2)
      if (nums[m] < f) {
          r = m - 1
      } else {
          l = m + 1
      }
  }

  return nums[l] < nums[r] ? nums[l] : nums[r]
};

findMin([3,4,5,1,2])
// @lc code=end
