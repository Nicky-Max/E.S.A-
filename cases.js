// Validation cases. "expected" values were worked out by hand (calculator), NOT by calling the app code.
// Each row: [label, result key, expected value, unit, absolute tolerance]
const CASES = [
  { id: 'S1', kind: 'stress', title: 'Stress case 1: biaxial stress with shear',
    source: 'Own case', inputs: { sx: 80, sy: -20, txy: 30, th: 30 },
    working: [
      'C = (σx+σy)/2 = 30;  R = √(50² + 30²) = √3400 = 58.3095',
      'σ1,2 = C ± R = 88.3095 and −28.3095',
      'tan 2θp = 2τxy/(σx−σy) = 60/100, so 2θp = 30.9638° and θp1 = 15.4819°',
      'τmax = R = 58.3095;  θs = θp1 − 45° = −29.5181°',
      'θ = 30°:  σθ = 30 + 50cos60° + 30sin60° = 80.9808;  τθ = −50sin60° + 30cos60° = −28.3013;  σθ+90° = 60 − 80.9808 = −20.9808'],
    expected: [['σ1', 's1', 88.3095, 'MPa', .01], ['σ2', 's2', -28.3095, 'MPa', .01], ['θp1', 'thP1', 15.4819, '°', .01],
      ['τmax', 'tmax', 58.3095, 'MPa', .01], ['θs', 'thS', -29.5181, '°', .01], ['σθ', 'sTh', 80.9808, 'MPa', .01],
      ['τθ', 'tTh', -28.3013, 'MPa', .01], ['σθ+90°', 'sTh90', -20.9808, 'MPa', .01]] },
  { id: 'S2', kind: 'stress', title: 'Stress case 2: built from known principal stresses',
    source: 'Based on Experimental Stress Analysis textbook, Exercise 8.1 (p1 = 120, p2 = −60, α = 20°)',
    inputs: { sx: 98.944, sy: -38.944, txy: -57.851, th: 20 },
    working: [
      'Principal stresses 120 and −60 with the σ1 axis 20° from x: σx = 30 + 90cos40° = 98.944;  σy = 60 − 98.944 = −38.944;  |τxy| = 90sin40° = 57.851',
      'The σ1 axis is at −20° from x, so tan 2θp < 0 and τxy = −57.851 in this app’s convention (the textbook answer is also −58)',
      'Expected: σ1 = 120, σ2 = −60, θp1 = −20°, τmax = 90',
      'θ = 20° is 40° from the σ1 axis:  σθ = 30 + 90cos80° = 45.6283;  τθ = −90sin80° = −88.6327;  σθ+90° = 60 − 45.6283 = 14.3717'],
    expected: [['σ1', 's1', 120, 'MPa', .01], ['σ2', 's2', -60, 'MPa', .01], ['θp1', 'thP1', -20, '°', .01],
      ['τmax', 'tmax', 90, 'MPa', .01], ['σθ', 'sTh', 45.6283, 'MPa', .01], ['τθ', 'tTh', -88.6327, 'MPa', .01],
      ['σθ+90°', 'sTh90', 14.3717, 'MPa', .01]] },
  { id: 'S3', kind: 'stress', title: 'Stress case 3: pure shear',
    source: 'Own case', inputs: { sx: 0, sy: 0, txy: 50, th: 0 },
    working: [
      'C = 0;  R = 50, so σ1 = 50 and σ2 = −50',
      'tan 2θp is infinite, so 2θp = 90° and θp1 = 45°;  τmax = 50 on the x and y planes, so θs = 45° − 45° = 0°',
      'θ = 0°:  σθ = 0;  τθ = τxy = 50;  σθ+90° = 0'],
    expected: [['σ1', 's1', 50, 'MPa', .01], ['σ2', 's2', -50, 'MPa', .01], ['θp1', 'thP1', 45, '°', .01],
      ['τmax', 'tmax', 50, 'MPa', .01], ['θs', 'thS', 0, '°', .01], ['σθ', 'sTh', 0, 'MPa', .01],
      ['τθ', 'tTh', 50, 'MPa', .01], ['σθ+90°', 'sTh90', 0, 'MPa', .01]] },
  { id: 'R1', kind: 'rosette', title: 'Rectangular rosette (0° / 45° / 90°), steel',
    source: 'Experimental Stress Analysis textbook, Problem 8.3. E = 200 GPa, ν = 0.3',
    inputs: { type: 'rect', e1: 800, e2: -100, e3: -900, E: 200, nu: 0.3 },
    working: [
      'εx = ε0 = 800;  εy = ε90 = −900;  γxy = 2ε45 − ε0 − ε90 = −200 − 800 + 900 = −100 µε',
      'C = −50;  R = ½√(1700² + 100²) = 851.47;  ε1 = 801.47 and ε2 = −901.47 µε',
      'tan 2θp = γxy/(εx−εy) = −100/1700, so θp1 = −1.683°',
      'k = E/(1−ν²) = 200/0.91 = 219.78 GPa;  σ1 = k(ε1 + νε2) = 116.71 MPa;  σ2 = k(ε2 + νε1) = −145.28 MPa',
      'σx = k(εx + νεy) = 116.48;  σy = k(εy + νεx) = −145.05;  G = E/(2(1+ν)) = 76.92 GPa, so τxy = Gγxy = −7.692 MPa'],
    expected: [['εx', 'ex', 800, 'µε', .01], ['εy', 'ey', -900, 'µε', .01], ['γxy', 'g', -100, 'µε', .01],
      ['ε1', 'eps1', 801.47, 'µε', .02], ['ε2', 'eps2', -901.47, 'µε', .02], ['θp1', 'thP1', -1.683, '°', .01],
      ['σ1', 's1', 116.71, 'MPa', .02], ['σ2', 's2', -145.28, 'MPa', .02], ['σx', 'sx', 116.484, 'MPa', .02],
      ['σy', 'sy', -145.055, 'MPa', .02], ['τxy', 'txy', -7.692, 'MPa', .01]] },
  { id: 'D1', kind: 'rosette', title: 'Delta rosette (0° / 60° / 120°), aluminium',
    source: 'Experimental Stress Analysis textbook, Problem 8.4 data (C at 60° = 0, B at 120° = 400). E = 68 GPa, ν = 0.33',
    inputs: { type: 'delta', e1: 800, e2: 0, e3: 400, E: 68, nu: 0.33 },
    working: [
      'εx = ε0 = 800;  εy = (2/3)(ε60 + ε120) − ε0/3 = (2/3)(400) − 266.67 = 0;  γxy = (2/√3)(ε60 − ε120) = (2/√3)(−400) = −461.88 µε',
      'Substitution check: ε60 = εx/4 + 3εy/4 + (√3/4)γxy = 200 + 0 − 200 = 0;  ε120 = 200 + 0 + 200 = 400',
      'C = 400;  R = √(400² + 230.94²) = 461.88;  ε1 = 861.88 and ε2 = −61.88 µε',
      'tan 2θp = −461.88/800 = −0.5774, so 2θp = −30° and θp1 = −15°',
      'k = 68/(1−0.33²) = 76.309 GPa;  σ1 = k(861.88 + 0.33(−61.88)) = 64.21 MPa;  σ2 = k(−61.88 + 0.33(861.88)) = 16.98 MPa',
      'σx = k(800 + 0) = 61.05;  σy = k(0 + 0.33·800) = 20.15;  G = 68/(2·1.33) = 25.564 GPa, so τxy = −11.81 MPa',
      'The textbook prints γxy = +461.89 and θp1 = 15°. The signs there are reversed, and the substitution check above confirms the signs used here.'],
    expected: [['εx', 'ex', 800, 'µε', .01], ['εy', 'ey', 0, 'µε', .01], ['γxy', 'g', -461.88, 'µε', .02],
      ['ε1', 'eps1', 861.88, 'µε', .02], ['ε2', 'eps2', -61.88, 'µε', .02], ['θp1', 'thP1', -15, '°', .01],
      ['σ1', 's1', 64.21, 'MPa', .02], ['σ2', 's2', 16.98, 'MPa', .02], ['σx', 'sx', 61.05, 'MPa', .02],
      ['σy', 'sy', 20.15, 'MPa', .02], ['τxy', 'txy', -11.81, 'MPa', .02]] },
  { id: 'D2', kind: 'rosette', title: 'Delta rosette, equal readings (edge case)',
    source: 'Own case. E = 200 GPa, ν = 0.3',
    inputs: { type: 'delta', e1: 300, e2: 300, e3: 300, E: 200, nu: 0.3 },
    working: [
      'All gauges read 300 µε: εx = 300;  εy = (2/3)(600) − 100 = 300;  γxy = (2/√3)(0) = 0',
      'The strain circle is a single point (R = 0), so ε1 = ε2 = 300 µε and every direction is principal',
      'σ1 = σ2 = Eε/(1−ν) = 200 × 300×10⁻³/0.7 = 85.714 MPa;  τmax = 0'],
    expected: [['εx', 'ex', 300, 'µε', .01], ['εy', 'ey', 300, 'µε', .01], ['γxy', 'g', 0, 'µε', .01],
      ['ε1', 'eps1', 300, 'µε', .01], ['ε2', 'eps2', 300, 'µε', .01], ['σ1', 's1', 85.714, 'MPa', .01],
      ['σ2', 's2', 85.714, 'MPa', .01], ['τmax', 'tmax', 0, 'MPa', .01]] }
];

function runCase(c) {
  const i = c.inputs;
  const out = c.kind === 'stress' ? stress2D(i.sx, i.sy, i.txy, i.th) : rosette(i.type, i.e1, i.e2, i.e3, i.E, i.nu);
  return c.expected.map(([label, key, exp, unit, tol]) => ({ label, exp, unit, tol, got: out[key], pass: Math.abs(out[key] - exp) <= tol }));
}
