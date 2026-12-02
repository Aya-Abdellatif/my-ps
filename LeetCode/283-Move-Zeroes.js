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

    /*
    let left = 0;

    for (let right = 0; right < nums.length; right++) {
        if (nums[right] !== 0) {
            [nums[right], nums[left]] = [nums[left], nums[right]];
            left++;
        }
    }
    */

    return nums;
};