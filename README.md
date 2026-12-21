# 2D Stress and Strain Rosette Analysis

An interactive web application for **EMT 5203 Experimental Stress Analysis**.

- **Live application:** `https://<your-username>.github.io/<repository-name>/`
- **Source code:** `https://github.com/<your-username>/<repository-name>`

The application has two calculators, each with its own validation section:

| Page | What it does |
|---|---|
| `stress.html` | Takes σx, σy, τxy and a plane angle θ. Gives principal stresses and directions, maximum in-plane shear, and the normal and shear stress on the chosen plane. Shows an interactive Mohr's circle and a rotated stress element. |
| `rosette.html` | Supports rectangular (0°, 45°, 90°) and delta (0°, 60°, 120°) strain rosettes. Takes three strains, E and ν. Gives εx, εy, γxy, principal strains and directions, and principal stresses under plane stress. Shows a strain Mohr's circle and the rosette layout. |

It is plain HTML, CSS and JavaScript with no build step and no external libraries.

## Features

- Click or drag on the Mohr's circle to choose the plane (stress page), or press **Sweep θ** to animate it.
- A probe-direction slider shows the strain in any direction on the strain circle (rosette page).
- The three gauge readings are plotted on the strain circle, so they can be seen to lie on it.
- Six validation cases are built in. Each can be loaded into its calculator with one click.
- Input checks on the rosette page (E must be positive, ν between −1 and 0.5).
- Works in light and dark mode and on narrow screens.

## Running locally

The pages load scripts from the `js` folder, so open them through a web server rather than double-clicking the files.

```
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser. Run the command from the folder that contains `index.html`.

## Project structure

```
index.html         Landing page
stress.html        2D stress analysis, equations and validation
rosette.html       Strain rosette analysis, equations and validation
css/style.css      Shared styling
js/core.js         Calculation functions (no DOM code): stress2D(), rosette(), strainAt()
js/cases.js        Validation cases and hand-calculated expected values
js/validation.js   Draws the validation tables and the "Load into calculator" buttons
```

The calculators and the validation tables use the same functions in `js/core.js`, so the validation tests the code that produces the on-screen results.

## Sign conventions

| Item | Convention |
|---|---|
| Normal stress and strain | Tension and elongation are positive |
| τxy | Positive when it acts in the **+y** direction on the **+x** face |
| Angles θ and gauge angles | Measured **counter-clockwise** from the x-axis |
| γxy | Engineering shear strain, equal to twice the tensor shear strain (γxy = 2εxy) |
| Mohr's circle axes | σ (or ε) horizontal, τ (or γ/2) vertical with **positive downward**. A rotation of 2θ on the circle is then counter-clockwise, the same sense as θ on the element |
| Circle points | X = (σx, τxy) and Y = (σy, −τxy). The same pattern is used for strain with γ/2 |
| Principal angle θp1 | Angle from the x-axis to the σ1 (or ε1) axis |

**Note on the lecturer's slides.** The Week 1 slide gives τθ = (σx − σy)/2 · sin 2θ − τ cos 2θ, which is the **negative** of the usual τx′y′ used here. The stress page uses the standard sign and has a checkbox, "Show τθ with lecturer's slide sign", which displays the slide's version. The two differ only in the sign of τθ. The normal stress, principal values and directions are the same in both.

## Assumptions

- Plane stress (σz = 0). The state of stress is the same at every point of the element.
- Homogeneous, isotropic, linear-elastic material with small strains.
- Each strain gauge measures the average normal strain along its axis at a single point. Transverse (cross) sensitivity of the gauges is neglected, as in the course notes.
- The three gauge readings are taken as exact. The application does not estimate measurement error.
- Rosette strains are entered in microstrain (µε = 10⁻⁶), E in GPa, and stresses from strains are returned in MPa.
- On the stress page, the unit selector changes the **label only**. It does not convert values, so enter all three stresses in the same unit.

## Equations

### 2D stress (stress page)

Centre and radius of the Mohr's circle:

```
C = (σx + σy) / 2
R = sqrt( ((σx − σy)/2)² + τxy² )
```

Principal stresses and directions:

```
σ1 = C + R        σ2 = C − R
tan 2θp = 2 τxy / (σx − σy)        (θp1: x-axis to the σ1 axis, θp2 = θp1 + 90°)
```

The code uses `θp1 = 0.5 · atan2(2τxy, σx − σy)`, which picks the correct quadrant.

Maximum in-plane shear stress:

```
τmax = R, acting on planes at θs = θp1 ± 45°
```

Stresses on a plane at angle θ:

```
σθ    = C + ((σx − σy)/2) cos 2θ + τxy sin 2θ
τθ    = −((σx − σy)/2) sin 2θ + τxy cos 2θ
σθ+90 = σx + σy − σθ
```

### Strain rosettes (rosette page)

Strain in direction θ (the lecture's "normal strain in any direction"):

```
εθ = εx cos²θ + εy sin²θ + γxy sinθ cosθ
   = (εx + εy)/2 + ((εx − εy)/2) cos 2θ + (γxy/2) sin 2θ
```

Rectangular rosette (gauges at 0°, 45°, 90°). Writing the equation at 0° and 90° gives εx and εy, and at 45° it gives γxy:

```
εx = ε0        εy = ε90        γxy = 2 ε45 − ε0 − ε90
```

Delta rosette (gauges at 0°, 60°, 120°). At 60° and 120°, cos²θ = 1/4, sin²θ = 3/4 and sinθ cosθ = ±√3/4:

```
ε60  = εx/4 + 3εy/4 + (√3/4) γxy
ε120 = εx/4 + 3εy/4 − (√3/4) γxy
```

Adding and subtracting these two equations gives:

```
εx = ε0
εy = (2/3)(ε60 + ε120) − ε0/3
γxy = (2/√3)(ε60 − ε120)
```

Principal strains and directions:

```
ε1,2 = (εx + εy)/2 ± (1/2) sqrt( (εx − εy)² + γxy² )
tan 2θp = γxy / (εx − εy)
γmax (in plane) = ε1 − ε2
```

Principal stresses and components for plane stress, with G = E / (2(1 + ν)):

```
σ1 = E (ε1 + ν ε2) / (1 − ν²)        σ2 = E (ε2 + ν ε1) / (1 − ν²)
σx = E (εx + ν εy) / (1 − ν²)        σy = E (εy + ν εx) / (1 − ν²)
τxy = G γxy
εz = −ν (εx + εy) / (1 − ν)
```

## Validation

The validation sections are at the bottom of `stress.html` and `rosette.html`. Every case lists its inputs, the expected values **worked out by hand**, the values computed by the application, the difference, and a pass/fail result. The tolerances (0.01 to 0.02) only cover the rounding of the hand values. A "Hand calculation" panel under each case shows the working.

| ID | Case | Inputs | Key expected results |
|---|---|---|---|
| S1 | Biaxial stress with shear (own case) | σx = 80, σy = −20, τxy = 30 MPa, θ = 30° | σ1 = 88.3095, σ2 = −28.3095, θp1 = 15.4819°, τmax = 58.3095, σθ = 80.9808, τθ = −28.3013 MPa |
| S2 | Built from principal stresses 120 and −60 at 20° (textbook Exercise 8.1) | σx = 98.944, σy = −38.944, τxy = −57.851 MPa, θ = 20° | σ1 = 120, σ2 = −60, θp1 = −20°, τmax = 90, σθ = 45.6283, τθ = −88.6327 MPa |
| S3 | Pure shear (own case) | τxy = 50 MPa, θ = 0° | σ1 = 50, σ2 = −50, θp1 = 45°, τmax = 50, σθ = 0, τθ = 50 MPa |
| R1 | Rectangular rosette, steel (textbook Problem 8.3) | 800, −100, −900 µε, E = 200 GPa, ν = 0.3 | γxy = −100 µε, ε1 = 801.47, ε2 = −901.47 µε, θp1 = −1.683°, σ1 = 116.71, σ2 = −145.28 MPa |
| D1 | Delta rosette, aluminium (textbook Problem 8.4 data) | ε0 = 800, ε60 = 0, ε120 = 400 µε, E = 68 GPa, ν = 0.33 | εy = 0, γxy = −461.88 µε, ε1 = 861.88, ε2 = −61.88 µε, θp1 = −15°, σ1 = 64.21, σ2 = 16.98 MPa |
| D2 | Delta rosette, equal readings (edge case) | 300, 300, 300 µε, E = 200 GPa, ν = 0.3 | γxy = 0, ε1 = ε2 = 300 µε, σ1 = σ2 = 85.714 MPa, τmax = 0 |

### Note on textbook Problem 8.4

The textbook prints γxy = **+461.89** µε and θp1 = **+15°** for this delta rosette. Working from the textbook's own equations:

```
0.75 εy − 0.433 γxy =  200      (gauge at 120°)
0.75 εy + 0.433 γxy = −200      (gauge at 60°)
```

Adding them gives εy = 0, and then 0.433 γxy = −200, so **γxy = −461.89 µε**. The textbook drops the minus sign at this step. Substituting back confirms it: with γxy = −461.88 the 60° gauge gives 200 + 0 − 200 = 0 and the 120° gauge gives 200 + 0 + 200 = 400, matching the readings, while +461.88 does not. The principal strains and stresses are unaffected because they depend on γxy², but the principal angle becomes **−15°**. Case D1 uses the corrected sign.


## Limitations

- Only 2D plane stress and surface strain at a point are handled. Three-dimensional stress states are not covered.
- Temperature effects, gauge transverse sensitivity and gauge misalignment are not modelled.
- The star rosette from the lecture slides is not included, as the assignment asks for rectangular and delta rosettes only.
- Redundant fourth-gauge checks (as in textbook Problems 8.5 and 8.6) are not implemented.






