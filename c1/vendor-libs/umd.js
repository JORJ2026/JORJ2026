// Offline libraries: loads the bundled copies in this folder instead of a CDN.
// Each function returns an object shaped like the ES module the app imported before ({ default, ...named }).
const cache = {};
export function loadUMD(file, globalName) {
  if (!cache[file]) cache[file] = new Promise((resolve, reject) => {
    const done = () => { const g = window[globalName]; g ? resolve(Object.assign({ default: g }, g)) : reject(new Error(file + ' did not load')); };
    if (window[globalName]) return done();
    const s = document.createElement('script');
    s.src = new URL(file, import.meta.url).href;
    s.onload = done;
    s.onerror = () => { delete cache[file]; reject(new Error('Could not load ' + file)); };
    document.head.appendChild(s);
  });
  return cache[file];
}
export const jspdf = () => loadUMD('jspdf.umd.min.js', 'jspdf');
export const docx = () => loadUMD('docx.umd.js', 'docx');
export const jszip = () => loadUMD('jszip.min.js', 'JSZip');
export const html2canvas = () => loadUMD('html2canvas.min.js', 'html2canvas');
