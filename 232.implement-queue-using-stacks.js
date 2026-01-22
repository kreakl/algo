/*
 * @lc app=leetcode id=232 lang=javascript
 *
 * [232] Implement Queue using Stacks
 */

// @lc code=start

var MyQueue = function() {
  this.s1 = new Array()    
  this.s2 = new Array()
};

const peek = (x) => {
  return x[x.length - 1]
}

/** 
 * @param {number} x
 * @return {void}
 */
MyQueue.prototype.push = function(x) {
  this.s1.push(x)
};

/**
 * @return {number}
 */
MyQueue.prototype.pop = function() {
  this.peek()
  return this.s2.pop()
};

/**
 * @return {number}
 */
MyQueue.prototype.peek = function() {
  if (!this.s2.length) {
    while (this.s1.length) {
      this.s2.push(this.s1.pop())
    }
  }

  return peek(this.s2)
};

/**
 * @return {boolean}
 */
MyQueue.prototype.empty = function() {
  return !this.s1.length && !this.s2.length
};

/** 
 * Your MyQueue object will be instantiated and called as such:
 * var obj = new MyQueue()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.peek()
 * var param_4 = obj.empty()
 */
// @lc code=end
