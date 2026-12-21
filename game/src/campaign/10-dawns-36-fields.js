// CLOUD SHEPHERD — 10 dawns, 36 fields, 7 rain cells, 5 crew, 31 refits.
// The Vessa valley has had no rain in 41 days. One yellow biplane, one
// hopper of silver salt, and ten dawns of towering cumulus are all that
// stands between the patchwork and the dust. Seed a cell too early and
// it rains on the salt pans; too late and the updraft tears the wing
// stitching. Every field you save is named, owned, and watching.

export const TITLE = 'CLOUD SHEPHERD — 10 dawns, 36 fields, 7 rain cells, 5 crew, 31 refits';

export const CREW = [
  { name: 'Ines Vallo', role: 'pilot, ex-cropduster', line: 'She reads a cloud the way her mother read a ledger.' },
  { name: 'Old Petar', role: 'salt-keeper, cell watcher', line: 'Forty-one dawns he has rung the dry bell. He is tired of it.' },
  { name: 'Mina Quell', role: 'seed chemist', line: 'Mixes silver salt and ground shell; argues with the wind daily.' },
  { name: 'Tomas Rye', role: 'mechanic, one good ear', line: 'Hears a loose stitch at two hundred metres. Usually.' },
  { name: 'Ana Vallo', role: 'field runner, 14', line: 'Bikes the canal road waving a red flag at whichever field is driest.' },
];

// Ten dawns: a campaign arc with a countdown, not an endless loop.
// Each dawn the valley dries further, the cells grow taller, and the
// salt pans creep one field closer.
export const DAWNS = [
  { n: 1, name: 'First Towel Cloud', cell: 'Cell A · low cumulus', fields: ['Vallo Wheat', 'Canal Bottom'], par: '06:10', threat: 'calm' },
  { n: 2, name: 'The Widow\'s Beans', cell: 'Cell B · leaning tower', fields: ['Widow Senn Beans', 'Quell Orchard'], par: '06:05', threat: 'crosswind' },
  { n: 3, name: 'Salt Pan Drift', cell: 'Cell C · over the pans', fields: ['Rye Barley', 'Lower Vessa'], par: '06:00', threat: 'drift' },
  { n: 4, name: 'Two Cells, One Hopper', cell: 'Cells D+E · split sky', fields: ['Ana\'s Flag Field', 'Millrace Corn'], par: '05:55', threat: 'choice' },
  { n: 5, name: 'The Bell at Petar\'s', cell: 'Cell F · bell tower thermal', fields: ['Petar Salt Edge', 'Chapel Vines'], par: '05:50', threat: 'thermal' },
  { n: 6, name: 'Hail in the Anvil', cell: 'Cell G · anvil head', fields: ['North Quilt', 'Senn Sunflowers'], par: '05:45', threat: 'hail' },
  { n: 7, name: 'Rain for the Wrong Village', cell: 'Cell A returns · taller', fields: ['Upper Vessa', 'Goat Hollow'], par: '05:40', threat: 'drift' },
  { n: 8, name: 'The Stitched Wing', cell: 'Cell C returns · torn sky', fields: ['Vallo Wheat again', 'Canal Bottom again'], par: '05:35', threat: 'updraft' },
  { n: 9, name: 'Nine Bells, No Rain', cell: 'Cells B+D · merged front', fields: ['Every dry field', 'The seed store roof'], par: '05:30', threat: 'front' },
  { n: 10, name: 'The Valley Drinks', cell: 'The Mother Cell', fields: ['All 36 fields', 'The salt pans can wait'], par: '05:25', threat: 'mother' },
];

// 36 named fields, six owners, six crops. A field rained on turns deep
// green on the ledger; a field skipped twice goes pale and its owner
// stops waving.
export const FIELDS = [
  ['Vallo Wheat', 'Ines', 'wheat'], ['Canal Bottom', 'Vallo', 'beans'],
  ['Widow Senn Beans', 'Senn', 'beans'], ['Quell Orchard', 'Mina', 'orchard'],
  ['Rye Barley', 'Tomas', 'barley'], ['Lower Vessa', 'commune', 'corn'],
  ['Ana\'s Flag Field', 'Ana', 'sunflower'], ['Millrace Corn', 'mill', 'corn'],
  ['Petar Salt Edge', 'Petar', 'barley'], ['Chapel Vines', 'chapel', 'vines'],
  ['North Quilt', 'commune', 'wheat'], ['Senn Sunflowers', 'Senn', 'sunflower'],
  ['Upper Vessa', 'commune', 'orchard'], ['Goat Hollow', 'Petar', 'beans'],
  ['Three Sisters', 'Senn', 'corn'], ['The Long Acre', 'Vallo', 'wheat'],
  ['Brickyard Plot', 'mill', 'barley'], ['Sister\'s Dowry', 'Quell', 'vines'],
  ['Frog Hollow', 'Ana', 'beans'], ['Windmill Shade', 'commune', 'sunflower'],
  ['Old River Bed', 'Petar', 'corn'], ['Tomas\'s Test Strip', 'Tomas', 'wheat'],
  ['Bell Field', 'chapel', 'barley'], ['Quilt Corner', 'Senn', 'orchard'],
  ['The Borrowed Acre', 'Vallo', 'beans'], ['Salt Lick Pasture', 'Petar', 'barley'],
  ['Mina\'s Herb Rows', 'Mina', 'vines'], ['Grandmother\'s Plot', 'Quell', 'sunflower'],
  ['Canal Head', 'commune', 'corn'], ['The Dry Triangle', 'mill', 'wheat'],
  ['Ana\'s Second Flag', 'Ana', 'orchard'], ['Widow\'s Second Beans', 'Senn', 'beans'],
  ['Petar\'s Pride', 'Petar', 'sunflower'], ['Last Green', 'Vallo', 'vines'],
  ['Seed Store Field', 'Mina', 'wheat'], ['The Valley Floor', 'everyone', 'corn'],
].map(([name, owner, crop], i) => ({ id: i + 1, name, owner, crop, moisture: (i * 37) % 60 + 8 }));

export const RAIN_CELLS = [
  { id: 'A', name: 'Towel Cloud', base: 1800, top: 3400, drift: 'NE 4 kt', seedKg: 18 },
  { id: 'B', name: 'Leaning Tower', base: 1900, top: 3900, drift: 'E 6 kt', seedKg: 22 },
  { id: 'C', name: 'Salt Pan Cell', base: 1700, top: 3200, drift: 'SE 5 kt', seedKg: 16 },
  { id: 'D', name: 'Split Sky West', base: 2000, top: 4100, drift: 'NE 7 kt', seedKg: 24 },
  { id: 'E', name: 'Split Sky East', base: 2000, top: 4000, drift: 'E 7 kt', seedKg: 24 },
  { id: 'F', name: 'Bell Thermal', base: 2100, top: 4400, drift: 'N 3 kt', seedKg: 26 },
  { id: 'G', name: 'The Mother Cell', base: 2200, top: 5200, drift: 'NE 8 kt', seedKg: 34 },
];

// 31 refits in three rarity bands. Pick 1 of 3 after each dawn; sets
// (Salt, Stitch, Bell) grant bonuses when completed.
export const REFITS = [
  ['Wider spray boom', 'common', 'Salt'], ['Second hopper sieve', 'common', 'Salt'],
  ['Shell-dust mix', 'common', 'Salt'], ['Nozzle guards', 'common', 'Salt'],
  ['Salt-crust scraper', 'common', 'Salt'], ['Bigger seed bin', 'common', 'Salt'],
  ['Wing stitch kit', 'common', 'Stitch'], ['Spare fabric roll', 'common', 'Stitch'],
  ['Rib lacing, doubled', 'common', 'Stitch'], ['Prop nick file', 'common', 'Stitch'],
  ['Tail skid shoe', 'common', 'Stitch'], ['Cowl fasteners, new', 'common', 'Stitch'],
  ['Bell-rope intercom', 'common', 'Bell'], ['Flag signal mirror', 'common', 'Bell'],
  ['Canal-road radio', 'common', 'Bell'], ['Petar\'s cell chart', 'rare', 'Bell'],
  ['Updraft vario, brass', 'rare', 'Bell'], ['Rain-shaft altimeter', 'rare', 'Bell'],
  ['Silver salt, double', 'rare', 'Salt'], ['Hail screen, woven', 'rare', 'Stitch'],
  ['Anvil-proof spars', 'rare', 'Stitch'], ['Quick-dump gate', 'rare', 'Salt'],
  ['Dawn fog lamps', 'rare', 'Bell'], ['Ana\'s flag, taller', 'rare', 'Bell'],
  ['Mother-cell harness', 'rare', 'Stitch'], ['Storm stitching, waxed', 'rare', 'Stitch'],
  ['The Valley\'s Promise', 'legendary', 'Bell'], ['Petar rings wet', 'legendary', 'Bell'],
  ['Salt into rain', 'legendary', 'Salt'], ['Wing of one piece', 'legendary', 'Stitch'],
  ['Ines\'s mother\'s ledger', 'legendary', 'Bell'],
].map(([name, rarity, set], i) => ({ id: i + 1, name, rarity, set }));

export const MEDALS = 47;
export const DRY_DAYS = 41;
export const SEED_KG = 84;
