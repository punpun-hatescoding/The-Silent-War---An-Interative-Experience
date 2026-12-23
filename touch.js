// Phones have no keyboard, so every "press a key" gets a button to tap.
// Each page has a doKey(letter) function; the buttons call the same one.
const isTouch = window.matchMedia('(pointer: coarse)').matches;

function touchKeys(keys) {
  if (!isTouch || document.getElementById('touch-keys')) return;
  const bar = document.createElement('div');
  bar.id = 'touch-keys';
  keys.forEach(([letter, label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', () => doKey(letter));
    bar.appendChild(b);
  });
  document.body.appendChild(bar);
}

function hideTouchKeys() {
  const bar = document.getElementById('touch-keys');
  if (bar) bar.remove();
}

// A phone held upright gives a tall camera picture. Without this it gets squashed.
function fitCamera(video) {
  if (video && video.elt.videoHeight > video.elt.videoWidth) video.size(480, 640);
}
