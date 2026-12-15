class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets) {
        const map = new Map();

        for (const [from, to] of tickets) {
            if (!map.has(from)) {
                map.set(from, []);
            }
            map.get(from).push(to);
        }
        // Sort destinations in reverse lexicographical order so we can pop from the end
        for (const [from, dests] of map) {
            dests.sort().reverse();
        }
        const flightPath = [];
        const stack = ['JFK'];

        // Hierholzer's algorithm for finding Eulerian path
        while (stack.length > 0) {
            const curr = stack[stack.length - 1];
            if (map.has(curr) && map.get(curr).length > 0) {
                stack.push(map.get(curr).pop());
            } else {
                flightPath.push(stack.pop());
            }
        }
        return flightPath.reverse();
    }
}
