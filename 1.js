/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
   for (let i = 0; i < nums.length; i++) {
      if (i === nums.length - 1) {
         return;
      } else {
         if (nums[i] + nums[i + 1] === target) {
            return [i, i + 1];
         }
      }
   }
};

twoSum([2, 7, 11, 15], 9)