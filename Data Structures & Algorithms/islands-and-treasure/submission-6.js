class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        const ROWS = grid.length;
        const COLS = grid[0].length;

        const q = new Queue();

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] === 0) {
                    q.enqueue([r, c]);
                }
            }
        }

        let distance = 1;
        while (!q.isEmpty()) {
            for (let i = q.size(); i > 0; i--) {
                const [r, c] = q.dequeue();
                const neighbors = [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]];

                for (const [nr, nc] of neighbors) {
                    if (nr >= 0 && nc >= 0 && nr < ROWS && nc < COLS && grid[nr][nc] === 2147483647) {
                        grid[nr][nc] = distance;
                        q.enqueue([nr, nc]);
                    }
                }
            }
            distance++;
        }
    }
}
