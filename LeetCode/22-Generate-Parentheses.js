/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function(n) {
    // BackTracking
    // Time	O(n * C_n)
    // Auxiliary Space	O(n)
    // Output Space	O(n * C_n)
  
    const result = [];

  function backTracking(current, open, close){
    // When do I have a complete answer
    if(current.length === 2 * n){
        result.push(current);
        return;
    }

    // add open
    if(open < n){
        backTracking(current + '(', open + 1, close)
    }

    // add close
    if(close < open){
        backTracking(current + ')', open, close + 1);
    }


  } 

    backTracking("", 0, 0);

    return result;

};