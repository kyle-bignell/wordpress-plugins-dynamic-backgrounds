const feedbackShader = `
precision highp float;

uniform vec2      iResolution;
uniform float     iMinDimension;
uniform sampler2D iChannel0;
uniform vec2      iScreenRatioHalf;
uniform vec2      iFeedbackZoomCenter;
uniform float     iFeedbackZoomRate;
uniform vec2      iFeedbackShiftVector;
uniform float     iFeedbackFadeRate;
uniform float     iFeedbackColorShiftZoom;
uniform float     iFeedbackColorShiftImpact;
uniform vec2      iDrawCenter;
uniform float     iDrawIntensity;
uniform float     iBlobEdgeSmoothing;
uniform float     iBlob1Radius;
uniform float     iBlob1PowFactor;
uniform vec3      iBlob1Color;
uniform float     iBlob2Radius;
uniform float     iBlob2PowFactor;
uniform vec3      iBlob2Color;
uniform float     iColorShiftOfRadius;

/*
  Normally it would be provided by texture parameters, but on iOS the texture REPEAT works only
  for textures which size is the power of 2.
  */
vec4 repeatedTexture(in sampler2D channel, in vec2 uv) {
  return texture2D(channel, mod(uv, 1.));
}

float drawBlob(
  in vec2 st,
  in vec2 center,
  in float radius,
  in float edgeSmoothing
) {
  float dist = length((st - center) / radius);
  return dist * smoothstep(1., 1. - iBlobEdgeSmoothing, dist);
}

void main() {
  vec2 uv = gl_FragCoord.xy / iResolution;
  vec2 st = (gl_FragCoord.xy * 2. - iResolution) / iMinDimension;

  float drawDist = length(st - iDrawCenter);

  vec3 colorShift = repeatedTexture(
    iChannel0,
    uv - st * iFeedbackColorShiftZoom * iScreenRatioHalf
  ).rgb;

  vec2 stShift = vec2(0);
  stShift += iFeedbackZoomRate * (st - iFeedbackZoomCenter);
  stShift += iFeedbackShiftVector;
  stShift *= iScreenRatioHalf;

  vec3 prevColor = repeatedTexture(iChannel0, uv - stShift).rgb;
  prevColor *= iFeedbackFadeRate;

  vec3 drawColor = vec3(0);

  float radius =
    1.
    + (colorShift.r + colorShift.g + colorShift.b) * iColorShiftOfRadius;
  drawColor +=
    pow(
      drawBlob(st, iDrawCenter, radius * iBlob1Radius, iBlobEdgeSmoothing),
      iBlob1PowFactor
    ) * iBlob1Color;
  drawColor +=
    pow(
      drawBlob(st, iDrawCenter, radius * iBlob2Radius, iBlobEdgeSmoothing),
      iBlob2PowFactor
    ) * iBlob2Color;

  vec3 color = vec3(0);
  drawColor *= iDrawIntensity;
  prevColor *= iFeedbackFadeRate;
  color += prevColor;
  color += drawColor;

  color = clamp(color, 0., 1.);
  gl_FragColor = vec4(color, 1.);
}`;

const feedbackShaderScript = window.document.createElement("script");
feedbackShaderScript.type= "x-shader/x-fragment";
feedbackShaderScript.id= "feedback";
feedbackShaderScript.innerText = feedbackShader;

window.document.head.appendChild(feedbackShaderScript);