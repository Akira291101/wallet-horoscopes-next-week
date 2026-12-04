import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const horoscope =
  'Mercury retrograde rattles your seed phrase while Jupiter trines your cold wallet next week, so back up your keys before Tuesday and the airdrop you have been manifesting may finally align with your address, but do not ape the first green candle, because the stars reward patience, not liquidation.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), horoscope + '\n');
