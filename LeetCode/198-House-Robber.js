/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) {
    // db Tabulation (Bottom-Up DP)
    // time: O(n)
    // space: O(n) and could be O(1)

    // db[i] = maximum money we can rob starting from index i.
    // dp[i]= max((nums[i] + dp[i+2]), dp[i+1])
    // if we arrived after last house dp[n] = 0; dp[n + 1] = 0;
    
    const dp = new Array(nums.length + 2).fill(0); // O(n) space

    for(let i = nums.length - 1; i >= 0; i--){
        const robCurrent = nums[i] + dp[i + 2];
        const skipCurrent = dp[i + 1];

        dp[i] = Math.max(robCurrent, skipCurrent);
    }

    return dp[0];
};

/**

    // dp Memoization (Top-Down DP)
    // time: O(n)
    // space: O(n)

    const memo = new Array(nums.length).fill(-1);

    function dfs(i){

        if(i >= nums.length){
            return 0;
        }

        if(memo[i] !== -1){
            return memo[i];
        }

        const robCurrent = nums[i] + dfs(i + 2);
        const skipCurrent = dfs(i + 1);

        memo[i] =  Math.max(robCurrent, skipCurrent);

        return memo[i];
    }

    return dfs(0);

 */


/**

    // dfs will not work (time limit exceeded)
    // time: O(2^n) as each call can make 2 calls
    // space: O(n)

    function dfs(i){

        if(i >= nums.length){
            return 0;
        }

        const robCurrent = nums[i] + dfs(i + 2);
        const skipCurrent = dfs(i + 1);

        return Math.max(robCurrent, skipCurrent);
    }

    return dfs(0);

 */