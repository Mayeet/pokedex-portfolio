export const visitorNames = {
  gull: "Tide gull",
  wren: "Peach wren",
  koi: "Sunset koi",
  hare: "Mint hare",
  ray: "Lantern ray",
  hedgehog: "Maple hedgehog",
};
export type Visitor = keyof typeof visitorNames;

// Each character is a pixel. Group equal colors into paths once at module load.
const colors: Record<string, string> = {
  "#": "#25223e", b: "#47507b", d: "#8586b5", l: "#b5d8e7", w: "#fff9e7",
  y: "#ffe78a", o: "#ff9d43", r: "#df5246", p: "#f78599", f: "#ffd1aa",
  m: "#a3f4c3", g: "#37b8a1", t: "#237184", a: "#62eff2", v: "#8753bb",
  i: "#bfa4ff", c: "#ab4f42", h: "#743747",
};

const pixels = {
  gull: [
    ".....###",
    ".....#tt##",
    "......#ggw##",
    "......#lwww#",
    ".......#lwww#...####",
    ".......#lwww#..#wwww#",
    ".####...#wwww##www#w##",
    "..#lg####wwwwwwwwww#oo#",
    "...#lwwwwwwwwwrrwww#yy#",
    "...#tllwwwwwwwrrrll###",
    "..#####lllllllrlll#",
    "......########r###",
    "........#oo#.rr",
    ".........##.rr",
  ],
  wren: [
    "...........##..##",
    "..........#oo##p#",
    "..........#fpppp##",
    ".......###ffffffp#",
    "......#ffyyyyyfff##",
    "..##.#fyywwwwyy#f#o#",
    ".#vr##pyywwwwyyff###",
    "..#vpprrpwwwwyff#",
    ".#ir#rpppfwwffff#",
    "..##.#rpppffffph#",
    "......#rrppppph#",
    ".......##hhhhh#",
    ".........#o#o#",
    "..........#.#",
  ],
  koi: [
    ".........#####",
    "........#roww#",
    "..##...#royy#",
    ".#yw#.#######",
    ".#yoo#wwwrrrw###",
    "..#roowwrrrwwwow#",
    "...#rrwrrrwwwo#w#",
    "..#roowwwwoywwwwo#",
    ".#yow#llwooyylll#",
    ".#ww#.###oor####",
    "..##.....#r#",
    "..........#",
  ],
  hare: [
    "...........##....##",
    "..........#mw#..#mg#",
    "..........#mp#.#mg#",
    "..........#mp##mp#",
    "...........#mgwwg#",
    "..........#mmwwwmm#",
    ".....####.#mwwww#m#",
    "..###wmmm##mwww#ww#",
    ".#ww#mmwwmmwwwwppw##",
    ".#wl#mgmmgmwlwwwww#",
    "..##gmwmgttgg###w#",
    "...#mmwm#ggmw#..#",
    "...#gmmg#llmw#",
    "....#gg#www#m#",
    "...#mww##ww#ww#",
    "...#####.######",
  ],
  ray: [
    "...........###",
    "..........#iv#",
    ".........#iaav#",
    ".......##ivvav##",
    "......#vvaivvvvi##",
    "....##vbvvvvi#viaa#",
    "aa##bbvbbvvviwvi###",
    "..a###bbtiiiiiit#",
    "......##taavvt##",
    "........#tavv#",
    ".........#ai#",
    "..........#a#",
    "...........#",
  ],
  hedgehog: [
    ".......#....#",
    "......#o#..#r#.##",
    "....##oro##rr##r#",
    "...#roroyorroyro#",
    "..#oroyorrryroo##",
    "...#ryrorocycccf##",
    ".##oroorrccfffwff#",
    "..#rrorcccfwwww#w##",
    ".#orcccchfwwwfwffw#",
    "..#ccchhhfffwwwww##",
    "...#hhcchhffffff#",
    "....#ff#######ff#",
    "....###......###",
  ],
  sail: [
    "..........#rrr",
    ".........w#rr",
    "........ww#",
    ".......www#o",
    "......wwww#yo",
    ".....wwwww#yyo",
    "....wwwwww#yyyo",
    "...lwwwwww#yyyyo",
    "..llllllll#oooooo",
    "..........#",
    ".##################",
    "..#rrrwwwwwwwwrrr#",
    "...#bbbbbbbbbbbb#",
    "....############",
  ],
};

function draw(rows: string[]) {
  const paths = new Map<string, string>();
  rows.forEach((row, y) => {
    for (const run of row.matchAll(/([^.])\1*/g)) {
      const color = colors[run[1]];
      const segment = `M${run.index} ${y}h${run[0].length}v1h-${run[0].length}Z`;
      paths.set(color, (paths.get(color) ?? "") + segment);
    }
  });
  const width = Math.max(...rows.map(row => row.length));
  return (
    <svg viewBox={`0 0 ${width} ${rows.length}`} aria-hidden="true" shapeRendering="crispEdges">
      {Array.from(paths, ([fill, path]) => <path key={fill} fill={fill} d={path}/>)}
    </svg>
  );
}

const art = Object.fromEntries(Object.entries(pixels).map(([name, rows]) => [name, draw(rows)]));

export function CoastArt({ species }: { species: keyof typeof pixels }) {
  return art[species];
}
