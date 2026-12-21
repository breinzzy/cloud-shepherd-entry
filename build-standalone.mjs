// Builds game/standalone.html: every script inlined as classic tags so the
// game runs by double-clicking from disk (file://), zero network.
// Three.js ESM export list becomes a THREE namespace object; game modules
// are concatenated in dependency order with import/export stripped.
import { readFileSync, writeFileSync } from 'node:fs';

const three = readFileSync('game/vendor/three.module.min.js', 'utf8')
  .replace(/export\{([^}]*)\};?\s*$/, (_, list) =>
    'const THREE={' + list.split(',').map((e) => {
      const [local, name] = e.trim().split(/\s+as\s+/);
      return name ? `${name}:${local}` : local;
    }).join(',') + '};');

const strip = (src) => src
  .replace(/^import[\s\S]*?;\n/gm, '')
  .replace(/^export /gm, '');

const game = [
  'game/src/campaign/10-dawns-36-fields.js',
  'game/src/world/patchwork-valley-7-rain-cells.js',
  'game/src/hud/seed-the-cell-or-save-the-salt.js',
  'game/src/core/flight-loop-31-refits.js',
].map((f) => `// ---- ${f} ----\n` + strip(readFileSync(f, 'utf8'))).join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CLOUD SHEPHERD — 10 dawns, 36 fields, 7 rain cells, 5 crew, 31 refits</title>
<link rel="icon" href="data:,">
<style>
  html, body { margin: 0; height: 100%; overflow: hidden; background: #17323e; }
  #stage { position: fixed; left: 50%; top: 50%; width: 1280px; height: 800px; transform-origin: 0 0; }
  #stage canvas { position: absolute; inset: 0; width: 1280px; height: 800px; display: block; }
  #hud { touch-action: none; }
</style>
</head>
<body>
<div id="stage">
  <canvas id="world" width="1280" height="800"></canvas>
  <canvas id="hud" width="1280" height="800" tabindex="0"></canvas>
</div>
<script>window.addEventListener('error',function(e){document.title='ERR:'+e.message;});</script>
<script>
${three}
</script>
<script>
(() => {
${game}
})();
</script>
<script>
  function fitStage() {
    var s = Math.min(innerWidth / 1280, innerHeight / 800);
    document.getElementById('stage').style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  }
  addEventListener('resize', fitStage); fitStage();
</script>
</body>
</html>
`;
writeFileSync('game/standalone.html', html);
console.log('standalone.html', html.length, 'bytes');
