/*
2088. Count Fertile Pyramids in a Land

A farmer has a rectangular grid of land with m rows and n columns that can be divided into unit cells. Each cell is either fertile (represented by a 1) or barren (represented by a 0). All cells outside the grid are considered barren.

A pyramidal plot of land can be defined as a set of cells with the following criteria:
The number of cells in the set has to be greater than 1 and all cells must be fertile.
The apex of a pyramid is the topmost cell of the pyramid. The height of a pyramid is the number of rows it covers. Let (r, c) be the apex of the pyramid, and its height be h. Then, the plot comprises of cells (i, j) where r <= i <= r + h - 1 and c - (i - r) <= j <= c + (i - r).

An inverse pyramidal plot of land can be defined as a set of cells with similar criteria:
The number of cells in the set has to be greater than 1 and all cells must be fertile.
The apex of an inverse pyramid is the bottommost cell of the inverse pyramid. The height of an inverse pyramid is the number of rows it covers. Let (r, c) be the apex of the pyramid, and its height be h. Then, the plot comprises of cells (i, j) where r - h + 1 <= i <= r and c - (r - i) <= j <= c + (r - i).

Some examples of valid and invalid pyramidal (and inverse pyramidal) plots are shown below. Black cells indicate fertile cells.

Given a 0-indexed m x n binary matrix grid representing the farmland, return the total number of pyramidal and inverse pyramidal plots that can be found in grid.

Example 1:
Input: grid = [[0,1,1,0],[1,1,1,1]]
Output: 2
Explanation:
The 2 possible pyramidal plots are shown in blue and red respectively.
There are no inverse pyramidal plots in this grid.
Hence total number of pyramidal and inverse pyramidal plots is 2 + 0 = 2.

Example 2:
Input: grid = [[1,1,1],[1,1,1]]
Output: 2
Explanation:
The pyramidal plot is shown in blue, and the inverse pyramidal plot is shown in red.
Hence the total number of plots is 1 + 1 = 2.

Example 3:
Input: grid = [[1,1,1,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,0,0,1]]
Output: 13
Explanation:
There are 7 pyramidal plots, 3 of which are shown in the 2nd and 3rd figures.
There are 6 inverse pyramidal plots, 2 of which are shown in the last figure.
The total number of plots is 7 + 6 = 13.

Constraints:
m == grid.length
n == grid[i].length
1 <= m, n <= 1000
1 <= m * n <= 10^5
grid[i][j] is either 0 or 1.

</> Typescript code:
*/

function countPyramids(grid: number[][]): number {
  // Read the grid dimensions once.
  const rows = grid.length;
  const cols = grid[0].length;
  // A height-two plot needs at least two rows and three columns.
  if (rows < 2 || cols < 3) return 0;

  // Keep one row of heights with a barren sentinel at each end.
  const heights = new Uint16Array(cols + 2);
  // Accumulate every valid height of at least two in both directions.
  let total = 0;
  // Sweep upward for pyramids and downward for inverse pyramids.
  for (let step = -1; step <= 1; step += 2) {
    // The row beyond the starting edge is entirely barren.
    heights.fill(0);
    // Visit each row after the row its plots expand into.
    for (let r = step < 0 ? rows - 1 : 0; r >= 0 && r < rows; r += step) {
      // Cache the current grid row for the inner loop.
      const row = grid[r];
      // Save the old left neighbor as heights are overwritten in place.
      let left = 0;
      // Skip the sentinels and map each height slot to its grid column.
      for (let c = 1; c <= cols; c++) {
        // Save the old center for use as the next column's left neighbor.
        const center = heights[c];
        // Three overlapping child plots cover the entire expanded plot.
        const extension = row[c - 1] ? Math.min(left, center, heights[c + 1]) : 0;
        // Fertile cells contribute an apex even with zero extension.
        heights[c] = row[c - 1] + extension;
        // Extensions 1 through extension each form a distinct plot.
        total += extension;
        // Advance the saved old height with the scan.
        left = center;
      }
    }
  }

  // Return the combined count from the two sweeps.
  return total;
}
