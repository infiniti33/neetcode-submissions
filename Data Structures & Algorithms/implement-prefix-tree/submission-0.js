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
        while (node.children.has(word[i]) && i < word.length) {
            node = node.children.get(word[i]);
            i++;
        }
        while (i < word.length) {
            node.children.set(word[i], new Node());
            node = node.children.get(word[i]);
            i++;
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
