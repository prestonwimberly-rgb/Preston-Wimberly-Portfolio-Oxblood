import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

// Bump for rendering changes that aren't expressed in the recipe or Sharp versions.
const rendererVersion = 1;

export function digest(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

export async function createImageCache(directory, versions) {
  await mkdir(directory, { recursive: true });
  const previous = new Map();
  const stale = new Set();
  // Each filename records both the recipe and the checksum of the encoded file.
  for (const file of await readdir(directory, { withFileTypes: true })) {
    if (!file.isFile() || !/^[0-9a-f]{64}-[0-9a-f]{64}$/.test(file.name)) continue;
    previous.set(file.name.slice(0, 64), file.name);
    stale.add(file.name);
  }

  async function write(output, recipe, encode, counts) {
    const key = digest(JSON.stringify([rendererVersion, versions, recipe]));
    const name = previous.get(key);
    if (name) {
      const bytes = await readFile(path.join(directory, name)).catch(() => null);
      if (bytes && digest(bytes) === name.slice(65)) {
        stale.delete(name);
        await writeFile(output, bytes);
        counts.reused++;
        return;
      }
    }

    const bytes = await encode();
    const entry = `${key}-${digest(bytes)}`;
    await writeFile(output, bytes);
    await writeFile(path.join(directory, entry), bytes);
    stale.delete(entry);
    counts.generated++;
  }

  async function prune() {
    for (const name of stale) await unlink(path.join(directory, name));
  }

  return { write, prune };
}
