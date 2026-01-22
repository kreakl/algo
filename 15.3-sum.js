/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
  const result = new Array()
  nums.sort((a, b) => a - b)

  for (let i = 0; i < nums.length; i++) {
    let l = i + 1
    let j = nums.length - 1
    
    while (l < j) {
      const r = nums[i] + nums[l] + nums[j]
      if (r === 0) {
        const entry = [nums[i], nums[l], nums[j]]
        result.push(entry)
        let last_l_occurence = nums[l] , last_j_occurence = nums[j];  //Now again, to avoid duplicate triplets, we have to navigate to last occurences of num[l] and num[j] respectively
        while(l < j && nums[l] == last_l_occurence){   // Update the l and j with last occurences of l and j.
            l++;
        }
        while(l < j && nums[j] == last_j_occurence){
            j--;
        }
      } else if (r > 0) {
        j--
      } else {
        l++
      }
    }

    while (i + 1 < nums.length && nums[i + 1] == nums[i]) 
      i++;  
    }

  return result
};
