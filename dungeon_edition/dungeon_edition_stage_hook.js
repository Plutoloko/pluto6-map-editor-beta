(function (global) {
  'use strict';

  const STORAGE_LIBRARY_KEY = 'pluto6_custom_dungeons_v1';

  function listCustomDungeons() {
    try {
      const raw = localStorage.getItem(STORAGE_LIBRARY_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function loadImg(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
  }

  function drawTransformed(ctx, sheet, sx, sy, sw, sh, dx, dy, dw, dh, rotDeg = 0, flipX = false, flipY = false) {
    const rot = ((rotDeg % 360) + 360) % 360;
    if (!rot && !flipX && !flipY) {
      ctx.drawImage(sheet, sx, sy, sw, sh, dx, dy, dw, dh);
      return;
    }
    ctx.save();
    ctx.translate(dx + dw * 0.5, dy + dh * 0.5);
    if (rot) ctx.rotate((rot * Math.PI) / 180);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    if (rot === 90 || rot === 270) {
      ctx.drawImage(sheet, sx, sy, sw, sh, -dh * 0.5, -dw * 0.5, dh, dw);
    } else {
      ctx.drawImage(sheet, sx, sy, sw, sh, -dw * 0.5, -dh * 0.5, dw, dh);
    }
    ctx.restore();
  }

  async function renderCustomStageCanvas(stage) {
    const T = stage.tilePx || 70;
    const basePx = stage.srcTilePx || 48;
    const cv = document.createElement('canvas');
    cv.width = stage.cols * T;
    cv.height = stage.rows * T;
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const th = global.PLUTO6_DUNGEON_THEMES?.getTheme
      ? global.PLUTO6_DUNGEON_THEMES.getTheme(stage.theme || 'aquatic_ruins')
      : null;

    const [mainSheet, propsSheet, waterSheet] = await Promise.all([
      loadImg(th?.sheetSrc || 'assets/tilesets/ruins_aquatic/tf_A5_ruins1.png'),
      loadImg(th?.propsSheetSrc || 'assets/tilesets/ruins_aquatic/tf_B_ruins1.png'),
      loadImg(th?.waterSheetSrc || 'assets/tilesets/ruins_aquatic/tf_A1_ruins.png')
    ]);
    const sheets = { main: mainSheet, props: propsSheet, water: waterSheet };

    for (let y = 0; y < stage.rows; y++) {
      for (let x = 0; x < stage.cols; x++) {
        const px = x * T;
        const py = y * T;
        const isWall = stage.grid?.[y]?.[x] === 0 || stage.terrainGrid?.[y]?.[x] === 'X';
        const isWater = stage.waterGrid?.[y]?.[x] === 1 || stage.terrainGrid?.[y]?.[x] === 'W';

        ctx.fillStyle = isWater ? '#163b50' : (isWall ? '#121722' : '#2a3646');
        ctx.fillRect(px, py, T, T);

        const cell = stage.customTileLayer?.[y]?.[x];
        if (cell) {
          const sh = sheets[cell.sheetKind] || mainSheet;
          if (sh) {
            drawTransformed(
              ctx, sh,
              cell.sx * basePx, cell.sy * basePx, basePx, basePx,
              px, py, T, T,
              cell.rot || 0, Boolean(cell.flipX), Boolean(cell.flipY)
            );
          }
        }
      }
    }

    for (const p of (stage.props || [])) {
      const sh = sheets[p.sheetKind] || propsSheet || mainSheet;
      const pw = (p.w || 1) * T;
      const ph = (p.h || 1) * T;
      const dx = p.gx * T;
      const dy = (p.gy + 1) * T - ph;
      if (sh) {
        drawTransformed(
          ctx, sh,
          p.sx * basePx, p.sy * basePx, (p.w || 1) * basePx, (p.h || 1) * basePx,
          dx, dy, pw, ph,
          p.rot || 0, Boolean(p.flipX), Boolean(p.flipY)
        );
      }
    }

    for (const tr of (stage.traps || [])) {
      if (tr.hidden) continue;
      ctx.save();
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.75)';
      ctx.fillStyle = 'rgba(249, 115, 22, 0.18)';
      ctx.lineWidth = 2;
      ctx.fillRect(tr.gx * T + 8, tr.gy * T + 8, T - 16, T - 16);
      ctx.strokeRect(tr.gx * T + 8, tr.gy * T + 8, T - 16, T - 16);
      ctx.restore();
    }

    for (const l of (stage.lights || [])) {
      const cx = (l.gx + 0.5) * T;
      const cy = (l.gy + 0.5) * T;
      const radPx = (l.radius || 3.5) * T;
      ctx.save();
      const grad = ctx.createRadialGradient(cx, cy, T * 0.15, cx, cy, radPx);
      grad.addColorStop(0, 'rgba(253, 224, 71, 0.24)');
      grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    stage.mapCanvas = cv;
    return cv;
  }

  global.PLUTO6_ON_CUSTOM_STAGE_READY = async function (playableStage) {
    if (!playableStage) return;
    await renderCustomStageCanvas(playableStage);
    playableStage.orRule = playableStage.orRule || `Mapa customizado: ${playableStage.name || playableStage.id}`;
    playableStage.deity = playableStage.name || 'Masmorra Customizada';

    if (Array.isArray(global.STAGES)) {
      global.STAGES[1] = playableStage;
    }

    const screenGame = document.getElementById('screenGame');
    const screenCreator = document.getElementById('screenCreator');
    if (screenGame && screenCreator && !screenGame.classList.contains('active')) {
      screenCreator.classList.remove('active');
      screenGame.classList.add('active');
    }

    if (typeof global.initStage === 'function') {
      global.initStage(1, false);
    }
  };

  global.PLUTO6_CUSTOM_DUNGEONS = {
    list: listCustomDungeons,
    renderCanvas: renderCustomStageCanvas
  };
})(window);
