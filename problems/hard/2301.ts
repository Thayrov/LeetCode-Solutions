/*
2301. Match Substring After Replacement

You are given two strings s and sub. You are also given a 2D character array mappings where mappings[i] = [oldi, newi] indicates that you may perform the following operation any number of times:

Replace a character oldi of sub with newi.

Each character in sub cannot be replaced more than once.

Return true if it is possible to make sub a substring of s by replacing zero or more characters according to mappings. Otherwise, return false.

A substring is a contiguous non-empty sequence of characters within a string.

Example 1:
Input: s = "fool3e7bar", sub = "leet", mappings = [["e","3"],["t","7"],["t","8"]]
Output: true
Explanation:
Replace the first 'e' in sub with '3' and 't' in sub with '7'.
Now sub = "l3e7" is a substring of s, so we return true.

Example 2:
Input: s = "fooleetbar", sub = "f00l", mappings = [["o","0"]]
Output: false
Explanation:
The string "f00l" is not a substring of s and no replacements can be made.
Note that we cannot replace '0' with 'o'.

Example 3:
Input: s = "Fool33tbaR", sub = "leetd", mappings = [["e","3"],["t","7"],["t","8"],["d","b"],["p","b"]]
Output: true
Explanation:
Replace the first and second 'e' in sub with '3' and 'd' in sub with 'b'.
Now sub = "l33tb" is a substring of s, so we return true.

Constraints:
1 <= sub.length <= s.length <= 5000
0 <= mappings.length <= 1000
mappings[i].length == 2
oldi != newi
s and sub consist of uppercase and lowercase English letters and digits.
oldi and newi are either uppercase or lowercase English letters or digits.

</> Typescript code:
*/

// Match the pattern using directed, single-step replacements.
function matchReplacement(s: string, sub: string, mappings: string[][]): boolean {
  // Cache the pattern length.
  const m = sub.length;
  // Pack 32 pattern positions into each word.
  const words = (m + 31) >>> 5;
  // Give each ASCII character its unchanged value.
  const allowed = Array.from({ length: 128 }, (_, c) => [c]);
  // Add each directed replacement to its source character.
  for (const [from, to] of mappings) allowed[from.charCodeAt(0)].push(to.charCodeAt(0));

  // Store one pattern-position mask per input character.
  const masks = new Uint32Array(128 * words);
  // Build the masks from left to right across the pattern.
  for (let j = 0; j < m; j++) {
    // Select the bit for this position within its word.
    const bit = 1 << (j & 31);
    // Mark this position for every character that can match it.
    for (const c of allowed[sub.charCodeAt(j)]) masks[c * words + (j >>> 5)] |= bit;
  }

  // Track the pattern prefixes ending at the current text character.
  const active = new Uint32Array(words);
  // Select the final pattern position in the last word.
  const match = 1 << ((m - 1) & 31);
  // Advance through the input text one character at a time.
  for (let i = 0; i < s.length; i++) {
    // Locate the mask for the current input character.
    const offset = s.charCodeAt(i) * words;
    // Start a new candidate at this character.
    let carry = 1;
    // Shift matching prefixes across words from low bits to high bits.
    for (let w = 0; w < words; w++) {
      // Keep the old word for shifting and carry propagation.
      const previous = active[w];
      // Keep only the prefixes that can extend with this character.
      active[w] = ((previous << 1) | carry) & masks[offset + w];
      // Carry the old high bit into the next word.
      carry = previous >>> 31;
    }
    // Return as soon as a full pattern matches.
    if (active[words - 1] & match) return true;
  }
  // Every possible ending was checked without a full match.
  return false;
}
