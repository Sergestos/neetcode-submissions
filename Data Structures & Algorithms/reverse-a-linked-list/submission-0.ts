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
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode | null {
        let reversed: ListNode | null = null;
        while (head) {
            let t = new ListNode(head.val, reversed);
            reversed = t;
            head = head.next;
        }

        return reversed;
    }
}
