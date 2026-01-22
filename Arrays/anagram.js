/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    if (s.length !== t.length) {
        return false
    }

    const freq = []

    let xorSum = 0
    for (let i = 0; i < s.length; i++) {
        xorSum = s[i] ^ t[i]
        freq[s.charCodeAt(i)] = (freq[s.charCodeAt(i)] || 0) + 1
        freq[t.charCodeAt(i)] = (freq[t.charCodeAt(i)] || 0) - 1
    }

    return xorSum === 0 && freq.every((item) => item === 0)
};

