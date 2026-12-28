class MinStack {
    private array: Array<number>;
    private pointer: number;

    private minValPointer: number;
    private minValArray: Array<number>;

    constructor() {
        this.array = new Array<number>();    
        this.pointer = -1;

        this.minValArray = new Array<number>();
        this.minValPointer = -1;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        ++this.pointer;
        this.array[this.pointer] = val;

        let temp = this.minValArray[this.minValPointer];
        if (this.minValPointer == -1 || val <= temp) {
            ++this.minValPointer;
            this.minValArray[this.minValPointer] = val;
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        let val = this.array[this.pointer];
        --this.pointer;

        if (this.minValPointer != -1) {
            let temp = this.minValArray[this.minValPointer];
            if (val == temp) {
                --this.minValPointer;
            }
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        let val = this.array[this.pointer];
        return val;
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.minValArray[this.minValPointer];
    }
}
