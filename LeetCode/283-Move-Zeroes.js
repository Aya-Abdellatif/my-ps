/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(nums) {

    // two pointers
    // time: O(n)
    // space: O(1)

    let i = 0, nonZero = 0, temp;
    while(i < nums.length){
        if(nums[i] !== 0){
            temp = nums[nonZero];
            nums[nonZero] = nums[i];
            nums[i] = temp;
            
            nonZero++;
        }

        i++;
    }

    return nums;
};