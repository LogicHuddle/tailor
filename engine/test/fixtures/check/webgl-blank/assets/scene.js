const cv = document.getElementById('scene'), gl = cv.getContext('webgl');
if (!gl) document.documentElement.classList.add('nogl');
else {
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
}
