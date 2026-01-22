/*
 * @lc app=leetcode id=347 lang=javascript
 *
 * [347] Top K Frequent Elements
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function (nums, k) {
  const m = new Map();
  const a = [];
  for (const i of nums) {
    m.set(i, (m.get(i) || 0) + 1);
  }

  for (const i of m.entries()) {
    const v = a[i[1]];
    a[i[1]] = Array.isArray(v) ? [...v, i[0]] : [i[0]];
  }

  const r = [];
  for (let i = a.length - 1; i > 0 && k > 0; i--) {
    for (let j = 0; j < a[i]?.length && k > 0; j++, k--) {
      r.push(a[i][j]);
    }
  }

  return r;
};
