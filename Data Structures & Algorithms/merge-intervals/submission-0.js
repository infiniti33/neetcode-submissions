class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        intervals.sort((a, b) => a[0] - b[0]);

        const result = [intervals[0]];

        for (let i = 1; i < intervals.length; i++) {
            const lastInserted = result[result.length - 1];
            if (intervals[i][0] > lastInserted[1]) {
                result.push(intervals[i]);
            } else {
                lastInserted[0] = Math.min(lastInserted[0], intervals[i][0]);
                lastInserted[1] = Math.max(lastInserted[1], intervals[i][1]);
            }
        }

        return result;
    }
}
