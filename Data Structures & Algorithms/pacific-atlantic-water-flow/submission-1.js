class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
      if (!heights.length || !heights[0].length) return [];

  const rowLen = heights.length;
  const colLen = heights[0].length;
  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  const pacificSeeds = [];
  const atlanticSeeds = [];

  for (let col = 0; col < colLen; col++) {
    pacificSeeds.push([0, col]);
    atlanticSeeds.push([rowLen - 1, col]);
  }
  for (let row = 0; row < rowLen; row++) {
    pacificSeeds.push([row, 0]);
    atlanticSeeds.push([row, colLen - 1]);
  }

  function bfs(seeds) {
    const visited = Array.from({ length: rowLen }, () =>
      new Array(colLen).fill(false)
    );
    const queue = [];

    for (const [row, col] of seeds) {
      if (!visited[row][col]) {
        visited[row][col] = true;
        queue.push([row, col]);
      }
    }

    let head = 0;
    while (head < queue.length) {
      const [row, col] = queue[head++];
      const currentHeight = heights[row][col];

      for (const [dr, dc] of directions) {
        const nr = row + dr;
        const nc = col + dc;

        if (
          nr < 0 ||
          nr >= rowLen ||
          nc < 0 ||
          nc >= colLen ||
          visited[nr][nc] ||
          heights[nr][nc] < currentHeight
        ) {
          continue;
        }

        visited[nr][nc] = true;
        queue.push([nr, nc]);
      }
    }

    return visited;
  }

  const pacificVisited = bfs(pacificSeeds);
  const atlanticVisited = bfs(atlanticSeeds);

  const result = [];
  for (let row = 0; row < rowLen; row++) {
    for (let col = 0; col < colLen; col++) {
      if (pacificVisited[row][col] && atlanticVisited[row][col]) {
        result.push([row, col]);
      }
    }
  }

  return result;
    }
}
