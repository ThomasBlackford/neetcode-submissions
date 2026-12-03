class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();

        for (const w of strs) {
            const c = new Array(26).fill(0);

            for (const char of w) {
                c[char.charCodeAt(0) - 97]++;

            }

            const key = c.join(",");

            if (!map.has(key)) {
                map.set(key, []);
            }

            map.get(key).push(w);
            
        }

        return Array.from(map.values());
    }
}
