/*
 * @lc app=leetcode id=49 lang=javascript
 *
 * [49] Group Anagrams
 */

// @lc code=start
/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
  // const map = new Map() 

  // for (let i = 0; i < strs.length; i++) {
  //   const k = strs[i].split('').sort().join('')
  //   const v = map.get(k)

  //   map.set(k, Array.isArray(map.get(k)) ? [...v, strs[i]] : [strs[i]])
  // }

  // return [...map.values()]
  const map = new Map()
  const code = "a".charCodeAt(0)

  for (const i of strs) {
    const freq = new Array(26).fill(0)

    for (let l = 0; l < i.length; l++) {
      freq[i.charCodeAt(l) - code] = freq[i.charCodeAt(l) - code] + 1
    }

    const k = freq.join()
    const v = map.get(k)

    map.set(k, Array.isArray(v) ? [...v, i] : [i])
  }

  return [...map.values()]
};
// @lc code=end
