/*
2060. Check if an Original String Exists Given Two Encoded Strings

An original string, consisting of lowercase English letters, can be encoded by the following steps:

	Arbitrarily split it into a sequence of some number of non-empty substrings.
	Arbitrarily choose some elements (possibly none) of the sequence, and replace each with its length (as a numeric string).
	Concatenate the sequence as the encoded string.

For example, one way to encode an original string "abcdefghijklmnop" might be:

	Split it as a sequence: ["ab", "cdefghijklmn", "o", "p"].
	Choose the second and third elements to be replaced by their lengths, respectively. The sequence becomes ["ab", "12", "1", "p"].
	Concatenate the elements of the sequence to get the encoded string: "ab121p".

Given two encoded strings s1 and s2, consisting of lowercase English letters and digits 1-9 (inclusive), return true if there exists an original string that could be encoded as both s1 and s2. Otherwise, return false.

Note: The test cases are generated such that the number of consecutive digits in s1 and s2 does not exceed 3.

OriginalTypeScriptExample 1:

Input: s1 = "internationalization", s2 = "i18n"
Output: true
Explanation: It is possible that "internationalization" was the original string.
- "internationalization"
  -> Split:       ["internationalization"]
  -> Do not replace any element
  -> Concatenate:  "internationalization", which is s1.
- "internationalization"
  -> Split:       ["i", "nternationalizatio", "n"]
  -> Replace:     ["i", "18",                 "n"]
  -> Concatenate:  "i18n", which is s2

Example 2:

Input: s1 = "l123e", s2 = "44"
Output: true
Explanation: It is possible that "leetcode" was the original string.
- "leetcode"
  -> Split:      ["l", "e", "et", "cod", "e"]
  -> Replace:    ["l", "1", "2",  "3",   "e"]
  -> Concatenate: "l123e", which is s1.
- "leetcode"
  -> Split:      ["leet", "code"]
  -> Replace:    ["4",    "4"]
  -> Concatenate: "44", which is s2.

Example 3:

Input: s1 = "a5b", s2 = "c5b"
Output: false
Explanation: It is impossible.
- The original string encoded as s1 must start with the letter 'a'.
- The original string encoded as s2 must start with the letter 'c'.

Constraints:

	1 <= s1.length, s2.length <= 40
	s1 and s2 consist of digits 1-9 (inclusive), and lowercase English letters only.
	The number of consecutive digits in s1 and s2 does not exceed 3.

</> Typescript code:
*/

function possiblyEquals(s1: string, s2: string): boolean {
  // Cache the input lengths and the width of the second index.
  const n = s1.length, m = s2.length, columns = m + 1;
  // The largest token is 999, and only the lagging side can add a token.
  const limit = 999, width = 2 * limit + 1;
  // Store visited states by the two indices and their signed length difference.
  const seen = new Uint8Array((n + 1) * columns * width);

  // Positive gap means the first prefix has unmatched wildcard characters.
  function match(i: number, j: number, gap: number): boolean {
    // Once both encodings are consumed, their decoded lengths must agree.
    if (i === n && j === m) return gap === 0;
    // Pack the state into a single array index.
    const state = (i * columns + j) * width + gap + limit;
    // Every move advances an index, so a revisited state already failed.
    if (seen[state]) return false;
    seen[state] = 1;

    // Convert the current characters to digit offsets.
    const a = s1.charCodeAt(i) - 48, b = s2.charCodeAt(j) - 48;
    // When the first prefix is behind or tied, try each valid numeric token.
    if (gap <= 0 && a >= 1 && a <= 9) {
      // Extend the token one digit at a time to cover every partition.
      for (let end = i, count = 0; end < n; end++) {
        const digit = s1.charCodeAt(end) - 48;
        // A letter ends the numeric run.
        if (digit < 1 || digit > 9) break;
        count = count * 10 + digit;
        // The first prefix gains this many wildcards.
        if (match(end + 1, j, gap + count)) return true;
      }
    }
    // When the second prefix is behind or tied, try its numeric tokens.
    if (gap >= 0 && b >= 1 && b <= 9) {
      // Extend the token one digit at a time to cover every partition.
      for (let end = j, count = 0; end < m; end++) {
        const digit = s2.charCodeAt(end) - 48;
        // A letter ends the numeric run.
        if (digit < 1 || digit > 9) break;
        count = count * 10 + digit;
        // The second prefix gains this many wildcards.
        if (match(i, end + 1, gap - count)) return true;
      }
    }
    // Use one wildcard from the leading side to match a lagging literal.
    if (gap < 0 && a > 9) return match(i + 1, j, gap + 1);
    if (gap > 0 && b > 9) return match(i, j + 1, gap - 1);
    // At equal lengths, advance both sides only when their literals agree.
    return gap === 0 && a > 9 && a === b && match(i + 1, j + 1, 0);
  }

  // Begin with empty prefixes and no unmatched characters.
  return match(0, 0, 0);
}
