/*
 * @lc app=leetcode id=33 lang=javascript
 *
 * [33] Search in Rotated Sorted Array
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */

var binarySearch = function(nums, target, l, r) {
    while (l <= r) {
      const m = l + Math.floor((r - l) / 2)
      if (nums[m] === target) {
        return m
      }

      if (nums[m] < target) {
          l = m + 1
      } else {
          r = m - 1
      }
  }

  return -1
}

var search = function(nums, target) {
  const f = nums[0]
  let l = 1
  let r = nums.length - 1
  let d = nums[0] < nums[nums.length - 1] ? 0 : null

  if (d == null) {
    while (l <= r) {
        const m = l + Math.floor((r - l) / 2)
        if (nums[m] < f) {
          r = m - 1
        } else {
          l = m + 1
        }
    }

    d = nums[l] < nums[r] ? l : r 
  }


  let result = binarySearch(nums, target, d, nums.length - 1)

  return result !== -1 ? result : binarySearch(nums, target, 0, d - 1)
};
// @lc code=end