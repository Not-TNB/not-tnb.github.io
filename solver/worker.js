// kociemba two-phase solver from cubejs 1.3.2 (MIT, see LICENSE.txt), run off the main thread
importScripts('cube.js', 'solve.js');
Cube.initSolver();
postMessage({ready: true});
onmessage = e => {
  try { postMessage({sol: Cube.fromString(e.data).solve()}); }
  catch (err) { postMessage({err: String(err)}); }
};
