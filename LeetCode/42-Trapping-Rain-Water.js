/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    // Two Pointers
    // time: O(n)
    // space: O(1)

    let left = 0, right = height.length - 1;
    let leftMax = 0, rightMax = 0, totalWater = 0;

    while(left < right){
        if(height[left] <= height[right]){
            if(height[left] >= leftMax){
                leftMax = height[left]
            }
            else{
                totalWater += leftMax - height[left];
            }

            left++;
        }
        else{
            if(height[right] >= rightMax){
                rightMax = height[right];
            }
            else{
                totalWater += rightMax - height[right];
            }

            right--;
        }
    }

    return totalWater;
};

/*
// prefix and suffix
// time: O(n)
// space: O(n)

    const n = height.length;

    const leftMax = new Array(n);
    const rightMax = new Array(n);

    leftMax[0] = height[0];
    for(let i = 1; i < n; i++){
        leftMax[i] = Math.max(leftMax[i - 1], height[i]);
    }

    rightMax[n - 1] = height[n - 1]
    for(let i = n - 2; i >= 0; i--){
        rightMax[i] = Math.max(rightMax[i + 1], height[i]);
    }

    let totalWater = 0;
    for(let i = 0; i < n; i++){
        totalWater += Math.max(0, Math.min(leftMax[i], rightMax[i]) - height[i]);
    }

    return totalWater;

*/