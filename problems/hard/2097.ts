/*
2097. Valid Arrangement of Pairs

You are given a 0-indexed 2D integer array pairs where pairs[i] = [start_i, end_i]. An arrangement of pairs is valid if for every index i where 1 <= i < pairs.length, we have end_{i-1} == start_i.

Return any valid arrangement of pairs.

Note: The inputs will be generated such that there exists a valid arrangement of pairs.

Example 1:
Input: pairs = [[5,1],[4,5],[11,9],[9,4]]
Output: [[11,9],[9,4],[4,5],[5,1]]
Explanation:
This is a valid arrangement since end_{i-1} always equals start_i.
end_0 = 9 == 9 = start_1
end_1 = 4 == 4 = start_2
end_2 = 5 == 5 = start_3

Example 2:
Input: pairs = [[1,3],[3,2],[2,1]]
Output: [[1,3],[3,2],[2,1]]
Explanation:
This is a valid arrangement since end_{i-1} always equals start_i.
end_0 = 3 == 3 = start_1
end_1 = 2 == 2 = start_2
The arrangements [[2,1],[1,3],[3,2]] and [[3,2],[2,1],[1,3]] are also valid.

Example 3:
Input: pairs = [[1,2],[1,3],[2,1]]
Output: [[1,2],[2,1],[1,3]]
Explanation:
This is a valid arrangement since end_{i-1} always equals start_i.
end_0 = 2 == 2 = start_1
end_1 = 1 == 1 = start_2

Constraints:
1 <= pairs.length <= 10^5
pairs[i].length == 2
0 <= start_i, end_i <= 10^9
start_i != end_i
No two pairs are exactly the same.
There exists a valid arrangement of pairs.

</> Typescript code:
*/

// Treat each pair as a directed edge in an Euler trail.
function validArrangement(pairs: number[][]): number[][] {
  // Size the arrays by the number of edges.
  const n = pairs.length;
  // Index the first unused outgoing edge for each vertex.
  const heads = new Map<number, number>();
  // Track outdegree minus indegree to identify the trail start.
  const balance = new Map<number, number>();
  // Chain edge indices with -1 marking the end of a list.
  const next = new Int32Array(n);
  // Index every edge and count its degree contributions.
  for (let i = 0; i < n; i++) {
    // Read the edge's source and destination.
    const [from, to] = pairs[i];
    // Link to the previous outgoing edge, if one exists.
    next[i] = heads.get(from) ?? -1;
    // Make this edge the head of the source's list.
    heads.set(from, i);
    // Count one outgoing edge at the source.
    balance.set(from, (balance.get(from) ?? 0) + 1);
    // Count one incoming edge at the destination.
    balance.set(to, (balance.get(to) ?? 0) - 1);
  }
  // Start anywhere with an outgoing edge for an Euler circuit.
  let start = pairs[0][0];
  // Check whether the trail has a forced start.
  for (const [vertex, degree] of balance) {
    // Only the start of an open trail has one extra outgoing edge.
    if (degree === 1) {
      // Use the forced start for an open trail.
      start = vertex;
      // The existence guarantee makes this vertex unique.
      break;
    }
  }
  // Store the edge indices on the current walk.
  const trail = new Int32Array(n);
  // Preallocate the answer and reuse the original pairs.
  const arrangement = new Array<number[]>(n);
  // Count the edges currently on the walk.
  let depth = 0;
  // Write from the back as exhausted edges are finalized.
  let write = n;
  // Continue until every edge is placed in the result.
  while (write > 0) {
    // Resume at the start or the destination of the top edge.
    const vertex = depth === 0 ? start : pairs[trail[depth - 1]][1];
    // Read the next unused outgoing edge.
    const edge = heads.get(vertex) ?? -1;
    // Backtrack when the current vertex has no unused exits.
    if (edge === -1) {
      // Finalize the incoming edge in reverse traversal order.
      arrangement[--write] = pairs[trail[--depth]];
    // Extend the walk while an unused exit exists.
    } else {
      // Remove the edge from the outgoing list in constant time.
      heads.set(vertex, next[edge]);
      // Push the edge so the next step uses its destination.
      trail[depth++] = edge;
    }
  }
  // Return the completed Euler trail in forward order.
  return arrangement;
}
