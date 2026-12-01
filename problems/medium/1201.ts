/*
1201. Ugly Number III

An ugly number is a positive integer that is divisible by a, b, or c.

Given four integers n, a, b, and c, return the nth ugly number.

Example 1:
Input: n = 3, a = 2, b = 3, c = 5
Output: 4
Explanation: The ugly numbers are 2, 3, 4, 5, 6, 8, 9, 10... The 3rd is 4.

Example 2:
Input: n = 4, a = 2, b = 3, c = 4
Output: 6
Explanation: The ugly numbers are 2, 3, 4, 6, 8, 9, 10, 12... The 4th is 6.

Example 3:
Input: n = 5, a = 2, b = 11, c = 13
Output: 10
Explanation: The ugly numbers are 2, 4, 6, 8, 10, 11, 12, 13... The 5th is 10.

Constraints:
1 <= n, a, b, c <= 10^9
1 <= a * b * c <= 10^18
It is guaranteed that the result will be in range [1, 2 * 10^9].

</> Typescript code:
*/

// Find the first value whose count of ugly numbers reaches n.
function nthUglyNumber(n: number, a: number, b: number, c: number): number {
  // Bound the answer by both the nth multiple of the smallest divisor and the guaranteed maximum.
  const upper = Math.min(2_000_000_000, n * Math.min(a, b, c));

  // Compute each LCM exactly when it can contribute to a count.
  function lcm(x: number, y: number): number {
    // Start Euclid's algorithm with the original operands.
    let p = x, q = y;
    // Repeatedly reduce the pair until p holds the GCD.
    while (q !== 0) {
      // Save the remainder before shifting the operands.
      const remainder = p % q;
      // Use the previous divisor as the next dividend.
      p = q;
      // Use the remainder as the next divisor.
      q = remainder;
    }
    // Divide out the GCD before checking whether the product fits the search range.
    const reduced = x / p;
    // LCMs beyond the range contribute zero and remain beyond it when combined with c.
    return reduced > Math.floor(upper / y) ? upper + 1 : reduced * y;
  }

  // Precompute pairwise overlaps and the shared overlap.
  const ab = lcm(a, b), ac = lcm(a, c), bc = lcm(b, c);
  // A capped pair already implies that the triple overlap is outside the range.
  const abc = ab > upper ? ab : lcm(ab, c);

  // Search the inclusive range of possible answers.
  let low = 1, high = upper;
  // Narrow the range until only the first qualifying value remains.
  while (low < high) {
    // Halve the difference without overflowing signed 32-bit arithmetic.
    const mid = low + ((high - low) >>> 1);
    // Add single counts, subtract pair overlaps, then restore the triple overlap once.
    const count = Math.floor(mid / a) + Math.floor(mid / b) + Math.floor(mid / c)
      - Math.floor(mid / ab) - Math.floor(mid / ac) - Math.floor(mid / bc)
      + Math.floor(mid / abc);
    // Keep mid when it qualifies because it may be the first qualifying value.
    if (count >= n) high = mid;
    // Discard mid and everything below it when its count is too small.
    else low = mid + 1;
  }
  // Return the smallest value with at least n ugly numbers.
  return low;
}
