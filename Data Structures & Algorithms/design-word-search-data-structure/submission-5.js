class Node {
    constructor() {
        this.children = new Array(26).fill(null);
        this.isWord = false;
    }
}
class WordDictionary {
    constructor() {
        this.root = new Node();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let current = this.root;
        for (const c of word) {
            let i = c.charCodeAt(0) - 97;
            if (!current.children[i]) {
                current.children[i] = new Node();
            }
            current = current.children[i];
        }
        current.isWord = true;
    }

    _search(start, word, current) {
        // if (start === word.length) return current.isWord;
        for (let i = start; i < word.length; i++) {
            const c = word[i];
            if (c === '.') {
                for (const child of current.children) {
                    if (child === null) continue;
                    if (this._search(i + 1, word, child)) return true;
                }
                return false;
            } else {
                const c = word[i];
                let idx = c.charCodeAt(0) - 97;
                if (!current.children[idx]) return false;
                current = current.children[idx];
            }
        }
        return current.isWord;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        return this._search(0, word, this.root);
    }
}
