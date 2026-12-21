class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    findWords(board, words) {
        const dict = new WordDict();
        for (const word of words) {
            dict.add(word);
        }

        const result = [];

        const visited = new Set();
        const dfs = (r, c, letters) => {
            const key = `${r},${c}`;
            if (r < 0 || c < 0 || r >= board.length || c >= board[0].length || visited.has(key)) return;

            const candidate = letters + board[r][c];
            if (!dict.hasPrefix(candidate)) return;

            if (dict.hasWord(candidate)) {
                result.push(candidate);
                dict.remove(candidate);
            }

            visited.add(key);

            const neighbors = [[r, c - 1], [r, c + 1], [r - 1, c], [r + 1, c]];
            for (const [nr, nc] of neighbors) {
                dfs(nr, nc, candidate);
            }

            visited.delete(key);
        }

        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board[0].length; c++) {
                dfs(r, c, '');
            }
        }

        return result;
    }
}

class TrieNode {
    constructor() {
        this.children = new Array(26).fill(null);
        this.isWord = false;
    }
}

class WordDict {
    constructor() {
        this.root = new TrieNode();
    }

    add(word) {
        let current = this.root;
        for (const c of word) {
            const i = c.charCodeAt(0) - 97;
            if (!current.children[i]) {
                current.children[i] = new TrieNode();
            }
            current = current.children[i];
        }
        current.isWord = true;
    }

    remove(word) {
        let current = this.root;
        for (const c of word) {
            const i = c.charCodeAt(0) - 97;
            if (!current.children[i]) return;
            current = current.children[i];
        }
        current.isWord = false;
    }

    hasWord(word) {
        let current = this.root;
        for (const c of word) {
            const i = c.charCodeAt(0) - 97;
            if (!current.children[i]) return false;
            current = current.children[i];
        }
        return current.isWord;
    }

    hasPrefix(prefix) {
        let current = this.root;
        for (const c of prefix) {
            const i = c.charCodeAt(0) - 97;
            if (!current.children[i]) return false;
            current = current.children[i];
        }
        return true;
    }
}