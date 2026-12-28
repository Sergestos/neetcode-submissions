class Solution {
    /**
     * @param {number[]} students
     * @param {number[]} sandwiches
     * @return {number}
     */
    countStudents(students: number[], sandwiches: number[]): number {
        let studentPointer = 0;
        let studentsCount = students.length;
        let retryCount = 0;
        while (studentsCount != 0) {            
            if (sandwiches[0] == students[studentPointer]) {
                sandwiches.shift();
                --studentsCount;
                retryCount = 0;
            } else {                
                students.push(students[studentPointer]);  
                if (retryCount == 0)
                    retryCount = studentsCount;
                else {
                    --retryCount;
                    if (retryCount == 0)
                        break;
                }
            }            

            ++studentPointer;       
        }

        return studentsCount;
    }
}
