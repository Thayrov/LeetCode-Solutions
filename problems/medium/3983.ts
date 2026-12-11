/*
3983. Subsequence After One Replacement

You are given two strings s and t consisting of lowercase English letters.
You may choose at most one index in s and replace the character at that index with any lowercase English letter.
Return true if it is possible to make s a subsequence of t; otherwise, return false.

Example 1:
Input: s = "cat", t = "chat"
Output: true
Explanation:
Replace s[1] from 'a' to 'h'. The resulting string is "cht".
"cht" is a subsequence of "chat" because we can match 'c', 'h', and 't' in order.

Example 2:
Input: s = "plane", t = "apple"
Output: false
Explanation:
The characters 'p', 'l', and 'e' can be matched in t, but the remaining characters cannot be matched while preserving the required order.
Even after replacing any one character in s, it is impossible to make s a subsequence of t.

Constraints:
1 <= s.length, t.length <= 10^5
s and t consist only of lowercase English letters.

</> Typescript code:
*/

function canMakeSubsequence(s: string, t: string): boolean {
  // Cache the number of characters that must be matched.
  const n = s.length;
  // Reject inputs with too few target positions.
  if (n > t.length) return false;
  // Track the longest prefix matched without a replacement.
  let exact = 0;
  // Track the longest prefix matched with at most one replacement.
  let flexible = 0;
  // Process each target character once, in order.
  for (let i = 0; i < t.length; i++) {
    // Read the character shared by both transitions.
    const ch = t[i];
    // Extend the flexible prefix when its next character matches.
    if (s[flexible] === ch) flexible++;
    // Use the current position as a replacement after the previous exact prefix.
    if (exact + 1 > flexible) flexible = exact + 1;
    // Stop as soon as the entire source can be matched.
    if (flexible === n) return true;
    // Extend the exact prefix only after both flexible transitions use its old value.
    if (s[exact] === ch) exact++;
  }
  // Report failure after consuming all target positions.
  return false;
}
