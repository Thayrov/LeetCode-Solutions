/*
1203. Sort Items by Groups Respecting Dependencies

There are n items each belonging to zero or one of m groups where group[i] is the group that the i-th item belongs to and it's equal to -1 if the i-th item belongs to no group. The items and the groups are zero indexed. A group can have no item belonging to it.

Return a sorted list of the items such that:
- The items that belong to the same group are next to each other in the sorted list.
- There are some relations between these items where beforeItems[i] is a list containing all the items that should come before the i-th item in the sorted array (to the left of the i-th item).

Return any solution if there is more than one solution and return an empty list if there is no solution.

Example 1:
Input: n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]
Output: [6,3,4,1,5,2,0,7]
Illustration: https://assets.leetcode.com/uploads/2019/09/11/1359_ex1.png

Example 2:
Input: n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3],[],[4],[]]
Output: []
Explanation: This is the same as example 1 except that 4 needs to be before 6 in the sorted list.

Constraints:
1 <= m <= n <= 3 * 10^4
group.length == beforeItems.length == n
-1 <= group[i] <= m - 1
0 <= beforeItems[i].length <= n - 1
0 <= beforeItems[i][j] <= n - 1
i != beforeItems[i][j]
beforeItems[i] does not contain duplicates elements.

</> Typescript code:
*/

function sortItems(n: number, m: number, group: number[], beforeItems: number[][]): number[] {
  // Give each ungrouped item its own block without mutating the input.
  const itemGroup = Int32Array.from(group);
  // Link members of each group, using -1 to mark the end of a list.
  const head = new Int32Array(m + n).fill(-1);
  const next = new Int32Array(n);
  // Count dependents separately for items and for whole groups.
  const itemOut = new Int32Array(n);
  const groupOut = new Int32Array(m + n);
  // Assign singleton IDs immediately after the original groups.
  let groupCount = m;
  for (let item = 0; item < n; item++) {
    // Insert each item at the head of its group's member list.
    if (itemGroup[item] === -1) itemGroup[item] = groupCount++;
    const g = itemGroup[item];
    next[item] = head[g];
    head[g] = item;
  }

  // Internal dependencies constrain item order. Crossing edges constrain group order.
  for (let item = 0; item < n; item++) {
    const g = itemGroup[item];
    for (const predecessor of beforeItems[item]) {
      const previousGroup = itemGroup[predecessor];
      if (previousGroup === g) itemOut[predecessor]++;
      // Count repeated group pairs once per edge so the decrements match.
      else groupOut[previousGroup]++;
    }
  }

  // Start with nonempty groups that can appear last.
  const readyGroups: number[] = [];
  for (let g = 0; g < groupCount; g++) {
    if (head[g] !== -1 && groupOut[g] === 0) readyGroups.push(g);
  }

  // Write backward so each dependent is placed to the right of its prerequisites.
  const order = new Array<number>(n);
  let tail = n;
  while (readyGroups.length > 0) {
    const g = readyGroups.pop()!;
    // This group's suffix doubles as its queue of ready items.
    let read = tail;
    let remaining = 0;
    for (let item = head[g]; item !== -1; item = next[item]) {
      // Count members to detect an internal cycle even if some items are ready.
      remaining++;
      if (itemOut[item] === 0) order[--tail] = item;
    }

    while (read > tail) {
      // Release prerequisites of the next item in the current block.
      const item = order[--read];
      remaining--;
      for (const predecessor of beforeItems[item]) {
        const previousGroup = itemGroup[predecessor];
        if (previousGroup === g) {
          // Every internal dependent is now placed, so enqueue the prerequisite.
          if (--itemOut[predecessor] === 0) order[--tail] = predecessor;
        } else {
          // The predecessor's group is ready after its last crossing edge is released.
          if (--groupOut[previousGroup] === 0) readyGroups.push(previousGroup);
        }
      }
    }

    // A blocked item in a ready group proves an internal cycle.
    if (remaining !== 0) return [];
  }

  // Unwritten slots indicate a cycle between groups.
  return tail === 0 ? order : [];
}
