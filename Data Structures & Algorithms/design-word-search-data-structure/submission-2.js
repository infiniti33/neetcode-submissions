class Node {
    constructor(isWord) {
        this.isWord = isWord;
        this.children = new Array(26);
    }
}
class WordDictionary {
    constructor() {
        this.tree = new Node(false);
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let node = this.tree;
        for (const c of word) {
            const key = c.charCodeAt(0) - 'a'.charCodeAt(0);
            if (!node.children[key]) node.children[key] = new Node(false);
            node = node.children[key];
        }
        node.isWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word, node) {
        node ??= this.tree;
        for (let i = 0; i < word.length; i++) {
            const c = word[i];
            if (c === '.') {
                for (const letter of node.children) {
                    if (letter && this.search(word.slice(i + 1), letter)) return true;
                }
                return false;
            } else {
                const key = c.charCodeAt(0) - 'a'.charCodeAt(0);
                if (!node.children[key]) return false;
                node = node.children[key];
            }
        }
        return node.isWord;
    }
}
