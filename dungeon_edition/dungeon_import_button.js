(function (global) {
  'use strict';

  function importMapJsonObject(rawObj) {
    const doc = rawObj?.doc || rawObj;
    if (!doc || !doc.cols || !doc.rows) {
      throw new Error('JSON de mapa invalido: faltam cols/rows.');
    }
    const builder = global.PLUTO6_DUNGEON_EDITION_PATTERNS?.buildPlayableStageFromDoc;
    const stage = typeof builder === 'function'
      ? builder(doc)
      : {
          id: doc.id || 'imported_map',
          name: doc.name || 'Mapa Importado',
          title: doc.name || 'Mapa Importado',
          theme: doc.theme || 'aquatic_ruins',
          cols: doc.cols,
          rows: doc.rows,
          tilePx: doc.tilePx || 70,
          grid: doc.collisionLayer
            ? doc.collisionLayer.map(r => r.map(b => (b ? 0 : 1)))
            : Array.from({ length: doc.rows }, () => Array(doc.cols).fill(1)),
          props: doc.props || [],
          lights: doc.lights || [],
          traps: doc.traps || [],
          customTileLayer: doc.tileLayer || [],
          heroSpawn: { gx: 1, gy: 1 },
          isInterior: true
        };

    global.__PLUTO6_LAST_STAGE = stage;
    global.PLUTO6_ACTIVE_CUSTOM_STAGE = stage;
    if (typeof global.PLUTO6_ON_CUSTOM_STAGE_READY === 'function') {
      global.PLUTO6_ON_CUSTOM_STAGE_READY(stage);
    }
  }

  function mountImporter() {
    if (!document.body || document.getElementById('pluto6ImportDungeonBtn')) return;

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.style.display = 'none';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          importMapJsonObject(parsed);
        } catch (err) {
          alert('Erro ao importar mapa JSON: ' + err.message);
        }
        input.value = '';
      };
      reader.readAsText(file);
    };

    const btn = document.createElement('button');
    btn.id = 'pluto6ImportDungeonBtn';
    btn.type = 'button';
    btn.textContent = 'Importar Mapa (.JSON)';
    btn.style.cssText = 'position:fixed;bottom:14px;right:14px;z-index:2147483646;padding:8px 12px;border-radius:6px;border:1px solid #22c55e;background:#15803d;color:#fff;font:600 12px/1 sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4);';
    btn.onclick = () => input.click();

    document.body.append(input, btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountImporter);
  } else {
    mountImporter();
  }

  global.PLUTO6_IMPORT_DUNGEON_JSON = importMapJsonObject;
})(window);