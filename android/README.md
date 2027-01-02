# Timberline Rally Android 3.7.0

Landscape, offline Android WebView port. Use Android 8 or later with a current Android System WebView. The native updater contacts GitHub on demand. Gameplay and the WebView remain offline. Tap the pause icon for recovery, auto gas, sound and performance settings. Best times use WebView local storage.

Build with Python 3 and cryptography installed. Run python3 pack.py /private/path/test.pem to generate an APK. The file is created if missing. Keep the signing key outside the source tree. This archive omits the signing key, so a self-built APK will require removing the existing test app first, which clears its records.

Run python3 verify.py Timberline-Rally-3.7.0.apk for archive and signature checks. Run node check.cjs with @napi-rs/canvas installed for simulated driving and input checks. The package script uses the included classes.dex and emits the binary manifest.

Run `sh build-models.sh` with g++ and ImageMagick to regenerate the packed vehicle and scenery atlas. The Barlow Condensed font license is in assets/OFL.txt.

## Handling test build

Steering defaults to progressive left and right buttons. Tap to trim, hold to turn more, or slide between them. Gas and brake default to full pressure across each pedal. Pause and select Touch Controls for steering sensitivity, a slider, or analog braking. Use the E-brake briefly to loosen the rear. Shift with + and − in sequential mode. Traction and stability control are enabled by default. The gear selector and aids are in Driving Setup after selecting a car. The previous version's records remain in their own storage key.

The 120 Hz model uses four tire contacts with a common sprung body. See the 3.0.5 notes for current parameters and limitations.

The authored plans in assets/game.js specify approach distances, signed corner grades, lengths and exit severity. Positive values mean right. HP indicates a hairpin. The mini-map integrates upcoming curvature for up to 160 m. Surface transitions and changing width affect both rendering and grip. The guide uses estimated apex speeds, not braking instructions.

Run node pilot.cjs to exercise all nine combinations with a simulated driver. The pilot lives outside the APK. Run node check.cjs for regression checks. These are simulated canvas and physics checks, not on-device tests.

2.2 uses a 672 × 378 racing canvas in light mode by default. Full graphics uses 960 × 540. Existing simulation times are retained. The render loop batches road outlines, samples the terrain on a fixed grid, and updates vehicle state up to each touch event before applying an input change. Run node bench.cjs for the local Canvas test. This test uses the Node canvas backend and does not predict device FPS.

## 2.3 changes

Select Gymkhana on the main menu, pick any car, then choose Free Drive. The town is 260 by 232 metres. There is no course, timer, forced spin recovery, damage or scoring. Auto gas stays off here. Select reverse or drive while moving. The car brakes through the transition. Use GAS to move in either gear. The pause screen has Driving Setup, a respawn button and a full reset that restores knocked-over cones. Collision shapes are approximations. Reverse uses a kinematic model.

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
Gentle, Normal and Quick change the ramp on buttons and sensitivity near slider center. All retain the same maximum travel at moderate speed. Assisted release damping works for both inputs. Raw mode removes that damping and trail braking assistance. Slide left on GAS to add brake independently.

Run node feel.cjs with an optional earlier game.js path to compare steering at the start of each stage. Each row shows stage, car and four groups of heading at release (degrees), heading after 300 ms and yaw rate then (degrees per second). The tests use full gas at initial speeds of 33, 20, 16 and 12 m/s with holds of 50, 100, 300 and 500 ms respectively.

## 2.5.0
Revised menus, garage and race HUD. The stage briefing lists terrain and warnings appear under the stage clock up to 115 m ahead. Jump chevrons mark raised crests. Approach straight, since airborne tires cannot steer or brake until touchdown. The single-body vertical model approximates flight relative to the underlying hill grade. Bumps vary tire load and ruts apply a lateral force near the grooves. Gymkhana remains flat. Run node terrain.cjs for slow and fast approaches with all cars and node pilot.cjs for full stage checks.

## 2.5.1
Speed defaults to MPH. Change it under Pause > Touch Controls > Speed. Distances remain in metres. In Gymkhana, hold full steering and gas from a stop for a tight sliding circle. Release both to unwind. Full lock and high throttle at low speeds enable a Gymkhana-specific grip adjustment, including in Raw mode. Try North Up in Pause to see rotation against a fixed background. Run node donut.cjs for unit preference checks and 36 rotation, sideslip and release tests.

## 2.6.0
From low speed in Gymkhana hold GAS and full steering together. North Up in Pause makes the rotation easier to see. For a moving drift turn in, tap E-BRAKE, return to GAS and pulse opposite steering. Ease off to end the slide. Gymkhana awards chains for continuous slip and rotation. Straighten for 0.85 seconds to save the best chain per car. Wall impacts drop unbanked points. Rally remains timed.

Full-lock launches retain steering and yaw damping aids in both control modes. Run node dynamics.cjs to measure steady-state speed, yaw rate, engine RPM and slip ranges after 8 seconds. Run node donut.cjs for 36 maneuvers, node slide.cjs for countersteer, drift and scoring checks, and node pilot.cjs for full-stage checks.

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

## 3.0.6 — Report export and countersteering

On Android 10 and later, SAVE 30 S and SAVE ALL try a private pending Downloads entry first. The bridge compares the entire file with the original bytes before publishing it. Look in Downloads for the newest Timberline-Handling TXT. The picker is the fallback for older devices or failed direct saves. Copy Summary still works independently. Recording is in memory only. Updating or closing the app can discard an unsaved recording.

The former synthetic DEX export test was retired with the old host. Run node recorder.cjs for export routing. These tests do not exercise an actual Android storage provider. Run node reversal.cjs for a synthetic high-speed countersteer test in both directions. The assisted model now responds to excessive sideslip and rotation after short steering inputs, even before sustained steering assistance activates. Raw mode remains unchanged.

## 3.0.7 — Maintenance and vehicle audit

The Android runtime now precomputes chassis coefficients, reuses trigonometry and skips distant off-screen skid marks. Direction changes clear transmission delay, steering history and tire slip. Holding the brake at rest prevents steering forces from moving a parked vehicle. Town starts clear old stage counters. Invalid saved control presets and town indices fall back to defaults.

The 30-second exporter walks only the requested window. The replay viewer accepts both previous and current field sets and displays body angles and individual tire loads where available. Run python3 viewer.py to regenerate it. Run node watch.cjs with the path to your own report.

Checks performed locally with Node and @napi-rs/canvas
- node audit.cjs exercised 72,000 randomized steps and parked and reverse cases in all cars.
- node pilot.cjs and node travel.cjs completed nine stage and eighteen county simulations without collisions or spins.
- check, response, suspension, dynamics, reversal, donut, slide, terrain, recorder, county, escape, feel and turn scripts completed. Python export_test.py simulated seven provider outcomes.
- node measure.cjs measures the median of nine synthetic 30-second report preparations from a full two-minute buffer. On the development host 3.0.6 took 205.74 ms and 3.0.7 took 8.55 ms. This excludes text serialization and Android file access.
- Android device testing, real provider verification and device FPS are outstanding. Linux sources and the optional sprite exporter received syntax checks only.


## 3.1.0 — Pine Ridge Valley

Use Pine Ridge Valley / Drive on the title screen for immediate free roam. Tap the minimap to view the whole area or zoom to your car. In free roam tap a road on the map to mark a reachable waypoint. Tap Back to resume. The route line follows road geometry and the distance display is straight-line distance. Use Jobs to accept missions. The north gate on Main and south gate on State connect to the existing rally stages. Gymkhana retains the practice course.

Read geo/README.md for source links, ODbL attribution, projection and limitations. The road network comes directly from Census geometry. Microsoft building outlines have separate attribution. The 96 m tiles use a 16-tile cache. Stationary throttle donuts in the practice area keep the original assist. County driving uses the handbrake to initiate deliberate slides.

Run node valleytest.cjs for centerline, navigation, cache and gate checks. Run node escape.cjs to drive a delivery and an escape in all three vehicles. Run node geo/atlas-test.cjs to exercise street search. Run python3 viewer.py for the companion viewer. Testing used simulated control inputs and a desktop canvas implementation. Android device frame rate and handling remain to be tested.

## 3.1.1 — Android launch recovery

Rally.java replaces the manually assembled launcher. The compiled classes.dex is included. To recompile use Java 21 and set TOOLS to a directory containing ecj.jar (Eclipse ECJ 3.38.0), api30.jar (Android SDK platform 30 android.jar) and r8.jar (8.3.37). Run sh compile.sh then python3 pack.py /private/path/test.pem. The package builder separates the Valley arrays from the startup script. Desktop source tests and viewer.py use the combined game.js.

Extract the built APK to a temporary directory. Run CHROME=/path/to/chromium node launch-test.cjs /temporary/directory/assets/index.html with Playwright installed. This checks the packaged assets using Chromium, including first frame, deferred map entry and restored local storage. It does not run Android native code. Native WebView recovery, storage and performance still need phone tests.

On startup failure the recovery panel offers compatibility mode (software WebView rendering, light graphics and audio muted), retry and copy error. If a launch terminates while starting, reopen to reach recovery. Successful compatibility mode persists. An abrupt native crash before the activity starts may bypass this panel.

## 3.1.2 — Wheel speeds and handbrake

Forward driving now integrates four tire tread speeds in m/s. Rear handbrake torque can stop each rear wheel independently. Locked tire friction opposes motion at that contact. The previous steering-based slide angle target has been removed. Reverse still uses a simplified model.

Hold full steering and gas from low speed on clear ground in town or practice. Finch uses assisted rear brake drag to pivot, Lynx biases torque rearward, and Moose drives the rear wheels. For a moving slide, turn and tap the handbrake, then release and unwind steering. Surface, approach speed and duration affect rotation.

Dev reports now include treadFL, treadFR, treadRL and treadRR. The copied summary includes handbrake percentage. Generate the standalone viewer with python3 viewer.py. The viewer accepts the preceding report layouts too.

Run node recovery.cjs for 0.20 and 0.33 second handbrake applications at 14 m/s, then countersteering and release. Run node valleyspin.cjs for sustained rotation on the county map. For approximate input replay of a Lynx county report run node replaycounty.cjs assets/game.js report.txt [startTick]. The optional starting tick seeds vehicle state from a recording. Unlogged state is initialized from defaults. A different trajectory can lead to collisions when old inputs are replayed.

## 3.1.3 — High-speed slide recovery

Steering travel now depends on total ground speed. At 6 to 13 m/s lateral velocity, the contact model progressively blends into sliding friction along the relative velocity at each wheel. Additional rotational damping and reduced stability feedback limit rebound. Chassis inertia values are unchanged. Corrected load transfer when the body moves backwards during a spin.

Run node skid.cjs to check both directions across three cars with stability control on and off. Run node snap.cjs assets/game.js /path/to/the-recording.txt --verify with the original 23.09 second 3.1.2 Lynx report. The test restores state at 10.8 seconds and replays recorded axes and pedals through 16.11 seconds. Suspension and individual lateral forces are approximated. The private recording is excluded.

## 3.1.4 — Combined pedals and direction changes

Tap GAS and slide left about one button width to add full service brake. Slide right to release brake. Use the vertical gauge for partial throttle. The upper BRAKE area works by itself, with horizontal travel in Analog mode. E-BRAKE now occupies the lower button and catches the rear tires earlier. The initial contact determines which pedal owns a drag.

For a brake stand in Drive, hold both pedals above 88% at walking speed or slower. The launch assist holds the chassis while spinning the front tires on Finch or rear tires on Moose and Lynx. The AWD Lynx simulates an open front coupling during this maneuver. This is a gameplay assist, including in raw mode.

In towns tap the gear selector while moving to brake automatically into the other direction. Keep GAS held to launch or tap the selector again while the change is pending to cancel. Reverse tops out at 15 m/s.

Run node pedals.cjs for pedal overlap, burnout, launch, gear selection and rear lock. Run node ebrake.cjs assets/game.js /path/to/recording.txt --verify with the original 28.57 second Lynx report. Private recordings and signing keys are excluded.

## 3.1.5 — In-game updates for GitHub builds

Select Updates on the main menu to check GitHub. Download a newer build, then tap Install Update. If Android asks for install access, return to the game after granting it and tap Install Update again. The installer requires confirmation. Version 3.1.4 and earlier need a manual upgrade first.

Only the native updater uses the Internet. The game WebView blocks network access. Checks use the public main branch update.json and a versioned APK from the same repository. A failed check does not block the game. Before opening the installer, the updater checks SHA-256, package ID, version code, version name and the signing certificate against the installed app. A build signed with another key cannot accept these updates.

For each release, bump CODE and VERSION in pack.py, refresh the version text in Rally.java and assets/game.js, recompile with compile.sh and pack with the original external key. Publish the generated update.json at repository root in the same commit as both APKs. Verify their hashes. Run node updates.cjs with the extracted index.html path and CHROME set to the browser executable for a simulated bridge test. Also test a real upgrade on Android before distribution. Use a separate distribution build for Google Play.

## 3.1.6 — Handbrake rotation

The rear brake torque request doubles from 19 to 38 in the mass-normalized wheel solver. Locked tires still obey surface grip. During a rear lock at moderate speed, damping eases so axle forces can rotate the car. The high-speed damping stays in place. The simplified reverse model doubles the handbrake deceleration term.

The town camera follows the travel vector during a slide and blends back to the body heading after release. The vehicle is drawn at its actual heading relative to the camera. The minimap remains north-up. Run node rotation.cjs for mirrored handbrake turns and straight-line stops. Run node recovery.cjs for release and countersteering.

## 3.1.7 — Handbrake turns and angled town camera

In Gymkhana, enter at 17 m/s (38 mph), lift the throttle and hold full steering and E-BRAKE for 1.25 seconds. Release both to settle the car. Rotation depends on approach speed, surface, wheel load, steering and hold duration. The solver lets the tires slide more under a loaded rear lock and eases steering when the car rolls backward. High-speed stabilization remains active. Rally stages retain their spin recovery rules.

From 3.2.0 the chase view replaces all three legacy angles. Raised buildings use extruded map footprints with estimated heights and illustrative facades. Nearby geometry is cached and culled. Ground collisions use the same map polygons.

Run node rotation.cjs for left and right turns across the three cars, with the handbrake held or released. Run node valleytest.cjs for navigation, camera consistency and building visibility.

## 3.1.8 — Power out of handbrake turns

With traction and stability on, release the handbrake and feed in throttle. A two-second recovery window lets applied throttle redirect sliding momentum toward the vehicle heading. It fades with slip and time, and it does not add speed through the direction correction. It also uses remaining tire grip to arrest backward roll after a pivot. This is an optional driving assist. Raw handling keeps unassisted slides. The GAS pad now requires 36 horizontal design units of left travel before adding brake. Full brake remains at 97 units.

Run node pickup.cjs for a reconstruction of the 114 mph turn, both directions and all cars on uniform pavement without barriers. The test approximates steering and pedal timing from the 5 Hz overview. It checks sideslip after one second of throttle and tests forward acceleration after a 38 mph pivot. Run node pedals.cjs for small thumb movements, intentional brake overlap and burnouts.

## 3.1.9 — High-speed turns

Above 24 m/s, small steering inputs gain sensitivity and the tire response approaches saturation more gradually. Assisted handling progressively eases excessive front lock, limits driven tire demand under sustained steering and shifts some Lynx torque rearward. The stability controller intervenes earlier to limit initial yaw overshoot, then reduces its sideslip correction during controlled cornering. Engine braking increases for the Finch and Lynx on lift and eases for the rear-driven Moose. Handbrake recovery still takes precedence.

Town collisions preserve tangential motion when the nose points away from the slide. DEV summaries include impact times, categories and speeds before and after contact. A direct wall hit can still remove most of the speed.

Run node highway.cjs for a 101 mph turn and throttle lift on uniform pavement, mirrored for all three vehicles. This reconstruction uses approximate inputs from a 5 Hz overview without scenery. A separate synthetic wall test checks that a 94 mph approach with 37 mph along the wall retains that tangential speed in either direction.

## 3.2.0 — Shared driving camera and stress results

Time Trial, county roads, towns and Gymkhana use the same perspective. Pitch changes from about 42.5° to 47.5°. The car is 21% smaller on screen and the ground scale at its center changes from 28 to 22 pixels per metre at full resolution. The car moves up the screen in reverse. Town buildings project separately over the ground. Old camera preferences are ignored. Vehicle dynamics and stage data are unchanged.

All 24 Node suites passed. The packaged app assets also passed Chromium launch checks for normal, restored and compatibility startup, map navigation and a simulated update bridge. These tests do not measure physical phone performance.

- pilot.cjs and travel.cjs completed 9 time trials and 18 connecting roads without impacts or spins. The controller places the vehicle at pickup, gates and drop-off, so this tests the road portions of deliveries. The Lynx was fastest on every stage. The Finch reached 2.84 m off center on Frost Lake, compared with 1.45 m for the Lynx and 1.58 m for the Moose. Try a small increase in Finch steering damping during fast transitions and compare the same runs before changing grip.
- audit.cjs ran 72,000 randomized steps across three cars with assists on and off. donut.cjs passed 36 donut trials. rotation.cjs produced 179–182° turns with the handbrake held at entry from 17 m/s, in both directions.
- highway.cjs ramped to full steering at 101 mph on dry pavement. The Moose reached 14.6° front slip, close to the 15° test threshold. The Lynx reached 10.1° and Finch 9.4°. Test a gentler final portion of the Moose steering curve at high speed while preserving low-speed lock.
- terrain.cjs exercised 23 features at two speeds with all cars. The eight jumps launched and landed at 35 m/s and stayed grounded at 10 m/s.

### Drawing benchmark

Run `node stress.cjs assets/game.js` from android with @napi-rs/canvas installed. Each scene and quality setting runs in its own process to bound native cache memory. Each row measures 96 frames across all three cars after warmup, with a synchronous pixel readback. Roads sample positions across the stage. Towns rotate around spawn and include reverse. This measures CPU canvas drawing, excluding physics, Android compositing and touch input. Timings vary with host load.


| Mode | Scene | 3.1.9 median ms | 3.2.0 median ms | 3.2.0 p95 ms | 3.2.0 over 16.67 ms / 96 |
|---|---|---:|---:|---:|---:|
| Full | Cedar Run | 18.18 | 23.65 | 67.64 | 89 |
| Full | Copper Pass | 18.76 | 22.37 | 32.20 | 85 |
| Full | Frost Lake | 19.03 | 19.75 | 34.29 | 69 |
| Full | Gymkhana | 33.62 | 15.12 | 58.92 | 40 |
| Full | Pine Ridge Valley | 23.68 | 22.79 | 81.04 | 83 |
| Full | Copper Harbor | 15.07 | 16.70 | 53.40 | 50 |
| Full | Frost Hollow | 16.31 | 16.04 | 35.65 | 39 |
| Light | Cedar Run | 5.64 | 7.08 | 14.11 | 3 |
| Light | Copper Pass | 6.24 | 5.91 | 9.08 | 1 |
| Light | Frost Lake | 9.20 | 8.12 | 16.37 | 3 |
| Light | Gymkhana | 16.13 | 8.91 | 40.89 | 14 |
| Light | Pine Ridge Valley | 19.51 | 15.86 | 32.51 | 43 |
| Light | Copper Harbor | 14.45 | 9.61 | 31.79 | 9 |
| Light | Frost Hollow | 12.70 | 8.82 | 42.59 | 8 |

Prioritize Pine Ridge Valley. Try caching a stitched local road texture, redrawing only when crossing its margin, then compare the same camera sweeps. Profile on Android before changing the default quality. Keep a separate long continuous WebView test for memory growth. The initial all-scenes Node run hit a process limit, so the isolated benchmark cannot establish long-session stability.

## 3.2.1 — More road in view

The chase camera is 20% farther back in every driving mode, with the same pitch, vehicle handling and controls as 3.2.0. The wider town view keeps the same ground buffer dimensions. Checked stage and town renders and passed check, valleytest, rotation, highway, terrain and pilot, including all nine stage and vehicle combinations.

## 3.2.2 — Shorter e-brake slides

Once the rear wheels lock on the ground, extra drag acts opposite the velocity vector and stops on release. High steering input adds pivot torque as speed drops. Reverse has stronger braking too. The regular brakes, off-brake steering and 3.2.1 camera remain unchanged.

Run `node stopping.cjs` for 24 simulated straight and turning stops across all three cars. Each test integrates path length on level tarmac down to 0.15 m/s. Recorded 3.2.1 baselines use identical inputs. At 17 m/s (38 mph), the Lynx straight stop changed from 30.6 m in 3.70 seconds to 15.4 m in 1.86 seconds. At full lock it changed from 18.8 m to 9.9 m. The rotation test now expects a completed 180 by 1.25 seconds. The high-speed pickup test checks acceleration from the new lower release speed and alignment one second after release.

## 3.2.3 — Compact driving HUD

Speed, gear and revs sit below the car. Pace notes sit to the right of the road, with the clock and route preview on the left. The town minimap still opens the full Pine Ridge Valley map. The steering rail, pedals and action buttons use smaller translucent graphics with their original touch zones. Physics and camera settings are unchanged.

For a coverage comparison, draw the HUD using the Lynx on Cedar Run at 188, 410 and 980 m, with FPS enabled, automatic transmission, 21 m/s, idle controls and full resolution. Use a transparent canvas with the world pass disabled and count pixels with nonzero alpha. The HUD occupied 16.3–17.5% across these three samples, compared with 35.2–37.1% on 3.2.2. This includes translucent pixels.

## 3.2.4 — Street vehicles and longer sight lines

The chase camera moves from 1.2 to 1.5 times the original distance. Pitch drops from 47.45 to 40 degrees. Road sampling covers more ground ahead and behind, and town visibility uses the projected far corners. Ground texture density has been reduced to limit the extra buffer cost. Device performance remains to be measured.

The Android launcher now says Timberline. The package, update filenames and signing identity are unchanged. The original three models have street paint and trim with no racing numbers or wings. Competition modes remain playable. The 22 additional vehicles in the [garage plan](../docs/garage.md) are proposed. No handling changes in this build.

## 3.3.0 — Eight playable vehicles

Use the arrows above the garage to browse three pages. Tap a vehicle to save your selection across modes. In County Drive tap the car name on the job board. Pine Ridge Valley quick drive uses the saved selection. Records use the same pages and keep the original three IDs.

Each profile includes chassis, wheel, suspension, drivetrain, steering and engine sound settings. The Rockhopper has a fixed 50/50 split. The Birch uses variable AWD. The eight vehicles share one 1920 × 2040 sheet with 31 angles each and 12 scenery sprites. Its decoded RGBA size is 14.94 MiB, close to the previous 14.77 MiB. A streaming solution, variable cargo weight, body-specific collisions and low range remain future work.

Run `node fleet.cjs` to exercise touch selection, persistence writes, records and the flat-road test without scenery. The handbrake test starts at 17 m/s with full right lock. Timings are simulated seconds with automatic shifting.

| Vehicle | 0–60 mph | Slide distance | Final rotation |
|---|---:|---:|---:|
| Finch | 5.14 | 9.4 m | 179° |
| Lynx | 3.22 | 9.9 m | 179° |
| Moose | 4.57 | 10.1 m | 181° |
| Pip | 7.79 | 9.4 m | 179° |
| Aster | 6.57 | 9.8 m | 183° |
| Birch | 5.80 | 10.6 m | 181° |
| Marten | 6.24 | 11.6 m | 182° |
| Rockhopper | 6.28 | 10.4 m | 178° |

All 26 automated suites passed. The automated driver completed 24 stage runs and 48 connecting road runs without impacts or spins. Town pickup and drop-off positions are simulated. The randomized audit ran 192,000 steps. No physical device performance measurement was made. The APK verifier now checks each 1 MiB chunk for larger packages.

## 3.3.1 — Rolling corrections and handbrake exits

With stability enabled, front-drive cars initiate donuts below 8.5 m/s with aligned steering and no pending handbrake recovery. A countersteer cancels the rear brake assist. The existing 12 m/s limit remains for sustaining the maneuver. For all eight vehicles, assisted throttle pickup now considers sideways velocity during rollback and damps rotation back toward the old heading. Raw mode and held handbrake strength are unchanged.

Run `node countersteer.cjs` to test rolling corrections in both directions on the three front-drive cars and powered exits from a sideways rollback on all eight. These are synthetic inputs. The 26 existing suites also passed.

## 3.4.0 — Commuters and families

The garage now contains 13 cars. Existing IDs, records and camera settings carry over. Drive the Swiftwater GT from page 3, the Regent 6, Oriole Hybrid and Hearth XL from page 4, and the Loft E from page 5. The Loft ignores sequential shifting without changing the saved preference for other vehicles. Its single-speed motor produces constant launch torque before reaching the power limit. Lift braking is stronger than in the hybrid. Regeneration is modeled as deceleration only. Battery range and fuel use are outside this release.

The sprite exporter now stores one forward pose and 15 angled poses per model. The renderer mirrors these to give 31 headings. The decoded RGBA atlas falls from 14.94 MiB to 12.30 MiB. Rebuild with `sh build-models.sh`. Mirroring also flips small asymmetric details.

| Model | 0–60 mph | 38 mph handbrake path | Final rotation |
|---|---:|---:|---:|
| Swiftwater GT | 3.89 s | 9.7 m | 179° |
| Regent 6 | 5.23 s | 10.8 m | 181° |
| Oriole Hybrid | 6.88 s | 10.0 m | 184° |
| Hearth XL | 6.64 s | 10.6 m | 183° |
| Loft E | 5.29 s | 10.2 m | 179° |

Run `node fleet.cjs` for garage, acceleration, turning and lift tests. From 20 m/s, the first second off throttle removed an additional 0.70 m/s for the Oriole and 2.14 m/s for the Loft relative to identical runs with regeneration disabled. The 27 suites passed, including 39 stage runs, 78 connecting road runs and 312,000 randomized steps. Town pickup and drop-off coordinates are supplied by the test. Physical device performance remains unmeasured.

## 3.5.0 • Work and utility

Run `node fleet.cjs` to exercise all 19 garage selections, launches and handbrake stops. Run `node utility.cjs` to check front and rear dock contact, mirrored turns and 38 mph handbrake pivots for the six new vehicles. Both tests accept a path to the extracted APK game.js. The atlas now uses 102 px cells to keep its height below 2048 px.

## 3.6.0 • Performance

Run `node fleet.cjs` for all 25 garage selections, launches, handbrake stops and electric motor checks. Run `node pilot.cjs` for 75 stage runs and `node travel.cjs` for 150 connecting drives. The 2016 × 1920 atlas uses 96 px cells with mirrored headings. The exporter now reads each model’s cabin length and roof height from its body definition.

## 3.7.0 • Workshop and cargo

Run `node workshop.cjs` for garage taps, saved builds, loading, recovery, job cleanup and 675 combinations of car, tires, springs and brake bias. Pass an extracted APK game.js path as the first argument to test the packaged logic. The harness preloads the blue Ox sprite for its screenshot. Device testing is needed for Android WebView image loading and frame timing.

Rebuild all finish sheets with `sh build-models.sh`. The game requests them only for repainted cars and holds at most three sheet references. The handling report appends payloadKg, tireOption, springOption and brakeOption to each row.
