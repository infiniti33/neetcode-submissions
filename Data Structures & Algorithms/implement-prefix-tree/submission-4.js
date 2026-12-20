class Node {
    constructor(isWord = false) {
        this.children = new Map();
        this.word = isWord;
    }
}

class PrefixTree {
    constructor() {
        this.children = new Map();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let current = this;
        for (const c of word) {
            if (!current.children.has(c)) {
                current.children.set(c, new Node());
            }
            current = current.children.get(c);
        }
        current.word = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let current = this;
        for (const c of word) {
            if (!current.children.has(c)) return false;
            current = current.children.get(c);
        }
        return current.word;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let current = this;
        for (const c of prefix) {
            if (!current.children.has(c)) return false;
            current = current.children.get(c);
        }
        return true;
    }
}
