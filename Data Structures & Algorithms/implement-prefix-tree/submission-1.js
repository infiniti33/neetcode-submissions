class Node {
    constructor(isWordEnd = false) {
        this.children = new Map();
        this.isWordEnd = isWordEnd;
    }
}
class PrefixTree {
    constructor() {
        this.tree = new Node();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        if (!word.length) return;
        let node = this.tree;
        let i = 0;
        for (const c of word) {
            if (!node.children.has(c)) {
                node.children.set(c, new Node());
            }
            node = node.children.get(c);
        }
        node.isWordEnd = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        const node = this.getLastNode(word);
        return !!node && node.isWordEnd;
    }

    getLastNode(pre) {
        let node = this.tree;
        for (const c of pre) {
            if (!node.children.has(c)) return null;
            node = node.children.get(c);
        }
        return node;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        if (this.getLastNode(prefix) !== null) {
            return true;
        }
        return false;
    }
}
