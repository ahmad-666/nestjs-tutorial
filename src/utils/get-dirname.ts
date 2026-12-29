import { fileURLToPath } from 'node:url';
import path from 'node:path';

export function getDirname(metaUrl: string) {
  return path.dirname(fileURLToPath(metaUrl));
} //Usage: in any file use --> const __dirname = getDirname(import.meta.url);
