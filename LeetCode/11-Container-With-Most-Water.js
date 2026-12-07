/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {

    // Two Pointers
    // Time: O(n)
    // Space: O(1)

    let left = 0, right = height.length - 1;
    let maxAmount = 0;

    while(left < right){
        const h = Math.min(height[left], height[right]);
        const w = right - left;
        maxAmount = Math.max(maxAmount, (w * h));

        if(height[left] <= height[right]){
            left++;
        }
        else{
            right--;
        }
    }

    return maxAmount;
};

/**
    // Will not work (time limit exceed)
    // Brute Force
    
    // Time: O(n^2)
    // Space: O(1);

    let maxWater = 0;

    for (let i = 0; i < height.length; i++) {
        for (let j = i + 1; j < height.length; j++) {
            const width = j - i;
            const h = Math.min(height[i], height[j]);

            const area = width * h;

            maxWater = Math.max(maxWater, area);
        }
    }

    return maxWater; 
 */