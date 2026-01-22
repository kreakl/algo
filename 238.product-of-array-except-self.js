/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) {
  const a = new Array(nums.length).fill(1)
  const b = new Array(nums.length).fill(1)
  const r = new Array(nums.length).fill(1)

  for (let i = 1; i < nums.length; i++) {
    a[i] = a[i - 1] * nums[i - 1]
  }

  for (let i = nums.length - 2; i > 0; i--) {
    b[i] = a[i + 1] * nums[i + 1]
  }

  for (let i = 0; i < nums.length; i++) {
    r[i] = a[i] * b[i]
  }

  return r
};
