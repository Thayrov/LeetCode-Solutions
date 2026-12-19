/*
1961. Check If String Is a Prefix of Array

Given a string s and an array of strings words, determine whether s is a prefix string of words.

A string s is a prefix string of words if s can be made by concatenating the first k strings in words for some positive k no larger than words.length.

Return true if s is a prefix string of words, or false otherwise.

Example 1:
Input: s = "iloveleetcode", words = ["i","love","leetcode","apples"]
Output: true
Explanation:
s can be made by concatenating "i", "love", and "leetcode" together.

Example 2:
Input: s = "iloveleetcode", words = ["apples","i","love","leetcode"]
Output: false
Explanation:
It is impossible to make s using a prefix of arr.

Constraints:
1 <= words.length <= 100
1 <= words[i].length <= 20
1 <= s.length <= 1000
words[i] and s consist of only lowercase English letters.

</> Typescript code:
*/

function isPrefixString(s: string, words: string[]): boolean {
  // Track how much of s matches complete words.
  let offset = 0;
  // Visit words in prefix order.
  for (const word of words) {
    // Reject a mismatch or a word that extends past s.
    if (!s.startsWith(word, offset)) return false;
    // Advance to the next word boundary.
    offset += word.length;
    // Accept only when a complete word ends exactly at s.length.
    if (offset === s.length) return true;
  }
  // Reject if the words end before s is matched.
  return false;
}
