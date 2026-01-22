/*
 * @lc app=leetcode id=125 lang=javascript
 *
 * [125] Valid Palindrome
 */

// @lc code=start
/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (str) {
  str = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()

  return str == str.split("").reverse().join("");
};
// @lc code=end
