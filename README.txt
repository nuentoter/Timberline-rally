TIMBERLINE RALLY 2.0  |  North Maine stage series
Linux x86-64  /  One player  /  Keyboard  /  Offline

START
Extract the whole folder. Open a terminal inside it and run
  chmod +x timberline
  ./timberline
The included binary uses the 64-bit SDL2 runtime (libSDL2-2.0.so.0).
On Archcraft, if it is missing, install the sdl2-compat package.
No GPU driver settings, Wine, internet or extra data files required.
To rebuild from source using GNU C++ and SDL2, run sh build.sh.

CONTROLS
Enter selects. Arrows or WASD navigate. Esc backs out or pauses.
Up / W accelerates. Down / S brakes. Left and right or A / D steer.
Space pulls the handbrake. R returns to the center at a cost of 3 seconds.
F3 toggles FPS. F4 toggles full and light graphics. F11 toggles fullscreen. M toggles sound. P pauses.
The game pauses if the window loses focus.

CHAMPIONSHIP
Choose one car and run all three stages against five rival times.
Rivals compete on the clock and have fixed times for each stage.
Each stage has two split gates and a checkered finish. Times include
2 seconds for each impact. The lowest cumulative time wins.
Restart a stage from pause to discard its current run. Abandoning the
event ends the series. A championship must be completed in one sitting.
Time Trial lets you race any stage with any car. Records and preferences
are saved automatically in ~/.timberline-rally when HOME is writable.

DRIVING
Start with the Lynx RS for grip, Finch 16 for nimble steering, or Moose
V8 for power. Steering follows the road heading automatically while you
fight lateral drift. Tap the keys on easy bends. Brake early, then hold
the inside line. Short handbrake taps increase rotation and sideslip.
Roadside posts mark the shoulder. Get back onto the road to regain pace.
L / R gives direction. 5 is a slight bend and 1 is the tightest turn.
Try 80 km/h into a 1, 100 into a 2, 135 into a 3. Adjust for the car
and surface. Brake earlier on snow. A smaller second call warns when the
next turn is close. The briefing graph shows bend direction and severity.

PERFORMANCE
The game renders 960 x 540 pixels in software with a 60 FPS cap and
120 Hz physics. Default window size is 960 x 540. Options include
  ./timberline --window
  ./timberline --small
  ./timberline --low
  ./timberline --benchmark --low
  ./timberline --fullscreen
  ./timberline --benchmark
  ./timberline --benchmark --fullscreen
  ./timberline --benchmark --small
The benchmark runs uncapped and samples 900 frames across each route,
including SDL presentation but excluding sound, input and frame pacing.
Compare p99 (99th percentile) with 16.67 ms. Lower is better. Check F3
while actually racing as well. If fullscreen struggles, try --window
or --small. A desktop compositor may also affect the frame rate.
  ./timberline --headless     CPU test without a display
  ./timberline --test         game logic and automated driving checks

VERSION 2
The elevated camera follows the course with a slight swing into bends.
Tyre marks trace your actual line through the corner. The world, car
models, and shadows are rendered entirely with CPU polygons. F4 or --low
switches racing scenery to 480 x 270 while keeping instruments at 960 x
540. --small also enables light mode. A small L next to FPS shows when
light mode is active. Version 1 personal bests and settings still work.

Source includes rally.cpp, draw.h, graphics.h and type.h. Lettering was
rasterized from Barlow Condensed Bold and Bold Italic by Jeremy Tribby.
No external font or downloaded assets are needed for play or rebuild.
