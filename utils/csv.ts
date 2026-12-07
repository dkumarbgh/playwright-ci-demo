import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';

/** Reads a CSV from /data. Every value comes back as a string - convert numbers yourself. */
export function readCsv<T>(fileName: string): T[] {
  const file = path.join(__dirname, '..', 'data', fileName);
  return parse(fs.readFileSync(file), { columns: true, skip_empty_lines: true, trim: true }) as T[];
}
