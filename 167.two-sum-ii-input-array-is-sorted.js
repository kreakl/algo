/*
 * @lc app=leetcode id=167 lang=javascript
 *
 * [167] Two Sum II - Input Array Is Sorted
 */

// @lc code=start
/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (numbers, target) {
  let i = 0
  j = numbers.length - 1

  while (true) {
    const v = numbers[i] + numbers[j];

    if (v === target) {
      return [i + 1, j + 1];
    }

    if (v < target) {
      i++;
    } else {
      j--;
    }
  }
};

// @lc code=end
