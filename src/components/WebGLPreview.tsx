import { useEffect, useRef, useState } from "react";

interface WebGLPreviewProps {
  imageSrc: string;
  active: boolean;
  velocityX: number;
  velocityY: number;
  hoverStamp: number;
}

const VERT_SRC = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D u_texture;
  uniform float u_time;
  uniform float u_distortion;
  uniform vec2 u_velocity;
  varying vec2 v_uv;

  void main() {
    vec2 uv = v_uv;
    float velMag = clamp(length(u_velocity) * 0.012, 0.0, 0.08);
    float strength = clamp(u_distortion * 0.032 + velMag, 0.0, 0.1);

    // Organic wave distortion that eases out over 0.8s on hover
    float waveX = sin(uv.y * 14.0 + u_time * 6.5) * strength;
    float waveY = cos(uv.x * 12.0 + u_time * 5.2) * strength * 0.65;
    vec2 distorted = clamp(uv + vec2(waveX, waveY), 0.002, 0.998);

    // RGB chromatic aberration split
    vec2 shift = vec2(strength * 0.55 + u_velocity.x * 0.0007, u_velocity.y * 0.0005);
    float r = texture2D(u_texture, clamp(distorted + shift, 0.002, 0.998)).r;
    float g = texture2D(u_texture, distorted).g;
    float b = texture2D(u_texture, clamp(distorted - shift, 0.002, 0.998)).b;

    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function WebGLPreview({
  imageSrc,
  active,
  velocityX,
  velocityY,
  hoverStamp,
}: WebGLPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  const glRef = useRef<WebGLRenderingContext | null>(null);
  const texRef = useRef<WebGLTexture | null>(null);
  const uniformsRef = useRef<{
    uTime: WebGLUniformLocation | null;
    uDistortion: WebGLUniformLocation | null;
    uVelocity: WebGLUniformLocation | null;
  } | null>(null);

  const distortionRef = useRef(0);
  const velRef = useRef({ x: 0, y: 0 });
  const activeRef = useRef(active);
  activeRef.current = active;
  velRef.current = { x: velocityX, y: velocityY };

  // Pulse distortion on each row hover enter / image swap (eases out over 0.8s)
  useEffect(() => {
    if (hoverStamp > 0) {
      distortionRef.current = 1.0;
    }
  }, [hoverStamp]);

  // Initialize WebGL once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: true });
    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallback(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(program);

    // Full-screen quad
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const pos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    // Texture setup
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    glRef.current = gl;
    texRef.current = tex;
    uniformsRef.current = {
      uTime: gl.getUniformLocation(program, "u_time"),
      uDistortion: gl.getUniformLocation(program, "u_distortion"),
      uVelocity: gl.getUniformLocation(program, "u_velocity"),
    };

    let rafId = 0;
    const start = performance.now();
    let last = start;

    const render = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Ease distortion smoothly out over ~0.8s
      if (distortionRef.current > 0.001) {
        distortionRef.current = Math.max(0, distortionRef.current - dt / 0.8);
      }

      if (activeRef.current || distortionRef.current > 0.001) {
        const u = uniformsRef.current;
        if (u) {
          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.uniform1f(u.uTime, (now - start) / 1000);
          gl.uniform1f(u.uDistortion, distortionRef.current);
          gl.uniform2f(u.uVelocity, velRef.current.x, velRef.current.y);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        }
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  // Upload texture whenever imageSrc changes
  useEffect(() => {
    if (!imageSrc || fallback) return;
    const gl = glRef.current;
    const tex = texRef.current;
    if (!gl || !tex) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        distortionRef.current = 1.0;
      } catch {
        setFallback(true);
      }
    };
    img.onerror = () => setFallback(true);
    img.src = imageSrc;
  }, [imageSrc, fallback]);

  if (fallback) {
    return (
      <img
        src={imageSrc}
        alt=""
        className="w-full h-full object-cover transition-transform duration-700 ease-out"
        style={{ transform: active ? "scale(1.04)" : "scale(1)" }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={640}
      height={480}
      className="w-full h-full block object-cover"
    />
  );
}
