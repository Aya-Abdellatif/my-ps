/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) {
    // Hash Table - PrefixSum
    // Time: O(n)
    // Space: O(n)
    
    let counter = 0, prefixSum = 0;
    const freq = new Map();

    freq.set(0, 1);

    for(const num of nums){
        prefixSum += num;

        let needed = prefixSum - k;

        if(freq.get(needed)){
            counter += freq.get(needed);
        }

        freq.set(prefixSum, (freq.get(prefixSum) || 0) + 1);
    }

    return counter;

};

/*

// Brute Force
    // Time: O(n^2)
    // Space: O(1)

    //let sum = 0;
    let ans = 0;

    for(let i = 0; i < nums.length; i++){
        let sum = 0;
        for(let j = i; j < nums.length; j++){
            
            sum += nums[j];

            if(sum === k){
                ans++;
            }
        }
    }

    return ans;

*/