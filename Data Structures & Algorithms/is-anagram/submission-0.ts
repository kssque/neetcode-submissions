class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const str1 = this.countChars(s);
        const str2 = this.countChars(t);
        return str1.every((value, index) => value === str2[index]);

    }
    countChars(str: string): number[] {
        const result = new Array(26).fill(0);
        for (const c of str) {
            result[c.charCodeAt(0) - 97] += 1;  
        }
        return result;
    }
}
