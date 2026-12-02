/*
1202. Smallest String With Swaps

You are given a string s, and an array of pairs of indices in the string pairs where pairs[i] = [a, b] indicates 2 indices(0-indexed) of the string.
You can swap the characters at any pair of indices in the given pairs any number of times.
Return the lexicographically smallest string that s can be changed to after using the swaps.

Example 1:
Input: s = "dcab", pairs = [[0,3],[1,2]]
Output: "bacd"
Explanation:
Swap s[0] and s[3], s = "bcad"
Swap s[1] and s[2], s = "bacd"

Example 2:
Input: s = "dcab", pairs = [[0,3],[1,2],[0,2]]
Output: "abcd"
Explanation:
Swap s[0] and s[3], s = "bcad"
Swap s[0] and s[2], s = "acbd"
Swap s[1] and s[2], s = "abcd"

Example 3:
Input: s = "cba", pairs = [[0,1],[1,2]]
Output: "abc"
Explanation:
Swap s[0] and s[1], s = "bca"
Swap s[1] and s[2], s = "bac"
Swap s[0] and s[1], s = "abc"

Constraints:
1 <= s.length <= 10^5
0 <= pairs.length <= 10^5
0 <= pairs[i][0], pairs[i][1] < s.length
s only contains lower case English letters.

</> Typescript code:
*/

// Expose LeetCode’s required TypeScript entry point.
function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  // An empty edge list leaves every character fixed.
  if (pairs.length === 0) return s;

  // Cache the string length for indexing and allocation.
  const n = s.length;
  // Roots store negative component sizes. Other entries store parent indices.
  const parent = new Int32Array(n).fill(-1);
  // Find the representative of an index.
  function find(i: number): number {
    // Follow parent links until reaching a root.
    while (parent[i] >= 0) {
      // Save the current parent before shortening the path.
      const next = parent[i];
      // Redirect to the grandparent when it exists.
      if (parent[next] >= 0) parent[i] = parent[next];
      // Advance to the saved parent.
      i = next;
    }
    // Return the component representative.
    return i;
  }

  // Treat each allowed swap as an undirected edge.
  for (const [a, b] of pairs) {
    // Find the first endpoint’s component.
    let x = find(a);
    // Find the second endpoint’s component.
    let y = find(b);
    // Ignore duplicate edges and self-swaps.
    if (x === y) continue;
    // Keep the larger component as the new root.
    if (parent[x] > parent[y]) [x, y] = [y, x];
    // Combine the two component sizes.
    parent[x] += parent[y];
    // Attach the smaller root to the larger one.
    parent[y] = x;
  }

  // Track the smallest unused index of each component.
  const head = new Int32Array(n).fill(-1);
  // Link the index lists within components.
  const nextIndex = new Int32Array(n);
  // Track the first occurrence in each letter bucket.
  const letterHead = new Int32Array(26).fill(-1);
  // Link occurrences of the same letter.
  const nextLetter = new Int32Array(n);
  // Cache the component of each bucketed occurrence.
  const component = new Int32Array(n);
  // Allocate the output slots.
  const answer = new Array<string>(n);

  // Visit indices backward so prepending produces ascending component lists.
  for (let i = n - 1; i >= 0; i--) {
    // Singleton roots have size one and cannot exchange characters.
    if (parent[i] === -1) {
      // Copy the fixed character directly.
      answer[i] = s[i];
      // Skip building list entries for this singleton.
      continue;
    }
    // Resolve the component after all unions are complete.
    const root = find(i);
    // Cache the representative for the assignment pass.
    component[i] = root;
    // Link this index to the previous head.
    nextIndex[i] = head[root];
    // Make this index the smallest in its component list.
    head[root] = i;

    // Map lowercase ASCII letters to buckets zero through 25.
    const letter = s.charCodeAt(i) - 97;
    // Link this occurrence to the previous bucket head.
    nextLetter[i] = letterHead[letter];
    // Prepend this occurrence to its letter bucket.
    letterHead[letter] = i;
  }

  // Process letters from smallest to largest.
  for (let letter = 0; letter < 26; letter++) {
    // Compute the output character once per bucket.
    const char = String.fromCharCode(97 + letter);
    // Visit every occurrence of the current letter.
    for (let i = letterHead[letter]; i >= 0; i = nextLetter[i]) {
      // Identify the component entitled to this occurrence.
      const root = component[i];
      // Take the component’s smallest unfilled index.
      const index = head[root];
      // Write the smallest remaining character there.
      answer[index] = char;
      // Advance to the next unfilled position.
      head[root] = nextIndex[index];
    }
  }

  // Join the fully populated output slots.
  return answer.join("");
}
