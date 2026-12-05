/*
3561. Resulting String After Adjacent Removals

You are given a string s consisting of lowercase English letters.

You must repeatedly perform the following operation while the string s has at least two consecutive characters:
Remove the leftmost pair of adjacent characters in the string that are consecutive in the alphabet, in either order (e.g., 'a' and 'b', or 'b' and 'a').
Shift the remaining characters to the left to fill the gap.

Return the resulting string after no more operations can be performed.

Note: Consider the alphabet as circular, thus 'a' and 'z' are consecutive.

Example 1:
Input: s = "abc"
Output: "c"
Explanation:
Remove "ab" from the string, leaving "c" as the remaining string.
No further operations are possible. Thus, the resulting string after all possible removals is "c".

Example 2:
Input: s = "adcb"
Output: ""
Explanation:
Remove "dc" from the string, leaving "ab" as the remaining string.
Remove "ab" from the string, leaving "" as the remaining string.
No further operations are possible. Thus, the resulting string after all possible removals is "".

Example 3:
Input: s = "zadb"
Output: "db"
Explanation:
Remove "za" from the string, leaving "db" as the remaining string.
No further operations are possible. Thus, the resulting string after all possible removals is "db".

Constraints:
1 <= s.length <= 10^5
s consists only of lowercase English letters.

</> Typescript code:
*/

function resultingString(s: string): string {
  // Keep the reduced prefix in a stack of characters.
  const stack: string[] = [];
  // Track the live stack size separately so removals only move the top.
  let size = 0;
  // Read characters in their original order.
  for (let i = 0; i < s.length; i++) {
    // Only compare against the top when the prefix is nonempty.
    if (size > 0) {
      // Measure the distance between the two lowercase ASCII codes.
      const difference = Math.abs(stack[size - 1].charCodeAt(0) - s.charCodeAt(i));
      // A distance of one or twenty-five marks a circular alphabet neighbor.
      if (difference === 1 || difference === 25) {
        // Discard the previous character from the live stack.
        size--;
        // Discard the incoming character and advance to the next one.
        continue;
      }
    }
    // Append the incoming character when no pair can be removed.
    stack[size++] = s[i];
  }
  // Trim discarded entries before constructing the result.
  stack.length = size;
  // Join the surviving characters in their original order.
  return stack.join("");
}
