/*
3545. Minimum Deletions for At Most K Distinct Characters

You are given a string s consisting of lowercase English letters, and an integer k.

Your task is to delete some (possibly none) of the characters in the string so that the number of distinct characters in the resulting string is at most k.

Return the minimum number of deletions required to achieve this.

Example 1:
Input: s = "abc", k = 2
Output: 1
Explanation:
s has three distinct characters: 'a', 'b' and 'c', each with a frequency of 1.
Since we can have at most k = 2 distinct characters, remove all occurrences of any one character from the string.
For example, removing all occurrences of 'c' results in at most k distinct characters. Thus, the answer is 1.

Example 2:

Input: s = "aabb", k = 2
Output: 0
Explanation:
s has two distinct characters ('a' and 'b') with frequencies of 2 and 2, respectively.
Since we can have at most k = 2 distinct characters, no deletions are required. Thus, the answer is 0.

Example 3:

Input: s = "yyyzz", k = 1
Output: 2
Explanation:
s has two distinct characters ('y' and 'z') with frequencies of 3 and 2, respectively.
Since we can have at most k = 1 distinct character, remove all occurrences of any one character from the string.
Removing all 'z' results in at most k distinct characters. Thus, the answer is 2.

Constraints:
1 <= s.length <= 16
1 <= k <= 16
s consists only of lowercase English letters.

</> Typescript code:
*/

// Compute the minimum characters to delete.
function minDeletion(s: string, k: number): number {
  // Even an all-distinct string already fits.
  if (s.length <= k) return 0;
  // Count each lowercase letter in a fixed slot.
  const counts = new Uint8Array(26);
  // Track the distinct count minus the allowed count.
  let excess = -k;
  // Visit each character once.
  for (let i = 0; i < s.length; i++) {
    // Convert the letter to a zero-based index.
    const letter = s.charCodeAt(i) - 97;
    // Count a distinct letter only on its first occurrence.
    if (counts[letter]++ === 0) excess++;
  }
  // Stop if the actual distinct count fits.
  if (excess <= 0) return 0;
  // Bucket distinct letters by occurrence count.
  const groups = new Uint8Array(s.length + 1);
  // Exclude letters that never appeared.
  for (const count of counts) if (count > 0) groups[count]++;
  // Accumulate the cost of removing whole letter groups.
  let deletions = 0;
  // Remove the cheapest groups first.
  for (let count = 1; excess > 0; count++) {
    // Take only as many groups as still need removal.
    const remove = Math.min(excess, groups[count]);
    // Pay once for every occurrence removed.
    deletions += count * remove;
    // Reduce the remaining distinct-count excess.
    excess -= remove;
  }
  // Return the total number of characters removed.
  return deletions;
}
