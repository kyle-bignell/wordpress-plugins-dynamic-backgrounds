const saturate = (x) => Math.min(Math.max(x, 0), 1);
const add3d = (x, y) => [x[0] + y[0], x[1] + y[1], x[2] + y[2]];
const subtract3d = (x, y) => [x[0] - y[0], x[1] - y[1], x[2] - y[2]];
const multiply3d = (x, y) => [x[0] * y[0], x[1] * y[1], x[2] * y[2]];
const pow23d = (x) => multiply3d(x, x);
const saturate3d = (x) => [saturate(x[0]), saturate(x[1]), saturate(x[2])];

// --- Approximate RGB values for Visible Wavelengths ------------------
// by Dan Bruton
// http://www.physics.sfasu.edu/astro/color/spectra.html
// https://stackoverflow.com/questions/3407942/rgb-values-of-visible-spectrum
const spectral_zucconi6 = (x) =>
{
    var colour;

	if (x >= 0 && x < 0.55) {
		colour = [
			x,
			0.0,
			1.0 / x
        ];
    }
    else if (x >= 0.55 && x <= 1) {
        colour = [
            0.0,
            (x - 0.55) / (1 - 0.55),
            1.0
        ];
    }
    else {
        colour = [
            0.0,
            0.0,
            0.0
        ];
    }

    return saturate3d(colour);
}
