class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        const ROWS = grid.length;
        const COLS = grid[0].length;

        let fresh = 0;
        const q = new Queue();

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] === 1) {
                    fresh++;
                }
                if (grid[r][c] === 2) {
                    q.enqueue([r, c]);
                }
            }
        }

        if (fresh === 0) return 0;

        let mins = 0;
        while (!q.isEmpty()) {
            mins++;
            for (let i = q.size(); i > 0; i--) {
                const [r, c] = q.dequeue();

                const neighbors = [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]];
                for (const [nr, nc] of neighbors) {
                    if (nr >= 0 && nc >= 0 && nr < ROWS && nc < COLS && grid[nr][nc] === 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        if (fresh === 0) return mins;
                        q.enqueue([nr, nc]);
                    }
                }
            }
        }

        return -1;
    }
}