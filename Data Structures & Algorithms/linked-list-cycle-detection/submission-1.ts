/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head: ListNode | null): boolean {
        if (!head)
            return false; 
            
        let slow = head;
        let fast = head.next;

        while (slow || fast) {
            if (slow == fast)
                return true;

            slow = slow.next;

            if (fast && fast.next)
                fast = fast.next.next;   
            else if (fast) {
                fast = fast.next;
            }   
        }

        return false;
    }
}
