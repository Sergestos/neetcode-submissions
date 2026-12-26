public class MyLinkedList {
    public int? val { get; set; } = null;
    public MyLinkedList next { get; set; } = null;
    public MyLinkedList prev { get; set; } = null;

    public MyLinkedList() {}

    public int Get(int index) {
        if (index == 0)
            return val ?? -1;


        var nextNode = next;
        var counter = 1;
        while (nextNode != null) {
            if (counter == index)
                return nextNode.val ?? -1;
            counter++;

            nextNode = nextNode.next;
        }

        return -1;
    }

    public void AddAtHead(int val) {

        if (this.val == null)
        {
            this.val = val;
            return;
        }

        var nextNode = new MyLinkedList();
        nextNode.val = this.val;
        nextNode.prev = this;
        this.val = val;
        if (next != null) {
            next.prev = nextNode;
            nextNode.next = next;
        }
        next = nextNode;
    }

    public void AddAtTail(int val) {
        var tail = this;
        while (tail != null && tail.next != null) {
            tail = tail.next;
        }

        var newTail = new MyLinkedList();
        newTail.val = val;
        newTail.prev = tail;
        tail.next = newTail;
    }

    public void AddAtIndex(int index, int val) {
        if (index == 0) {
            AddAtHead(val);
            return;
        }

        MyLinkedList nodeToMove = new MyLinkedList();
        var nextNode = next;
        var counter = 1;
        while (nextNode != null) {
            if (counter == index) {
                nodeToMove = nextNode;
                break;
            }

            counter++;

            nextNode = nextNode.next;
        }

        if (nextNode == null) {
            if (counter == index) {
                AddAtTail(val);
            }
            return;
        }

        var newNode = new MyLinkedList();
        newNode.val = val;
        newNode.next = nodeToMove;
        newNode.prev = nodeToMove.prev;

        var parentNodeToMove = nodeToMove.prev;
        parentNodeToMove.next = newNode;
        nodeToMove.prev = newNode;
    }

    public void DeleteAtIndex(int index) {
        if (index == 0) {            
            this.prev = null;
            return;
        }

        MyLinkedList nodeToDelete = new MyLinkedList();
        var nextNode = next;
        var counter = 1;
        while (nextNode != null) {
            if (counter == index) {
                nodeToDelete = nextNode;
                break;
            }

            counter++;

            nextNode = nextNode.next;
        }

        if (nextNode == null) {
            return;
        }

        var prevNode = nodeToDelete.prev;
        if (nodeToDelete.next != null) {
            prevNode.next = nodeToDelete.next;

            var nextAfterDeletedNode = nodeToDelete.next;
            nextAfterDeletedNode.prev = prevNode;        
        } 
        else 
        {
            prevNode.next = null;
        }
    }  
}

/**
 * Your MyLinkedList object will be instantiated and called as such:
 * MyLinkedList obj = new MyLinkedList();
 * int param_1 = obj.Get(index);
 * obj.AddAtHead(val);
 * obj.AddAtTail(val);
 * obj.AddAtIndex(index,val);
 * obj.DeleteAtIndex(index);
 */