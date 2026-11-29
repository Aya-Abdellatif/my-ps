/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
var maximumAND = function(nums, k, m) {
    let answer = 0;

    for(let bit = 30; bit >=0; bit--){
        const candidate = answer | (1 << bit);

        const costs = nums.map(num => getCost(num, candidate));
        costs.sort((a, b) => a - b);

        let totalCost = 0;
        for(let i = 0; i < m; i++){
            totalCost += costs[i];
        }

        if(totalCost <= k){
            answer = candidate;
        }
    }

    return answer;
};

function getCost(num, target){

    for(let bit = 30; bit >= 0; bit--){
        const mask = 1 << bit;

        if((target & mask) && !(num & mask)){
            const power = 2 ** bit;
            return power - (num % power) + (target % power);
        }
    }

    return 0;
}

// greedy - bit manipulation - sorting
// time: O(n log n)
// space: O(n)