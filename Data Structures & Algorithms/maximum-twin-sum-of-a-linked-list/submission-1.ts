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
     * @return {number}
     */
    pairSum(head: ListNode | null): number {
        let middle = this.getMiddle(head);
        let middelReversed = this.reverse(middle);

        let max = 0;
        while (middelReversed) {
            let tempMax = middelReversed.val + head.val;
            if (tempMax > max) {
                max = tempMax;
            }
            middelReversed = middelReversed.next;
            head = head.next;
        }

        return max;
    }

    private getMiddle(head: ListNode | null): ListNode {
        let slow = head;
        let fast = head;
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
        }

        return slow;
    }

    private reverse(head: ListNode | null): ListNode {
        let reversed: ListNode | null = null;
        while (head) {
            reversed = new ListNode(head.val, reversed);
            head = head.next;
        }

        return reversed;
    }
}
