class Solution {
    /**
     * @param {number[]} students
     * @param {number[]} sandwiches
     * @return {number}
     */
    countStudents(students: number[], sandwiches: number[]): number {
        let studentsCount = students.length;
        let retryCount = 0;
        while (studentsCount != 0) {            
            let currentSudent = students.shift();
            if (sandwiches[0] == currentSudent) {
                sandwiches.shift();
                --studentsCount;
                retryCount = 0;
            } else {                
                students.push(currentSudent);  
                if (retryCount == 0)
                    retryCount = studentsCount;
                else {
                    --retryCount;
                    if (retryCount == 0)
                        break;
                }
            }            
        }

        return studentsCount;
    }
}
