/*
3872. Longest Arithmetic Sequence After Changing At Most One Element

You are given an integer array nums.
A subarray is arithmetic if the difference between consecutive elements in the subarray is constant.
You can replace at most one element in nums with any integer. Then, you select an arithmetic subarray from nums.
Return an integer denoting the maximum length of the arithmetic subarray you can select.

Example 1:
Input: nums = [9,7,5,10,1]
Output: 5
Explanation:
Replace nums[3] = 10 with 3. The array becomes [9, 7, 5, 3, 1].
Select the subarray [9, 7, 5, 3, 1], which is arithmetic because consecutive elements have a common difference of -2.

Example 2:
Input: nums = [1,2,6,7]
Output: 3
Explanation:
Replace nums[0] = 1 with -2. The array becomes [-2, 2, 6, 7].
Select the subarray [-2, 2, 6, 7], which is arithmetic because consecutive elements have a common difference of 4.

Constraints:
4 <= nums.length <= 10^5
1 <= nums[i] <= 10^5

</> Typescript code:
*/

function longestArithmetic(nums: number[]): number {
  // Start with an empty left run and a guaranteed length of 3.
  const n = nums.length;
  let leftLength = 0;
  let rightEnd = 0;
  let best = 3;

  // Try every replacement, including extensions at the endpoints.
  for (let i = 0; i < n; i++) {
    // Extend the right run only when its start reaches the previous endpoint.
    if (i + 1 < n && rightEnd <= i + 1) {
      rightEnd = i + 1;
      if (rightEnd + 1 < n) {
        // Read the first difference and advance across its entire run.
        const difference = nums[rightEnd + 1] - nums[rightEnd];
        do {
          rightEnd++;
        } while (rightEnd + 1 < n && nums[rightEnd + 1] - nums[rightEnd] === difference);
      }
    }

    // Either run can gain one element by replacing its neighbor.
    const rightLength = rightEnd - i;
    // Include the replacement itself in the one-sided candidates.
    best = Math.max(best, leftLength + 1, rightLength + 1);

    // Use an odd gap at the endpoints, where a two-sided join is impossible.
    // An interior join requires an integer midpoint.
    const gap = leftLength && rightLength ? nums[i + 1] - nums[i - 1] : 1;
    if ((gap & 1) === 0) {
      const difference = gap / 2;
      // Each side contributes its full run if its difference matches, or one element otherwise.
      const left = leftLength > 1 && nums[i - 1] - nums[i - 2] === difference ? leftLength : 1;
      const right = rightLength > 1 && nums[i + 2] - nums[i + 1] === difference ? rightLength : 1;
      // Include the midpoint between the two matching stretches.
      best = Math.max(best, left + 1 + right);
    }

    // Roll the left run forward to end at i for the next replacement.
    leftLength = leftLength > 1 && nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]
      ? leftLength + 1
      : Math.min(i + 1, 2);
  }

  // Return the longest run found across all replacement positions.
  return best;
}
