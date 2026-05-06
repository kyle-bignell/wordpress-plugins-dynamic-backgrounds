var time;

var minDimension;
var screenRatioHalfX;
var screenRatioHalfY;

var mouseX;
var mouseY;
var mouseXDelta;
var mouseYDelta;
var convertedMouseX;
var convertedMouseY;

var feedbackShiftVectorX;
var feedbackShiftVectorY;

var drawCenterX;
var drawCenterY;

const feedbackShiftFactor = .0015;
const feedbackShiftDecay = .99;
const blob1ColorPulseSpeed = .001;
const blob2ColorPulseSpeed = .001;
const blob1ColorPulseShift = .5;
const blob2ColorPulseShift = .25;

var blob1Color;
var blob2Color;

document.addEventListener("mousemove", (event) => {
    mouseXDelta = event.clientX - mouseX;
    mouseYDelta = event.clientY - mouseY;
    mouseX = event.clientX;
    mouseY = event.clientY;
});

shaderWebBackground.shade({
  onInit: (ctx) => {
    feedbackShiftVectorX = 0;
    feedbackShiftVectorY = 0;
    mouseX = ctx.cssWidth / 2.;
    mouseY = ctx.cssHeight / 2.;
    mouseXDelta = 0;
    mouseYDelta = 0;
    drawCenterX = 0;
    drawCenterY = 0;
  },
  onResize: (width, height) => {
    minDimension = Math.min(width, height);
    if (width >= height) {
      screenRatioHalfX = height / width * .5;
      screenRatioHalfY = .5;
    } else {
      screenRatioHalfX = .5;
      screenRatioHalfY = width / height * .5;
    }
  },
  onBeforeFrame: (ctx) => {
    time = performance.now() / 1000;

    if (mouseXDelta < 1 && mouseXDelta > -1) {
      mouseXDelta = Math.sin(time) * 1;
    }
    if (mouseYDelta < 1 && mouseYDelta > -1) {
      mouseYDelta = Math.cos(time) * 1;
    }

    // Convert mouse position to [-0.5, 0.5] range
    if (mouseXDelta !== 0 || mouseYDelta !== 0) {
      convertedMouseX = (Math.min(Math.max((mouseXDelta * 5), -ctx.width), ctx.width) / ctx.width);
      convertedMouseY = -(Math.min(Math.max((mouseYDelta * 5), -ctx.height), ctx.height) / ctx.height);
      mouseXDelta = 0;
      mouseYDelta = 0;
      // console.log(convertedMouseX, convertedMouseY);

      // Scale feedback vector down
      feedbackShiftVectorX += convertedMouseX * feedbackShiftFactor
      feedbackShiftVectorY += convertedMouseY * feedbackShiftFactor;
    }
    // console.log(feedbackShiftVectorX, feedbackShiftVectorY);

    blob1Color = spectral_zucconi6((time * blob1ColorPulseSpeed + blob1ColorPulseShift) % 1);
    blob2Color = spectral_zucconi6((time * blob2ColorPulseSpeed + blob2ColorPulseShift) % 1);
  },
  shaders: {
    feedback: {
      uniforms: {
        iResolution:               (gl, loc, ctx) => gl.uniform2f(loc, ctx.width, ctx.height),
        iMinDimension:             (gl, loc) => gl.uniform1f(loc, minDimension),
        iScreenRatioHalf:          (gl, loc) => gl.uniform2f(loc, screenRatioHalfX, screenRatioHalfY),
        iFeedbackZoomCenter:       (gl, loc) => gl.uniform2f(loc, 0, 0),
        iFeedbackZoomRate:         (gl, loc) => gl.uniform1f(loc, .001),
        iFeedbackShiftVector:      (gl, loc) => gl.uniform2f(loc, feedbackShiftVectorX, feedbackShiftVectorY),
        iFeedbackFadeRate:         (gl, loc) => gl.uniform1f(loc, .998),
        iFeedbackColorShiftZoom:   (gl, loc) => gl.uniform1f(loc, .3),
        iFeedbackColorShiftImpact: (gl, loc) => gl.uniform1f(loc, .4),
        iDrawCenter:               (gl, loc) => gl.uniform2f(loc, drawCenterX, drawCenterY),
        iDrawIntensity:            (gl, loc) => gl.uniform1f(loc, .25),
        iBlobEdgeSmoothing:        (gl, loc) => gl.uniform1f(loc, .04),
        iBlob1Radius:              (gl, loc) => gl.uniform1f(loc, .3),
        iBlob1PowFactor:           (gl, loc) => gl.uniform1f(loc, 40.),
        iBlob1Color:               (gl, loc) => gl.uniform3f(loc, blob1Color[0], blob1Color[1], blob1Color[2]),
        iBlob2Radius:              (gl, loc) => gl.uniform1f(loc, .4),
        iBlob2PowFactor:           (gl, loc) => gl.uniform1f(loc, 40.),
        iBlob2Color:               (gl, loc) => gl.uniform3f(loc, blob2Color[0], blob2Color[1], blob2Color[2]),
        iColorShiftOfRadius:       (gl, loc) => gl.uniform1f(loc, .5),
        iChannel0:                 (gl, loc, ctx) => ctx.texture(loc, ctx.buffers.feedback)
      }
    },
    image: {
      uniforms: {
        iResolution: (gl, loc, ctx) => gl.uniform2f(loc, ctx.width, ctx.height),
        iChannel0: (gl, loc, ctx) => ctx.texture(loc, ctx.buffers.feedback),
      }
    }
  },
  onAfterFrame: () => {
    feedbackShiftVectorX *= feedbackShiftDecay;
    feedbackShiftVectorY *= feedbackShiftDecay;
  },
  onError: (error, canvas) => {
    document.documentElement.classList.add("fallback-background");
    if (error instanceof shaderWebBackground.GlError) {
      console.log("Could not shade, adding fallback CSS classes:", error);
    } else {
      throw error;
    }
  }
});