/*
3842. Toggle Light Bulbs

You are given an array bulbs of integers between 1 and 100.

There are 100 light bulbs numbered from 1 to 100. All of them are switched off initially.

For each element bulbs[i] in the array bulbs:
If the bulbs[i]th light bulb is currently off, switch it on.
Otherwise, switch it off.

Return the list of integers denoting the light bulbs that are on in the end, sorted in ascending order. If no bulb is on, return an empty list.

Example 1:
Input: bulbs = [10,30,20,10]
Output: [20,30]
Explanation:
The bulbs[0] = 10th light bulb is currently off. We switch it on.
The bulbs[1] = 30th light bulb is currently off. We switch it on.
The bulbs[2] = 20th light bulb is currently off. We switch it on.
The bulbs[3] = 10th light bulb is currently on. We switch it off.
In the end, the 20th and the 30th light bulbs are on.

Example 2:
Input: bulbs = [100,100]
Output: []
Explanation:
The bulbs[0] = 100th light bulb is currently off. We switch it on.
The bulbs[1] = 100th light bulb is currently on. We switch it off.
In the end, no light bulb is on.

Constraints:
1 <= bulbs.length <= 100
1 <= bulbs[i] <= 100

</> Typescript code:
*/

// Return the bulbs with an odd number of toggles.
function toggleLightBulbs(bulbs: number[]): number[] {
  // Start each bulb off and reserve index 0 for direct indexing.
  const on = new Uint8Array(101);
  // Flip the bulb's state on every occurrence.
  for (const bulb of bulbs) on[bulb] ^= 1;
  // Collect the bulbs that remain on.
  const lit: number[] = [];
  // Scan bulb numbers in ascending order to avoid sorting.
  for (let bulb = 1; bulb <= 100; bulb++) {
    // Append the bulb only if its final state is on.
    if (on[bulb]) lit.push(bulb);
  }
  // Return the sorted list, which may be empty.
  return lit;
}
