class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs: string[]): string {
        let result = '';

        for (let i = strs[0].length; i > 0; i--) {
            const prefix = strs[0].slice(0, i);
            if (isPrefixOfAll(strs, prefix)) {
                if (result.length < prefix.length) {
                    result = prefix;
                }
            }
        }

        return result;
    }
}

function isPrefixOfAll(strs: string[], prefix: string) {
    return strs.every((s) => s.startsWith(prefix));
}