(function (global) {
  'use strict';

  function coordKey(c) {
    if (!c) return null;
    const rot = c.rot || 0;
    return `${c.sx},${c.sy} (${c.w || 1}x${c.h || 1})@${rot}`;
  }

  function extractReferencePatterns(doc) {
    const rows = doc.rows || 0;
    const cols = doc.cols || 0;
    const layer = doc.tileLayer || [];
    const kindLayer = doc.kindLayer || [];
    const neighbors = {};
    const tileCounts = {};

    const dirs = [
      ['up', 0, -1],
      ['down', 0, 1],
      ['left', -1, 0],
      ['right', 1, 0]
    ];

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const cell = layer[y]?.[x];
        if (!cell) continue;
        const key = coordKey(cell);
        tileCounts[key] = (tileCounts[key] || 0) + 1;

        if (!neighbors[key]) {
          neighbors[key] = {
            tile: {
              sx: cell.sx,
              sy: cell.sy,
              w: cell.w || 1,
              h: cell.h || 1,
              rot: cell.rot || 0,
              sheetKind: cell.sheetKind || 'main'
            },
            kind: kindLayer[y]?.[x] || 'unknown',
            adjacent: { up: {}, down: {}, left: {}, right: {} }
          };
        }

        for (const [dName, dx, dy] of dirs) {
          const adjCell = layer[y + dy]?.[x + dx];
          const adjKey = adjCell ? coordKey(adjCell) : (kindLayer[y + dy]?.[x + dx] || 'out');
          neighbors[key].adjacent[dName][adjKey] = (neighbors[key].adjacent[dName][adjKey] || 0) + 1;
        }
      }
    }

    return {
      schema: 'pluto6.dungeon_edition.reference.v1',
      theme: doc.theme,
      cols,
      rows,
      tilePx: doc.tilePx || 70,
      srcTilePx: doc.srcTilePx || 48,
      tileCounts,
      neighbors,
      props: Array.isArray(doc.props) ? doc.props : []
    };
  }

  global.PLUTO6_DUNGEON_EDITION_PATTERNS = {
    extractReferencePatterns
  };
})(window);
