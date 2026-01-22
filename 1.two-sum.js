/*
 * @lc app=leetcode id=1 lang=javascript
 *
 * [1] Two Sum
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const m = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (m.get(nums[i]) != undefined) {
      return [m.get(nums[i]), i];
    }

    m.set(complement, i);
  }
};

// @lc code=end
