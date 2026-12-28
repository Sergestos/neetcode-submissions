class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        if (s.length % 2 != 0)
            return false;
            
        let bracketOrder = [];
        for (let b of s) {
            if (["{", "[", "("].some((x) => x == b)) {
                bracketOrder.push(b);
            } else {
                let last = bracketOrder.pop();

                if (b == "}" && last != "{") {
                    return false;
                } else if (b == "]" && last != "[") {
                    return false;
                } else if (b == ")" && last != "(") {
                    return false;
                }
            }

        }

        return bracketOrder.length == 0;
    }
}
