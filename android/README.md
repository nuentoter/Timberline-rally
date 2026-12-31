# Timberline Rally Android 3.0.5

Landscape, offline Android WebView port. Use Android 8 or later with a current Android System WebView. No internet permission. Tap the pause icon for recovery, auto gas, sound and performance settings. Best times use WebView local storage.

Build with Python 3 and cryptography installed. Run python3 pack.py /private/path/test.pem to generate an APK. The file is created if missing. Keep the signing key outside the source tree. This archive omits the signing key, so a self-built APK will require removing the existing test app first, which clears its records.

Run python3 verify.py Timberline-Rally-3.0.5.apk for archive and signature checks. Run node check.cjs with @napi-rs/canvas installed for simulated driving and input checks. The package script emits the Activity DEX and binary manifest directly.

The assets folder is self-contained. The optional sprites.cpp exporter uses the Linux 2.0 sources plus SDL2 to render the atlas. Compile with g++ sprites.cpp -l:libSDL2-2.0.so.0 -o sprites and pipe ./sprites into convert -size 960x4032 -depth 8 bgra:- assets/models.png. Barlow Condensed font license is in assets/OFL.txt.

## Handling test build

Steering defaults to progressive left and right buttons. Tap to trim, hold to turn more, or slide between them. Gas and brake default to full pressure across each pedal. Pause and select Touch Controls for steering sensitivity, a slider, or vertical analog pedals. Use the E-brake briefly to loosen the rear. Shift with + and − in sequential mode. Traction and stability control are enabled by default. The gear selector and aids are in Driving Setup after selecting a car. The previous version's records remain in their own storage key.

The 120 Hz model uses four tire contacts with a common sprung body. See the 3.0.5 notes for current parameters and limitations.

The authored plans in assets/game.js specify approach distances, signed corner grades, lengths and exit severity. Positive values mean right. HP indicates a hairpin. The mini-map integrates upcoming curvature for up to 160 m. Surface transitions and changing width affect both rendering and grip. The guide uses estimated apex speeds, not braking instructions.

Run node pilot.cjs to exercise all nine combinations with a simulated driver. The pilot lives outside the APK. Run node check.cjs for regression checks. These are simulated canvas and physics checks, not on-device tests.

2.2 uses a 672 × 378 racing canvas in light mode by default. Full graphics uses 960 × 540. Existing simulation times are retained. The render loop batches road outlines, samples the terrain on a fixed grid, and updates vehicle state up to each touch event before applying an input change. Run node bench.cjs for the local Canvas test. This test uses the Node canvas backend and does not predict device FPS.

## 2.3 changes

Select Gymkhana on the main menu, pick any car, then choose Free Drive. The town is 260 by 232 metres. There is no course, timer, forced spin recovery, damage or scoring. Auto gas stays off here. Stop before switching between reverse and drive. Use GAS to move in either gear. The pause screen has a north-up camera option, a respawn button and a full reset that restores knocked-over cones. Collision shapes are approximations. Reverse uses a low-speed kinematic model.

At moderate speed, normal steering buttons now reach full lock in 150 ms. The front axle reserves more grip for turning with traction control on. The slider shares the quicker steering rack. Run node turn.cjs to measure a full-throttle right turn from 16 m/s in third gear. Columns show zero-based stage and car, heading change in degrees after 100, 250, 500 and 800 ms, and final speed in m/s.

## 2.3.1 performance update

Light mode starts at 672×378. After two slow one-second windows it drops to 528×297 and returns after ten smooth windows. Full mode stays at 960×540. Pause to check the rendering scale and 95th-percentile frame interval. Driving simulation stays at 120 Hz.

The renderer skips offscreen scenery, trims transparent sprite regions, reuses skid paths and loads pre-rendered town maps. The original town painter remains available as a fallback. Run node check.cjs to check collision parity and resolution changes. Run node profile.cjs with an optional path to a previous game.js to compare scenes. Columns show quality, stage index (3 is Gymkhana), average counted drawing calls, median and 95th-percentile milliseconds including pixel readback. The Node canvas test measures local rendering costs only.

## 2.3.2
Live FPS appears above the speedometer by default. The first reading takes one second. Toggle it in Pause. Pause also shows P95 frame interval and rendering scale.

## 2.4.0
Faster steering rack, quicker countersteer, shorter shifts and sharper pedals. A damped pitch model changes axle loads, and lateral load transfer reduces tire capacity during cornering. The Lynx changes torque distribution with axle loads. Assisted driving limits power when the rear starts to slide. Raw mode disables this intervention.

Run node response.cjs for isolated tarmac tests (no scenery collisions). Columns are car, seconds to 60 and 100 km/h from rest, minimum front weight fraction on launch, front fraction after 100 ms braking from 20 m/s, time to full steering input in seconds, yaw rate at 300 ms in rad/s and seconds to reverse yaw after countersteering. Run node pilot.cjs for all nine automated stage runs.

## 2.4.1
Gentle, Normal and Quick change the ramp on buttons and sensitivity near slider center. All retain the same maximum travel at moderate speed. Assisted release damping works for both inputs. Raw mode removes that damping, brake priority and trail braking assistance. Slide between pedals or steer buttons without losing input in the gaps. The analog pedals reach zero at the bottom.

Run node feel.cjs with an optional earlier game.js path to compare steering at the start of each stage. Each row shows stage, car and four groups of heading at release (degrees), heading after 300 ms and yaw rate then (degrees per second). The tests use full gas at initial speeds of 33, 20, 16 and 12 m/s with holds of 50, 100, 300 and 500 ms respectively.

## 2.5.0
Revised menus, garage and race HUD. The stage briefing lists terrain and warnings appear under the stage clock up to 115 m ahead. Jump chevrons mark raised crests. Approach straight, since airborne tires cannot steer or brake until touchdown. The single-body vertical model approximates flight relative to the underlying hill grade. Bumps vary tire load and ruts apply a lateral force near the grooves. Gymkhana remains flat. Run node terrain.cjs for slow and fast approaches with all cars and node pilot.cjs for full stage checks.

## 2.5.1
Speed defaults to MPH. Change it under Pause > Touch Controls > Speed. Distances remain in metres. In Gymkhana, hold full steering and gas from a stop for a tight sliding circle. Release both to unwind. Full lock and high throttle at low speeds enable a Gymkhana-specific grip adjustment, including in Raw mode. Try North Up in Pause to see rotation against a fixed background. Run node donut.cjs for unit preference checks and 36 rotation, sideslip and release tests.

## 2.6.0
From low speed in Gymkhana hold GAS and full steering together. North Up in Pause makes the rotation easier to see. For a moving drift turn in, tap E-BRAKE, return to GAS and pulse opposite steering. Ease off to end the slide. Gymkhana awards chains for continuous slip and rotation. Straighten for 0.85 seconds to save the best chain per car. Wall impacts drop unbanked points. Rally remains timed.

The assisted sliding model blends the axle model with grip-limited acceleration along and across the travel direction and a steering-dependent slip target. The slide assist operates even when ordinary stability control is disabled. Excess wheel speed and tire audio are approximations. Run node dynamics.cjs to measure steady-state speed, yaw rate, engine RPM and slip ranges after 3 seconds. Run node donut.cjs for 36 maneuvers, node slide.cjs for countersteer, drift and scoring checks, and node pilot.cjs for full-stage checks.

## 2.7.0
Tap an arrow to nudge, hold to build lock, or slide horizontally to adjust. A touch directly on the lower steering bar sets proportional input immediately. Release to recenter. Tap or hold GAS for full power. Touch anywhere on the gauge or slide vertically to set proportional throttle. Release to coast. With Auto Gas on, the GAS target reads COAST and releasing restores automatic throttle. The gauge still accepts manual input. Pause > Touch Controls retains response, brake and speed unit settings. Run node check.cjs for two-thumb checks and a sample HUD render.

## 3.0.0 — County Drive

Select County Drive from the main menu. Use the lower left button to cycle cars. The board in each town offers free roam, a local delivery, two out-of-town deliveries, and a getaway. Local jobs pay $245, county hauls pay $900–$1,150 and getaways pay $680 before impact deductions. Cash is a career tally. Location, selected county car, wallet and successful job count are saved. Active runs are not saved after quitting.

Follow the arrow to a yellow ring and brake to load. The clock starts when you stop. Drive through the specified exit on a county haul, then complete the connecting rally road and stop at the destination. Free roam has two marked exits. North follows Alder Falls → Copper Harbor → Frost Hollow → Alder Falls. South runs the reverse direction. Crossing a gate loads a separate stage and the finish loads the next town. Racing records are separate.

Getaways start with a four-second head start. Drive through the two marked gates in order and get to the hideout in 75 seconds. A patrol follows your driven path and catches you at close range. Job Info pauses a town job. Abandoning or losing a job pays nothing.

Run node county.cjs for state transitions, markers, payments, failures and map restoration. Run node travel.cjs for eighteen automated road drives with simulated pickup and drop-off. Run node escape.cjs for a complete Alder Falls getaway with steering, throttle and brakes.

## 3.0.2 — Handling recorder

This sideload build continues from Android 3.0.0. Open DEV on the main or pause screen. Start Recording captures driving only, at 120 simulation ticks per second. Flag a problem and pause promptly. Open DEV and Save 30 S or Save All, then choose Downloads. Saving stops recording. Keep the app open until the file is saved. Only the last 14,400 simulation ticks are kept in memory, along with up to 48,000 input and game events and 30,000 frame intervals. Clear removes the in-memory log. Exported files remain where you saved them.

Open Timberline-Replay.html in a desktop browser and choose the TXT or older JSON. Use the flag selector, timeline and speed controls to review the maneuver. This reconstructs vehicle pose and controls. It does not record audio, video, other apps, location or identity. The control comparison is descriptive. Opposite steering and yaw may be normal during countersteering. Force fields are model estimates before the slide blend. Timing includes irregular display intervals while simulated time excludes pauses and limits long gaps. The viewer omits chase traffic, actual tire trails and some HUD information.

Run node recorder.cjs for synthetic capture, flags, exports and rollover. Build the portable viewer with python3 viewer.py. Run node watch.cjs /path/to/report.json for a local rendering smoke test. The Android host adds one annotated document export method, dispatches the system create-document action on the UI thread and writes only the file selected by the user.

## 3.0.3 — Verified text exports
DEV > Save 30 S exports up to 3,600 ticks. Save All exports the entire available buffer, up to 14,400 ticks. The TXT begins with an overview at five samples per second followed by the full replay JSON. Android reopens the saved document and compares every byte before reporting success. If verification fails try a new name in local Downloads. Copy Summary allows direct pasting of the 30-second overview without file upload. It omits high-rate detail. The in-memory recorder cannot survive app updates or process death. Open the included replay viewer for either TXT or older JSON reports.

## 3.0.4 — Sustained cornering
With stability assistance enabled on rally stages and connecting roads, sustained large steering inputs progressively reserve more tire grip for cornering and increase yaw damping. The correction depends on speed, tire loads, sideslip and steering. It fades during intentional slides. Gymkhana, town driving and raw handling retain the previous behavior. Compare on Copper Pass in the Lynx RS with traction and stability enabled. Use DEV > Save 30 S for comparable traces.

For the specific Copper Pass 3.0.3 regression capture, run node repeat.cjs assets/game.js /path/to/Timberline-Handling.txt. This optional test requires the original private capture, which is excluded. The 9, 18 and 22 second windows initialize from recorded state. The final run starts at tick zero. Each feeds pre-assistance commands at 120 Hz and recalculates neutral steering assistance. Lines diverge when the vehicle speed or heading changes. The test is an open-loop comparison, not a prediction of human driving.

## 3.0.5 — Tires and suspension

The Finch uses 1030 kg, 62% static front weight, 0.51 m CG height and a 2.44 m wheelbase. The Lynx uses 1285 kg, 55%, 0.49 m and 2.56 m. The Moose uses 1400 kg, 51%, 0.52 m and 2.72 m. These are estimates for fictional vehicles. Longitudinal CG distance behind the front axle equals wheelbase times rear weight fraction. Lateral CG is centered.

Each tire has a vertical load, rolling velocity, slip response and combined braking/drive and cornering limit. Friction varies with normal load. Heave, roll and pitch use spring and damper reactions with separate front and rear roll stiffness. The four contacts share ground elevation input. Wheel rotation and differentials are approximated. Intentional powerslides still blend into a separate assisted model. Reverse uses simplified motion.

Run node suspension.cjs to check load conservation, steady-state transfer, settling, airborne unloading, combined grip and slide detection. DEV records loads in newtons, sprung body angles in radians and heave in meters. Slide time includes grounded motion above 4 m/s with sideslip above 0.116 radians plus deliberate grounded powerslides. The replay comparison also accepts the private 3.0.4 Copper Pass recording with windows at 15 and 21 seconds. New suspension states start at rest in isolated windows.
