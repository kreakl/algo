/*
 * @lc app=leetcode id=121 lang=javascript
 *
 * [121] Best Time to Buy and Sell Stock
 */

// @lc code=start
/**
 * @param {number[]} prices
 * @return {number}
 */

var maxProfit = function (prices) {
  const arr = new Array();
  let max = -10e4;
  arr[0] = prices[0];

  for (let i = 1; i < prices.length; i++) {
    if (prices[i] < arr[arr.length - 1]) {
      max = Math.max(-(arr[0] - arr.pop()), max);

      while (prices[i] < arr[arr.length - 1] && arr.length !== 0) {
        arr.pop();
      }

      arr.push(prices[i]);
    } else {
      arr.push(prices[i]);
    }
  }

  return max;
};

// @lc code=end

