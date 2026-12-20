/*
2104. Sum of Subarray Ranges

You are given an integer array nums. The range of a subarray of nums is the difference between the largest and smallest element in the subarray.

Return the sum of all subarray ranges of nums.

A subarray is a contiguous non-empty sequence of elements within an array.

Example 1:
Input: nums = [1,2,3]
Output: 4
Explanation: The 6 subarrays of nums are the following:
[1], range = largest - smallest = 1 - 1 = 0
[2], range = 2 - 2 = 0
[3], range = 3 - 3 = 0
[1,2], range = 2 - 1 = 1
[2,3], range = 3 - 2 = 1
[1,2,3], range = 3 - 1 = 2
So the sum of all ranges is 0 + 0 + 0 + 1 + 1 + 2 = 4.

Example 2:
Input: nums = [1,3,3]
Output: 4
Explanation: The 6 subarrays of nums are the following:
[1], range = largest - smallest = 1 - 1 = 0
[3], range = 3 - 3 = 0
[3], range = 3 - 3 = 0
[1,3], range = 3 - 1 = 2
[3,3], range = 3 - 3 = 0
[1,3,3], range = 3 - 1 = 2
So the sum of all ranges is 0 + 0 + 0 + 2 + 0 + 2 = 4.

Example 3:
Input: nums = [4,-2,-3,4,1]
Output: 59
Explanation: The sum of all subarray ranges of nums is 59.

Constraints:
1 <= nums.length <= 1000
-10^9 <= nums[i] <= 10^9

Follow-up: Could you find a solution with O(n) time complexity?

</> Typescript code:
*/

function subArrayRanges(nums: number[]): number {
  // Cache the length for the scan and its final flush.
  const n = nums.length;
  // Reuse one index stack for both extrema.
  const stack = new Int16Array(n);
  // Accumulate maximum contributions minus minimum contributions.
  let total = 0;

  // Count maxima in the first pass and subtract minima in the second.
  for (const sign of [1, -1]) {
    // Reset the stack depth for this extremum.
    let size = 0;
    // Use index n to flush every remaining contribution.
    for (let right = 0; right <= n; right++) {
      // Pop on ties so the rightmost equal extremum owns the subarray.
      while (size > 0 && (right === n || sign * (nums[stack[size - 1]] - nums[right]) <= 0)) {
        // Recover the extremum index and its nearest strictly better left neighbor.
        const middle = stack[--size];
        // Use -1 when there is no left boundary.
        const left = size === 0 ? -1 : stack[size - 1];
        // Multiply the number of valid starts by the number of valid ends.
        total += sign * nums[middle] * (middle - left) * (right - middle);
      }
      // Push real indices only.
      if (right < n) stack[size++] = right;
    }
  }

  // Return the sum of all maximum-minus-minimum ranges.
  return total;
}
