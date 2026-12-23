"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { preload } from "react-dom";

const HERO_IMAGE = "/images/image-01-hero.jpeg";
// Direzione (RG) e intensità (B) del movimento: scripts/build-hero-flow-map.py
const FLOW_MAP = "/images/hero-flow-map.png";
const PHOTO_ASPECT = 4104 / 2565;

const GRID_COLUMNS = 160;
const GRID_ROWS = 100;
const MAX_PIXEL_RATIO = 2;
const FADE_IN_SECONDS = 1.6;
const MAX_FRAME_SECONDS = 0.05;

// Lo spostamento è calcolato sui vertici di una griglia, non su ogni pixel:
// così il costo per la GPU resta minimo anche su schermi ad alta risoluzione.
const VERTEX_SHADER = `#version 300 es
precision highp float;
in vec2 aGrid;
uniform sampler2D uFlow;
uniform vec4 uCrop;
uniform float uTime;
uniform float uStrength;
out vec2 vUv;
out float vAmount;
out float vRipple;

float noise(vec2 p, float spin) {
  vec2 i = floor(p), f = fract(p);
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n[4];
  for (int k = 0; k < 4; k++) {
    vec2 o = vec2(k & 1, k >> 1);
    vec3 h = fract(vec3((i + o).xyx) * vec3(0.1031, 0.1030, 0.0973));
    h += dot(h, h.yzx + 33.33);
    float a = fract((h.x + h.y) * h.z) * 6.2832 + spin;
    n[k] = dot(vec2(cos(a), sin(a)), f - o);
  }
  return mix(mix(n[0], n[1], w.x), mix(n[2], n[3], w.x), w.y);
}

// Onde trasportate lungo la corrente: due fasi sfalsate che si alternano,
// così il moto prosegue all'infinito senza scatti.
vec3 waves(vec2 p, vec2 dir, float freq, float travel, float rate, float spin) {
  vec3 sum = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float phase = fract(uTime * rate + 0.5 * float(k));
    float weight = 1.0 - abs(2.0 * phase - 1.0);
    vec2 q = (p - dir * travel * (phase - 0.5)) * freq + 17.3 * float(k);
    sum += weight * vec3(noise(q, spin), noise(q + 41.7, spin), noise(q + 83.1, spin));
  }
  return sum;
}

void main() {
  vec2 uv = uCrop.xy + aGrid * uCrop.zw;
  vec3 flow = textureLod(uFlow, uv, 0.0).rgb;
  vec2 dir = flow.rg * 2.0 - 1.0;
  vec2 p = vec2(uv.x * ${PHOTO_ASPECT.toFixed(4)}, uv.y);

  vec3 swell = waves(p, dir, 3.2, 0.30, 0.16, uTime * 0.55);
  vec3 ripple = waves(p, dir, 9.0, 0.16, 0.30, uTime * 0.9);
  vec2 shift = swell.xy * 0.056 + dir * swell.z * 0.034 + ripple.xy * 0.014;
  shift *= flow.b * uStrength;

  vUv = uv + shift / vec2(${PHOTO_ASPECT.toFixed(4)}, 1.0);
  vAmount = flow.b;
  vRipple = (ripple.z + swell.z * 0.5) * uStrength;
  gl_Position = vec4(aGrid.x * 2.0 - 1.0, 1.0 - aGrid.y * 2.0, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform sampler2D uPhoto;
in vec2 vUv;
in float vAmount;
in float vRipple;
out vec4 outColor;

void main() {
  // Dove nulla si muove il canvas è trasparente e si vede la foto originale.
  float alpha = smoothstep(0.01, 0.08, vAmount);
  if (alpha == 0.0) discard;
  vec3 color = texture(uPhoto, vUv, -0.5).rgb;
  // Riflessi che scorrono solo sulle parti scure del liquido.
  float liquid = 1.0 - smoothstep(0.55, 0.88, color.g);
  color *= 1.0 + vRipple * liquid * vAmount * 0.7;
  outColor = vec4(min(color, 1.0) * alpha, alpha);
}`;

const createProgram = (gl: WebGL2RenderingContext) => {
  const program = gl.createProgram();
  const sources = [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const;
  for (const [type, source] of sources) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
};

const createGrid = () => {
  const vertices: number[] = [];
  const indices: number[] = [];
  for (let row = 0; row <= GRID_ROWS; row++) {
    for (let column = 0; column <= GRID_COLUMNS; column++) {
      vertices.push(column / GRID_COLUMNS, row / GRID_ROWS);
      if (row === GRID_ROWS || column === GRID_COLUMNS) continue;
      const a = row * (GRID_COLUMNS + 1) + column;
      const b = a + GRID_COLUMNS + 1;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  return {
    vertices: new Float32Array(vertices),
    indices: new Uint16Array(indices),
  };
};

const uploadTexture = (
  gl: WebGL2RenderingContext,
  unit: number,
  source: TexImageSource,
  hasMipmaps: boolean
) => {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    hasMipmaps ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR
  );
  if (hasMipmaps) gl.generateMipmap(gl.TEXTURE_2D);
};

/** Riquadro della foto visibile con object-fit: cover, in coordinate 0-1. */
const getVisibleCrop = (photo: HTMLImageElement) => {
  const { clientWidth: width, clientHeight: height } = photo;
  const photoWidth = Math.max(width, height * PHOTO_ASPECT);
  const photoHeight = photoWidth / PHOTO_ASPECT;
  // Legge valori come "50% 50%" o "calc(100% + 230px) 50%".
  const position = getComputedStyle(photo).objectPosition;
  const percent = parseFloat(position.match(/-?[\d.]+(?=%)/)?.[0] ?? "50") / 100;
  const pixels = parseFloat(position.match(/-?[\d.]+(?=px)/)?.[0] ?? "0");
  const left = (width - photoWidth) * percent + pixels;
  const top = (height - photoHeight) / 2;
  return [
    -left / photoWidth,
    -top / photoHeight,
    width / photoWidth,
    height / photoHeight,
  ] as const;
};

const startLiquid = async (
  canvas: HTMLCanvasElement,
  photo: HTMLImageElement,
  signal: AbortSignal
) => {
  const flowMap = new window.Image();
  flowMap.src = FLOW_MAP;
  await Promise.all([photo.decode(), flowMap.decode()]);
  // Riusa la foto già scaricata; la decodifica avviene fuori dal thread principale.
  const bitmap = await createImageBitmap(photo);
  if (signal.aborted) return;

  const gl = canvas.getContext("webgl2", {
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  const program = gl && createProgram(gl);
  if (!gl || !program) return;

  const grid = createGrid();
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, grid.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, grid.indices, gl.STATIC_DRAW);
  const gridLocation = gl.getAttribLocation(program, "aGrid");
  gl.enableVertexAttribArray(gridLocation);
  gl.vertexAttribPointer(gridLocation, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  uploadTexture(gl, 0, flowMap, false);
  uploadTexture(gl, 1, bitmap, true);
  bitmap.close();
  gl.uniform1i(gl.getUniformLocation(program, "uFlow"), 0);
  gl.uniform1i(gl.getUniformLocation(program, "uPhoto"), 1);
  const cropLocation = gl.getUniformLocation(program, "uCrop");
  const timeLocation = gl.getUniformLocation(program, "uTime");
  const strengthLocation = gl.getUniformLocation(program, "uStrength");

  let frame = 0;
  let previous = 0;
  let time = 0;

  const draw = (now: number) => {
    time += Math.min((now - previous) / 1000, MAX_FRAME_SECONDS);
    previous = now;
    const progress = Math.min(time / FADE_IN_SECONDS, 1);
    gl.uniform1f(timeLocation, time);
    // Parte da zero: il primo fotogramma coincide con la foto ferma.
    gl.uniform1f(strengthLocation, progress * progress * (3 - 2 * progress));
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, grid.indices.length, gl.UNSIGNED_SHORT, 0);
    frame = requestAnimationFrame(draw);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const resizeObserver = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform4f(cropLocation, ...getVisibleCrop(photo));
  });
  resizeObserver.observe(canvas);

  // Fuori dallo schermo non consuma nulla.
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    stop();
    if (!entry.isIntersecting) return;
    previous = performance.now();
    frame = requestAnimationFrame(draw);
  });
  visibilityObserver.observe(canvas);

  const dispose = () => {
    stop();
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
  };
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      dispose();
      canvas.hidden = true;
    },
    { signal }
  );
  signal.addEventListener("abort", dispose);
};

/** Foto hero con il liquido animato; senza WebGL2 resta la foto ferma. */
export function HeroLiquid() {
  const photoRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  preload(FLOW_MAP, { as: "image" });

  useEffect(() => {
    const photo = photoRef.current;
    const canvas = canvasRef.current;
    if (!photo || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const controller = new AbortController();
    startLiquid(canvas, photo, controller.signal).catch(() => {
      // Animazione decorativa: se fallisce, sotto c'è già la foto.
      canvas.hidden = true;
    });
    return () => controller.abort();
  }, []);

  return (
    <>
      <Image
        ref={photoRef}
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        quality={75}
        className="hero-home-bg-image"
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </>
  );
}
