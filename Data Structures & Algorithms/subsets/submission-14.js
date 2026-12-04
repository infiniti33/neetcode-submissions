class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        const result = [];

        const bt = (start, path) => {
            result.push([...path]);

            for (let i = start; i < nums.length; i++) {
                path.push(nums[i]);
                bt(i + 1, path);
                path.pop();
            }
        }

        bt(0, []);

        return result;
    }
}
