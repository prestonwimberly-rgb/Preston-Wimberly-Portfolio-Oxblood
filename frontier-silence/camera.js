// Prism.mm shot boundaries in seconds. Each pose holds eye xyz, aim xyz, focal length and roll.
const film = [
  [0, [-6, 4.82, 2.32, -.9, 4.51, 0, 2.35, -11], [-2.75, 4.18, 1.78, 1.4, 4.46, 0, 2.8, -3]],
  [8.31, [-1, 1.8, 34, .2, 5.57, 0, 1.59, 0], [.8, 1.8, 32, .4, 5.68, 0, 1.64, 0]],
  [17.82, [12.3, 3.42, 31.5, -1, 5.46, 0, 1.64, 0], [8.16, 3.38, 29.5, -.5, 5.68, 0, 1.77, 0]],
  [29.05, [1.6, 2.24, 28, -.9, 4.31, 0, 1.98, 0], [.65, 1.2, 25.4, 0, 3.64, 0, 2.13, 0]],
  [35.86, [-20.5, 4.4, 15, 1, 4.07, 0, 1.63, 0], [-11, 3.1, 15, -1, 4.57, 0, 1.51, 0]],
  [44.84, [9, 12.6, 7, -1, 3.4, 0, 1.65, 9], [3, 6, 4.5, -3, 4.8, 0, 1.28, -6]],
  [53.79, [-.5, 2.6, 41, .2, 5.19, 0, 1.55, 0], [2.1, 2.25, 34, 0, 5.46, 0, 1.51, 0]],
  [62.68, [-16, 3.5, 8, 0, 5, 0, 1.28, 0], [-6, 6.1, 3.2, 5, 5.2, 0, 1.21, 9]],
  [71.04, [-2.1, 2.5, 38, .5, 6.45, 0, 1.49, 0], [1, 2., 34.5, .3, 6.58, 0, 1.38, 0]],
  [84.43, [15, 9.5, 11, 0, 7, 0, 1.51, -8], [7, 4.7, 11, 0, 7.35, 0, 1.35, 0]],
  [91.12, [.1, 6.2, 18, 0, 7.5, 0, 1.45, 0], [0, 7.6, 2, 0, 8.1, -9, 1.12, 0]],
  [98.89, [.4, 1.9, 31, 0, 4.1, 0, 2.19, 0], [0, 1.73, 30.8, 0, 4.22, 0, 2.23, 0]],
  [102.16, [-1, 26, 5, 0, 0, -1, 1.7, 0], [7, 23, -2, 0, 2, 0, 1.61, 0]],
  [111.6, [-5.7, 1.85, 29, -2, 5.4, 0, 1.52, 0], [-2.1, 1.82, 27, 0, 5.45, 0, 1.68, 0]],
  [120.78, [12.2, 3.1, 31, 0, 7.8, 0, 1.4, 0], [2.2, 2.8, 33, .1, 7.69, 0, 1.34, 0]],
  [129.24, [-8, 6, 8, 0, 7.34, 0, 1.16, 5], [-5, 13, 7, 0, 9, 0, 1.26, 13]],
  [138.22, [0, 5.1, 13, 0, 7.87, 0, 1.38, 3], [0, 6.4, 9, 0, 7.7, 0, 1.18, 0]],
  [140.47, [-.4, 2.1, 42, -1.6, 6.45, 0, 1.40, 0], [-2, 2.2, 37, -.6, 6.65, 0, 1.29, 0]],
  [149.44, [-16, 12, 17, 0, 7.7, 0, 1.48, 2], [-7, 5, 21, 0, 7.5, 0, 1.38, 0]],
  [159.51, [-2.3, .75, 22, -.1, 3.17, 0, 1.53, 0], [-2.1, .76, 22, 0, 3.33, 0, 1.59, 0]],
  [163.44, [-6.3, 2.8, 30, -1.3, 4.8, 0, 2.24, 0], [-8.9, 3.14, 30, 0, 4.65, 0, 2.35, 0]],
  [171.93, [-2, .95, 38, 1, 4.74, 0, 1.56, 0], [1, 2.1, 39, .2, 4.94, 0, 1.53, 0]],
  [182.44, [-1, 1.8, 31, 1, 4.59, 0, 1.63, 0], [-.9, 1.8, 37, 1, 5.32, 0, 1.66, 0]],
  [193.12, [-.9, 1.8, 37, 1, 5.32, 0, 1.66, 0], [-1, 1.86, 39, 1, 5.36, 0, 1.68, 0]],
  [198.8],
];

const clamp = (v, low = 0, high = 1) => Math.max(low, Math.min(high, v));
const mix = (a, b, k) => a + (b - a) * k;

function ramp(start, end, t) {
  const s = clamp((t - start) / (end - start));
  return s * s * (3 - 2 * s);
}

// Motion/Timing.h. Every aspect ratio follows the full cut. A rotation or a seek
// therefore lands on the same stride or expression, even during the close-ups.
function take(shot, t) {
  const clock = Math.round(t * 24);
  const cut = start => clock - Math.ceil(start * 24 - 1e-5);
  if (shot === 11) return [2, cut(98.89) + 5];
  if (shot === 2 && t >= 23.98) return [0, cut(23.98) + 16];
  if ([1, 2, 6, 13, 14, 21, 22, 23].includes(shot)) return [0, 31 + (clock + 29) % 97];
  if (shot === 3) return [1, cut(29.05) + 49];
  if (shot === 8) return [1, Math.floor(1 + .665 * cut(71.04))];
  if (shot === 17) return [1, 68 + Math.floor(.68 * cut(140.47))];
  if (shot === 20 && t >= 168.48) return [0, cut(168.48) + 36];
  if (shot === 19 || shot === 20) return [1, cut(159.51)];
  return [-1, 0];
}

// t comes from the audio clock, rounded down to the current film frame.
export function camera(t, x, y, z, width, height) {
  let shot = 0;
  while (shot < film.length - 2 && film[shot + 1][0] <= t) shot++;
  const [at, start, end] = film[shot];
  const u = clamp((t - at) / (film[shot + 1][0] - at));
  const k = .65 * u + .35 * u * u * (3 - 2 * u);
  const [px, py, pz, ax, ay, az, lens, roll] = start.map((v, i) => mix(v, end[i], k));
  const r = Math.hypot(px - ax, py - ay, pz - az);
  const yaw = Math.atan2(px - ax, pz - az) + .78 * x;
  const floor = Math.asin(clamp((.13 - ay) / r, -.999, .999));
  const pitch = clamp(Math.asin((py - ay) / r) + .36 * y, floor, 1.54);
  const plane = Math.cos(pitch) * r;
  const eye = [ax + Math.sin(yaw) * plane, ay + Math.sin(pitch) * r, az + Math.cos(yaw) * plane, 0];

  const day = .035 + .965 * ramp(5, 25, t) - .99 * ramp(54, 98, t)
    + .32 * ramp(108, 136, t) - .29 * ramp(136, 146, t)
    + .92 * ramp(159.5, 175, t) - .93 * ramp(179, 193, t);
  const eclipse = ramp(46, 81, t) - ramp(104, 119, t) + ramp(126, 140.47, t) - ramp(152, 162, t);
  const fade = ramp(0, .56, t) * (1 - ramp(194.2, 198.56, t));
  let sunY = .043 + .078 * ramp(12, 58, t) + .052 * ramp(62, 73, t)
    - .120 * ramp(79, 98, t) + .115 * ramp(112, 142, t) - .154 * ramp(151, 191, t);
  let sunX = -.13 + .13 * ramp(5, 68, t) - .11 * ramp(104, 121, t)
    + .11 * ramp(122, 144, t) + .19 * ramp(155, 182, t);
  let radius = .056 + .027 * ramp(24, 52, t) - .031 * ramp(72, 103, t)
    + .043 * ramp(114, 142, t) - .045 * ramp(150, 188, t);
  let gx = .395 - .084 * ramp(6, 73, t) + .14 * ramp(83, 130, t) - .147 * ramp(140, 192, t);
  let gy = .232 + .043 * ramp(17, 75, t) - .085 * ramp(83, 139, t) + .033 * ramp(152, 183, t);
  let gr = .164 + .029 * ramp(35, 103, t) - .041 * ramp(107, 184, t);

  let focal = lens;
  let horse = [0, 0, 0, 0];
  let poles = 0;
  switch (shot) {
    case 1:
      horse = [.246 + .114 * u, .780, .177, 1];
      poles = 1;
      [sunX, sunY, radius] = [-.050, .09, .049];
      [gx, gy, gr] = [.447, .173, .154];
      break;
    case 2:
      if (t >= 23.98) {
        const track = clamp((t - 23.98) / 5.07);
        horse = [.287 + .041 * track, 1.446 + .064 * track, 1.246 + .105 * track, 1];
        focal = 2.45 + .107 * track;
      } else {
        horse = [.205 + .196 * u, .757, .207, 1];
        poles = 2;
      }
      break;
    case 3:
      horse = [.256 + .045 * k, .877, .571 + .032 * k, 0];
      [gx, gy, sunY] = [.31, .184, .122];
      break;
    case 4:
      poles = 3;
      horse = [-.5, .937, .104, 0];
      break;
    case 6:
      horse = [.137 + .088 * k, .844, .276, 1];
      break;
    case 8:
      horse = [.256 - .046 * k, .831, .241 + .027 * k, 0];
      [gx, gy, gr] = [.431, .217, .160];
      break;
    case 11:
      horse = [.135 + .047 * k, 1.26, 1.116 + .022 * k, 0];
      [sunX, sunY, radius] = [.154, .159, .067];
      [gx, gy, gr] = [.383, .249, .159];
      break;
    case 13:
      if (t >= 115.68 && t < 117.96) {
        const track = clamp((t - 115.68) / 2.28);
        horse = [.462 + .038 * track, .795, 1.55, 1];
        focal = 2.11;
      } else {
        horse = [.141 + .179 * u, .795, .223, 1];
      }
      break;
    case 14:
      horse = [.152 + .073 * k, .853, .174, 1];
      break;
    case 17:
      horse = [.223 - .018 * k, .832, .281 + .016 * k, 0];
      [gx, gy, gr] = [.487, .219, .151];
      break;
    case 19:
      horse = [.072 + .027 * ramp(159.51, 163.44, t), 1.546, 1.858, 0];
      focal = 2.53;
      [gx, gy, gr] = [.427, .186, .133];
      break;
    case 20:
      if (t >= 168.48) {
        const pass = clamp((t - 168.48) / 3.45);
        horse = [.321 + .173 * pass, .912, .806, 1];
        focal = 2.04 + .116 * pass;
      } else {
        horse = [.276 + .049 * k, .868, .532 + .014 * k, 0];
      }
      [sunX, sunY, radius] = [.102, .099, .090];
      break;
    case 21:
      horse = [.72 + .138 * u, .824, .175, 1];
      break;
    case 22:
    case 23: {
      const exit = (t - 182.44) / 16.36;
      horse = [.552 + .29 * exit, .783, .164 - .032 * exit, 1];
      poles = 4;
      [gx, gy, gr] = [.37, .178, .131];
      break;
    }
  }

  // At 2.4:1 the original blocking is exact. In taller windows the foreground
  // stays on the lower ridge and the planet moves into the additional sky.
  const span = 2.4 * height / width;
  const tall = clamp(Math.log(span) / Math.log(4.27));
  if (shot !== 4 && shot !== 11 && horse[2]) {
    const close = horse[2] > 1;
    const scale = close && shot === 13 ? .89 : close ? .47 : horse[2] > .45 ? .57 : .70;
    horse[2] *= span ** scale;
    horse[1] = .5 + (horse[1] - .5) * (close && shot !== 13 ? span ** .47 : span * (1 - .23 * tall));
    horse[0] = mix(horse[0], .44, tall * (shot === 19 ? .48 : .33));
  }
  focal *= 1 + tall * (shot === 0 || lens > 2 ? .14 : .40);
  gx *= 1 - .42 * tall;
  gy += .25 * tall;
  gr *= 1 + .12 * tall;
  if (shot === 11) sunY += .136 * tall;

  const [clip, frame] = take(shot, t);
  return {
    size: [width, height, t, fade],
    eye,
    aim: [ax, ay, az, 0],
    lens: [focal * Math.exp(.42 * z), roll * .0061, shot, u],
    cue: [t - at, ramp(10.54, 11.8, t) - ramp(15.47, 17.38, t), 0, ramp(193.12, 197.5, t)],
    sun: [sunX, sunY, radius, eclipse],
    color: [day, 0, 0, clip + 1],
    horse,
    pan: [x, y, z, poles],
    giant: [gx, gy, gr, 0],
    clip,
    frame: clip < 0 ? 0 : clamp(frame, 0, [144, 216, 96][clip]),
  };
}
