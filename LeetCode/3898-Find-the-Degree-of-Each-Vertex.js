/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var findDegrees = function(matrix) {
    // Time: O(n^2)
    // Auxiliary Space: O(n) -> Total Space including input: O(n^2)
    let result = new Array(matrix.length);
    for(let i = 0; i < matrix.length; i++){
        let count = 0;
        for(let j = 0; j < matrix.length; j++){
            if(matrix[i][j] === 1)
                count += 1;
        }
        result[i] = count;
    }
    return result;
};