(function () {
  "use strict";

  var canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) return;

  var vsSrc = [
    "attribute vec2 aSeed;",
    "uniform float uTime;",
    "uniform vec2 uMouse;",
    "uniform float uScroll;",
    "uniform vec2 uScale;",
    "varying float vMix;",
    "void main() {",
    "  float id = aSeed.x;",
    "  float arm = aSeed.y;",
    "  float ang = id * 6.28318 + uTime * (0.12 + arm * 0.2);",
    "  float rad = 0.18 + arm * 0.72;",
    "  float y = sin(ang * 1.7 + id * 4.0) * rad * 0.55;",
    "  vec2 p = vec2(cos(ang) * rad, y);",
    "  p += uMouse * (0.22 * (1.0 - arm));",
    "  p.y += uScroll * 0.35;",
    "  float z = sin(ang) * rad;",
    "  float persp = 1.15 / (1.55 - z);",
    "  gl_Position = vec4(p * persp * uScale, 0.0, 1.0);",
    "  gl_PointSize = (1.6 + (1.0 - arm) * 5.5) * persp;",
    "  vMix = arm;",
    "}"
  ].join("\n");

  var fsSrc = [
    "precision mediump float;",
    "varying float vMix;",
    "void main() {",
    "  vec2 c = gl_PointCoord - 0.5;",
    "  float d = dot(c, c);",
    "  if (d > 0.25) discard;",
    "  float a = smoothstep(0.25, 0.02, d);",
    "  vec3 orange = vec3(0.882, 0.388, 0.157);",
    "  vec3 teal = vec3(0.11, 0.55, 0.56);",
    "  vec3 col = mix(orange, teal, smoothstep(0.25, 0.85, vMix));",
    "  gl_FragColor = vec4(col, a * 0.9);",
    "}"
  ].join("\n");

  function shader(type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  var vsh = shader(gl.VERTEX_SHADER, vsSrc);
  var fsh = shader(gl.FRAGMENT_SHADER, fsSrc);
  if (!vsh || !fsh) return;
  var prog = gl.createProgram();
  gl.attachShader(prog, vsh);
  gl.attachShader(prog, fsh);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  var count = fine ? 1800 : 700;
  var data = new Float32Array(count * 2);
  var seed = 1;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  for (var i = 0; i < count; i++) {
    data[i * 2] = rnd();
    data[i * 2 + 1] = Math.pow(rnd(), 0.65);
  }
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, "aSeed");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  var uTime = gl.getUniformLocation(prog, "uTime");
  var uMouse = gl.getUniformLocation(prog, "uMouse");
  var uScroll = gl.getUniformLocation(prog, "uScroll");
  var uScale = gl.getUniformLocation(prog, "uScale");

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

  var mouseX = 0;
  var mouseY = 0;
  var targetX = 0;
  var targetY = 0;
  var scroll = 0;
  var running = true;
  var start = performance.now();

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    var w = Math.max(1, Math.floor(rect.width * dpr));
    var h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    var aspect = canvas.width / Math.max(1, canvas.height);
    gl.uniform2f(uScale, 1 / Math.max(1, aspect), 1);
  }

  function draw(now) {
    if (!running) return;
    resize();
    mouseX += (targetX - mouseX) * 0.06;
    mouseY += (targetY - mouseY) * 0.06;
    var hero = canvas.parentElement;
    if (hero) {
      var rect = hero.getBoundingClientRect();
      var view = window.innerHeight || 1;
      scroll = Math.max(0, Math.min(1, -rect.top / view));
    }
    gl.uniform1f(uTime, reduce ? 1.2 : (now - start) / 1000);
    gl.uniform2f(uMouse, mouseX, mouseY);
    gl.uniform1f(uScroll, scroll);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
    if (!reduce) requestAnimationFrame(draw);
  }

  if (fine && !reduce) {
    window.addEventListener("pointermove", function (event) {
      var rect = canvas.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * -2;
    }, { passive: true });
  }

  var seen = new IntersectionObserver(function (entries) {
    running = entries[0].isIntersecting || reduce;
    if (running && !reduce) requestAnimationFrame(draw);
  });
  seen.observe(canvas.parentElement || canvas);

  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
})();
