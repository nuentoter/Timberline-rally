# Pine Ridge Valley • Van Buren, Maine

Local map coordinates are metres east and south from (-67.976, 47.185). Multiply longitude and latitude differences by (75820, -111180) respectively. The constant local scale approximates ground distance. The 4,800 by 5,400 m rectangle covers downtown and approaches, not the whole municipality. It stops at the US-side river dataset. The far bank and Canadian street network are not mapped. Map and routes are for gameplay only.

## Road and water data

The supplied survey.json is a projected, clipped extract of 2024 US Census Bureau TIGER/Line EDGES and AREAWATER for Aroostook County (23003).
- https://www2.census.gov/geo/tiger/TIGER2024/EDGES/tl_2024_23003_edges.zip
- https://www2.census.gov/geo/tiger/TIGER2024/AREAWATER/tl_2024_23003_areawater.zip

Each road is [FULLNAME, MTFCC, TLID, coordinate pairs]. S1200, S1400 and S1500 centerlines retain their vertices to 0.01 m in local coordinates. This numeric precision does not represent survey accuracy. The largest connected group has 315 edges, 266 endpoints counted once each, and about 45.98 km of centerlines. Two detached groups of 12 edges totaling 1.75 km remain visible without invented road connections. Paths are bidirectional for gameplay. Road widths, scenery, surface type, markings, access rules, mission stops and stage transitions are game choices. Terrain is flat. Smaller streams and rails are visual features. Some buildings overlap the centerline data, so driving near the centerline takes priority over wall collision.

## Building overlay

Microsoft US Building Footprints, Maine legacy US buildings v2, https://github.com/microsoft/USBuildingFootprints
https://minedbuildings.z5.web.core.windows.net/legacy/usbuildings-v2/Maine.geojson.zip

The separate derived building database buildings.json (1,270 estimated footprints) is made available under the Open Database License v1.0, https://opendatacommons.org/licenses/odbl/1-0/ . Contents are machine-derived, not surveyed or necessarily current. The local projection above reverses with longitude = -67.976 + x / 75820 and latitude = 47.185 - y / 111180.

## Regeneration

For a data refresh use Python 3 and Shapely 2. Save the three source ZIPs as EDGES.zip, AREAWATER.zip and buildings.zip. From geo run python3 extract.py /path/to/downloads, then python3 embed.py. The included JSON files allow the second step to run offline without Shapely. The script embeds data and valley.js into assets/game.js and builds Pine-Ridge-Valley.html. The source archive is the distribution of the machine-readable overlay. No external map requests or location permissions are used.
