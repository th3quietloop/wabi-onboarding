uniform float u_time;
uniform float u_radius;
uniform float u_aberration;
uniform vec2 u_resolution;
uniform vec2 u_center;
uniform float u_portalProgress;

varying vec2 vUv;

// Simplex noise for organic distortion
vec3 permute3(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

float snoise2d(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute3(permute3(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
    dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0+h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = vUv;
  vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
  vec2 center = u_center;

  // Distance from center in aspect-corrected space
  vec2 delta = (uv - center) * aspect;
  float dist = length(delta);
  vec2 dir = normalize(delta + 0.0001);

  float radius = u_radius;
  float edgeSoftness = 0.02;

  // Inside the portal circle
  float insidePortal = 1.0 - smoothstep(radius - edgeSoftness, radius + edgeSoftness, dist);

  if (insidePortal < 0.001) {
    // Outside portal - transparent (show DOM behind)
    discard;
  }

  // Distortion inside the portal
  float distFromEdge = 1.0 - (dist / max(radius, 0.001));
  float distortion = (1.0 - distFromEdge * distFromEdge) * 0.1 * u_portalProgress;

  // Add organic noise-based distortion
  float noise = snoise2d(uv * 3.0 + u_time * 0.5) * 0.02 * u_portalProgress;

  vec2 distortedUv = uv + dir * distortion + noise;

  // Chromatic aberration at edges
  float aberr = u_aberration * (1.0 - distFromEdge) * u_portalProgress;

  float r = 0.0;
  float g = 0.0;
  float b = 0.0;

  // Sample shifted UVs for chromatic aberration (simulated content)
  // Since we don't have a texture, create a procedural "warped" look
  vec2 uvR = distortedUv + dir * aberr * 0.02;
  vec2 uvG = distortedUv;
  vec2 uvB = distortedUv - dir * aberr * 0.02;

  // Procedural content that looks like warped app previews
  float pattern = snoise2d(uvR * 8.0 + u_time * 0.3);
  r = pattern * 0.3 + 0.7;

  pattern = snoise2d(uvG * 8.0 + u_time * 0.3 + 50.0);
  g = pattern * 0.2 + 0.6;

  pattern = snoise2d(uvB * 8.0 + u_time * 0.3 + 100.0);
  b = pattern * 0.3 + 0.8;

  // Rainbow edge fringe
  float edgeFringe = smoothstep(radius - 0.04, radius, dist) * smoothstep(radius + edgeSoftness, radius, dist);
  vec3 rainbow = vec3(
    sin(dist * 30.0 + u_time) * 0.5 + 0.5,
    sin(dist * 30.0 + u_time + 2.094) * 0.5 + 0.5,
    sin(dist * 30.0 + u_time + 4.189) * 0.5 + 0.5
  );

  vec3 color = vec3(r, g, b);
  color = mix(color, rainbow, edgeFringe * 0.7);

  // Bright ring at edge
  float ring = smoothstep(radius - 0.015, radius - 0.005, dist) *
               smoothstep(radius + 0.005, radius - 0.005, dist);
  color += vec3(1.0) * ring * 0.5;

  // Overall alpha
  float alpha = insidePortal * u_portalProgress;

  gl_FragColor = vec4(color, alpha);
}
