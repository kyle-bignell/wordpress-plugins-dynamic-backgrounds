const imageShader = `
precision highp float;

uniform vec2 iResolution;
uniform sampler2D iChannel0;

void main(){
  gl_FragColor = texture2D(iChannel0, gl_FragCoord.xy / iResolution);
}`;

const imageShaderScript = window.document.createElement("script");
imageShaderScript.type= "x-shader/x-fragment";
imageShaderScript.id= "image";
imageShaderScript.innerText = imageShader;

window.document.head.appendChild(imageShaderScript);