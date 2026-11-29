/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    const lastSeen = new Map();
    let left = 0, maxLength = 0;

    for(let right = 0; right < s.length; right++){
        const ch = s[right];

        if(lastSeen.has(ch) && lastSeen.get(ch) >= left){
            left = lastSeen.get(ch) + 1;
        }

        lastSeen.set(ch, right);

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
};

/*
Sliding Window + Hash Map.

Time	O(n)	        Each character is processed once
Space	O(min(n, k))	Map stores distinct characters in the relevant input
Where n is the string length, and k is the character set size.

Why is this O(n)?
Even though we have two pointers, neither pointer moves backwards. Each moves forward at most n times.

*/