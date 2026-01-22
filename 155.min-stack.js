/*
 * @lc app=leetcode id=155 lang=javascript
 *
 * [155] Min Stack
 */

// @lc code=start

var MinStack = function() {
  this.min = 10e9
  this.arr = []
};

/** 
* @param {number} val
* @return {void}
*/
MinStack.prototype.push = function(val) {
  this.min = Math.min(this.min, val)
  this.arr.push({ val: val, min: this.min })
};

/**
* @return {void}
*/
MinStack.prototype.pop = function() {

  if (this.min === this.top()) {
      this.arr.pop()
      this.min = this.arr[this.arr.length - 1]?.min
  } else {
      this.arr.pop()
  }
};

/**
* @return {number}
*/
MinStack.prototype.top = function() {
  console.log("🚀 ~ MinStack ~ top this.arr:", this.arr)
  console.log("🚀 ~ top this.arr[this.arr.length - 1]?.val:", this.arr[this.arr.length - 1]?.val)
  return this.arr[this.arr.length - 1]?.val
};

/**
* @return {number}
*/
MinStack.prototype.getMin = function() {
  console.log("🚀 ~ MinStack getMin ~ this.arr:", this.arr)
  console.log("🚀 ~ getMin this.min:", this.min)
  return this.min
};

/** 
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(val)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */
// @lc code=end

