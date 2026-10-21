class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groups = new Map<string, string[]>();
        for (const str of strs) {
            const key = keyOf(str);
            const group = groups.get(key);
            if (group === undefined) {
                groups.set(key, [str]);
            } else {
                group.push(str);
            }
        }
        return [...groups.values()];
    }
}

function keyOf(str: string) {
    const counts = new Array(26).fill(0);
    for (const c of str) {
        counts[c.charCodeAt(0) - 97] += 1;
    }
    return counts.join(',');
}
