/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    // Frequency + HashMap
    // Time: O(n * k)
    // Space: O(n * k)
    
    const map = new Map();

    for(const str of strs){
        const count = new Array(26).fill(0);

        for(const char of str){
            const index = char.charCodeAt(0) - 97;
            count[index]++;
        }

        const key = count.join('#');

        if(!map.get(key)){
            map.set(key, []);
        }

        map.get(key).push(str);
    }

    return Array.from(map.values());
};

/**

// Hash Table - Sorting

    // k: length of a string, n: total number of strings (length of input)

    // Time Complexity: O(n * klogk)
        // Splitting: O(k), Sorting: O(k log k), Joining: O(k)
        // Map operations: O(1) average.

    // Space Complexity: O(n * k)
    
    const map = new Map();

    for(const str of strs){

        let key = str.split("").sort().join("");

        if(!map.get(key)){
            map.set(key, []);
        }

        map.get(key).push(str);
    }

    return Array.from(map.values());

 */