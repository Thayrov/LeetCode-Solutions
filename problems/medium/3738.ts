/*
3738. Longest Non-Decreasing Subarray After Replacing at Most One Element

You are given an integer array nums.
You are allowed to replace at most one element in the array with any other integer value of your choice.
Return the length of the longest non-decreasing subarray that can be obtained after performing at most one replacement.
An array is said to be non-decreasing if each element is greater than or equal to its previous one (if it exists).

Example 1:
Input: nums = [1,2,3,1,2]
Output: 4
Explanation:
Replacing nums[3] = 1 with 3 gives the array [1, 2, 3, 3, 2].
The longest non-decreasing subarray is [1, 2, 3, 3], which has a length of 4.

Example 2:
Input: nums = [2,2,2,2,2]
Output: 5
Explanation:
All elements in nums are equal, so it is already non-decreasing and the entire nums forms a subarray of length 5.

Constraints:
1 <= nums.length <= 10^5
-10^9 <= nums[i] <= 10^9

</> Typescript code:
*/

function longestSubarray(nums: number[]): number {
  // Track the best valid subarray length.
  let best = 1;
  // Track the unchanged suffix ending at the previous element.
  let plain = 1;
  // Keep the unchanged suffix length one index further back.
  let beforePrevious = 0;
  // Track a valid suffix whose last element stays unchanged.
  let edited = 1;

  // Extend the suffixes by one element at a time.
  for (let i = 1, n = nums.length; i < n; i++) {
    // Check whether the last two original values can stay adjacent.
    const ordered = nums[i - 1] <= nums[i];
    // Replacing the previous value always admits a pair and joins the earlier suffix if its last value fits.
    const replacePrevious =
      i > 1 && nums[i - 2] <= nums[i] ? beforePrevious + 2 : 2;
    // Extend an existing edited suffix when ordered, or replace the previous element.
    edited = Math.max(ordered ? edited + 1 : 1, replacePrevious);
    // Consider an unchanged last value and the option of replacing the current value.
    best = Math.max(best, edited, plain + 1);
    // Save the previous unchanged suffix for the next bridge.
    beforePrevious = plain;
    // Extend or restart the unchanged suffix.
    plain = ordered ? plain + 1 : 1;
  }

  // Return the largest length found.
  return best;
}
