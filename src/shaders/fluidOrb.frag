uniform float u_time;
uniform float u_intensity;
uniform vec3 u_color1;
uniform vec3 u_color2;

varying vec3 vNormal;
varying vec3 vPosition;
varying float vDisplacement;

void main() {
  // Fresnel effect for edge glow
  vec3 viewDir = normalize(cameraPosition - vPosition);
  float fresnel = 1.0 - max(dot(viewDir, vNormal), 0.0);
  fresnel = pow(fresnel, 2.5);

  // Base color: gradient from deep blue to bright cyan
  vec3 baseColor = mix(u_color1, u_color2, fresnel);

  // Add displacement-based color variation
  vec3 displaceColor = mix(baseColor, u_color2 * 1.3, vDisplacement * 3.0 + 0.5);

  // Pulsing inner luminance
  float pulse = sin(u_time * 2.0) * 0.15 + 0.85;
  vec3 emissive = u_color2 * 0.3 * pulse;

  // Combine
  vec3 color = displaceColor + emissive;

  // Edge glow
  color += u_color2 * fresnel * 0.6;

  // Alpha: solid center, slightly transparent at edges for soft look
  float alpha = mix(1.0, 0.85, fresnel) * u_intensity;

  gl_FragColor = vec4(color, alpha);
}
