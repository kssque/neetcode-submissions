class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs: string[]): string {
        let result = '';
        for (const str of strs) {
            for (let i = str.length; i > 0; i--) {
                const prefix = str.slice(0, i);
                if (isPrefixOfAll(strs, prefix)) {
                    if (result.length < prefix.length) {
                        result = prefix;
                    }
                }
            }
        }

        return result;
    }
}

function isPrefixOfAll(strs: string[], prefix: string) {
    return strs.every((s) => s.startsWith(prefix));
}