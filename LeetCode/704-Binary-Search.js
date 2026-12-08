/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) {
    // Binary Search
    // Time: O(log n)
    // space: O(1)

    let left = 0, right = nums.length - 1
    while(left <= right){
        let mid = Math.floor((right + left) / 2);

        if(target < nums[mid]){
            right = mid - 1;
        }
        else if(target > nums[mid]){
            left = mid + 1;
        }
        else{
            return mid;
        }
    }

    return -1;
};