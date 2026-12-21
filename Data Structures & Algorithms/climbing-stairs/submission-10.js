class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        if (n === 1) return 1;

        let first = 1;
        let second = 2;

        let i = 2;
        while (i < n) {
            const tmp = second;
            second = first + second;
            first = tmp;
            i++;
        }

        return second;
    }
}
