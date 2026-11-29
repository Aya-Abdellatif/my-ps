/**
 * @param {number[][]} coins
 * @param {number} k
 * @return {number}
 */
var maximumCoins = function(coins, k) {
    coins.sort((a, b)=> a[0] - b[0]);

    const result1 = solve(coins, k);

    coins = coins.map(([l, r, c]) => [-r, -l, c]);
    coins.reverse();

    const result2 = solve(coins, k);

    return Math.max(result1, result2);

};

function solve(coins, k){
    let sum = 0, j = 0, res = 0;

    for(const [l, r, c] of coins){

        //let windowStart = l;
        //let windowEnd = l + k - 1;
        const afterWindowEnd = l + k;

        // intervals completely inside the window
        while(j < coins.length && coins[j][1] < afterWindowEnd){
            
            const intervalLength = coins[j][1] - coins[j][0] + 1
            sum += intervalLength * coins[j][2];

            j++;
        }

        // Calculate the partial overlap with the next interval
        let partial = 0;
        if(j < coins.length && coins[j][0] < afterWindowEnd){
            const intervalLength = coins[j][1] - coins[j][0] + 1
            const overlapLength = Math.min(afterWindowEnd - coins[j][0], intervalLength);
            
            partial = overlapLength * coins[j][2];
        }

        res = Math.max(res, sum + partial);
        
        // Remove the current interval before moving forward
        sum -= (r - l + 1) * c;
    }
    return res;
}

/**
(Two Pointers + Sliding Window)
Idea: Sort the intervals by their starting position. For each interval, consider a window of k consecutive bags starting at its left boundary. Use two pointers to calculate the total coins inside the window efficiently.

Since the optimal window may be aligned from either direction, run the algorithm twice:
    1. On the original intervals.
    2. On the reversed intervals, using coordinate transformation.
--------------------------------------------------------------------------

Time Complexity: \(O(n \log n)\)
    - Sorting: \(O(n \log n)\)
    - Each solve call: \(O(n)\), because pointer j only moves forward.
    - We call solve twice: \(O(2n) = O(n)\).

Space Complexity: \(O(n)\) for the transformed intervals.

 */