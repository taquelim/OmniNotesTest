// Downloads the official Omni Notes 6.3.1 APK and checks that it is the expected file.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const APK_URL =
  'https://github.com/federicoiosue/Omni-Notes/releases/download/6.3.1/OmniNotes-playRelease-6.3.1.apk';
const SHA256 = '996457768e7a3384a5b95036ab46e22784db78ada9cf924e2b63a5ebd372a94f';
const FILE = 'app/OmniNotes-6.3.1.apk';

const isExpectedFile = (data) => createHash('sha256').update(data).digest('hex') === SHA256;

if (existsSync(FILE) && isExpectedFile(readFileSync(FILE))) {
  console.log(`${FILE} is already there.`);
} else {
  console.log('Downloading Omni Notes 6.3.1...');
  const response = await fetch(APK_URL);
  if (!response.ok) throw new Error(`Download failed: HTTP ${response.status}`);
  const data = Buffer.from(await response.arrayBuffer());
  if (!isExpectedFile(data)) throw new Error('The downloaded APK does not match the expected SHA-256.');
  mkdirSync('app', { recursive: true });
  writeFileSync(FILE, data);
  console.log(`Saved to ${FILE}.`);
}
