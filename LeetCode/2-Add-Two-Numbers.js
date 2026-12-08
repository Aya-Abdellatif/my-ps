/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {

    // Let n be the length of l1 and m be the length of l2.
    // - Time Complexity: O(max(n, m)) — we visit each node once.
    // - Space Complexity: O(max(n, m)) — for the resulting linked lis
    
    let dummy = new ListNode(0); // new list
    let current = dummy;
    let carry = 0, sum  = 0;

    while(l1 || l2 || carry){
        sum = carry;

        if(l1){
            sum += l1.val;
            l1 = l1.next;
        }

        if(l2){
            sum += l2.val;
            l2 = l2.next;
        }

        carry = Math.floor(sum / 10); // (7 / 10 = 0) (10 / 10 = 1) (9 / 10 = 0)

        current.next = new ListNode(sum % 10); // (7 % 10 = 7) (10 % 10 = 0)

        current = current.next;
    }

    return dummy.next;
};