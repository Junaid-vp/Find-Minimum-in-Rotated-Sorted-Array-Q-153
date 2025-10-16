// Find Minimum in Rotated Sorted Array


/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function(nums) {
    return Math.min(...nums)
};

console.log(findMin([3,4,5,1,2]));
