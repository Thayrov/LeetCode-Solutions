/*
2256. Minimum Average Difference

You are given a 0-indexed integer array nums of length n.

The average difference of the index i is the absolute difference between the average of the first i + 1 elements of nums and the average of the last n - i - 1 elements. Both averages should be rounded down to the nearest integer.

Return the index with the minimum average difference. If there are multiple such indices, return the smallest one.

Note:

- The absolute difference of two numbers is the absolute value of their difference.
- The average of n elements is the sum of the n elements divided (integer division) by n.
- The average of 0 elements is considered to be 0.

Example 1:
Input: nums = [2,5,3,9,5,3]
Output: 3
Explanation:
- The average difference of index 0 is: |2 / 1 - (5 + 3 + 9 + 5 + 3) / 5| = |2 / 1 - 25 / 5| = |2 - 5| = 3.
- The average difference of index 1 is: |(2 + 5) / 2 - (3 + 9 + 5 + 3) / 4| = |7 / 2 - 20 / 4| = |3 - 5| = 2.
- The average difference of index 2 is: |(2 + 5 + 3) / 3 - (9 + 5 + 3) / 3| = |10 / 3 - 17 / 3| = |3 - 5| = 2.
- The average difference of index 3 is: |(2 + 5 + 3 + 9) / 4 - (5 + 3) / 2| = |19 / 4 - 8 / 2| = |4 - 4| = 0.
- The average difference of index 4 is: |(2 + 5 + 3 + 9 + 5) / 5 - 3 / 1| = |24 / 5 - 3 / 1| = |4 - 3| = 1.
- The average difference of index 5 is: |(2 + 5 + 3 + 9 + 5 + 3) / 6 - 0| = |27 / 6 - 0| = |4 - 0| = 4.
The average difference of index 3 is the minimum average difference so return 3.

Example 2:
Input: nums = [0]
Output: 0
Explanation:
The only index is 0 so return 0.
The average difference of index 0 is: |0 / 1 - 0| = |0 - 0| = 0.

Constraints:
1 <= nums.length <= 10^5
0 <= nums[i] <= 10^5

</> Typescript code:
*/

function minimumAverageDifference(nums: number[]): number {
  // Cache the number of elements.
  const n = nums.length;
  // Start with every element in the right partition.
  let rightSum = 0;
  // Sum the array once to avoid rescanning suffixes.
  for (let i = 0; i < n; i++) rightSum += nums[i];

  // Start with an empty left partition.
  let leftSum = 0;
  // Track the earliest index with the best difference.
  let bestIndex = 0;
  // Let the first evaluated split establish the minimum.
  let bestDifference = Infinity;
  // Evaluate splits in increasing index order.
  for (let i = 0; i < n; i++) {
    // Read the element crossing the split.
    const value = nums[i];
    // Include it in the prefix sum.
    leftSum += value;
    // Remove it from the suffix sum.
    rightSum -= value;
    // Count all elements through the current index.
    const leftCount = i + 1;
    // Count the elements after the split.
    const rightCount = n - leftCount;
    // Round the prefix average down.
    const leftAverage = Math.floor(leftSum / leftCount);
    // Use zero for the empty suffix and floor all other averages.
    const rightAverage = rightCount === 0 ? 0 : Math.floor(rightSum / rightCount);
    // Compare the two rounded averages.
    const difference = Math.abs(leftAverage - rightAverage);
    // The first zero is the earliest possible optimum.
    if (difference === 0) return i;
    // Preserve the earlier index when differences tie.
    if (difference < bestDifference) {
      // Record the new minimum.
      bestDifference = difference;
      // Record its split index.
      bestIndex = i;
    }
  }
  // Return the earliest split with the minimum difference.
  return bestIndex;
}
