const directory = ".cache/portfolio-images";

export async function onPreBuild({ utils }) {
  try {
    const restored = await utils.cache.restore(directory);
    console.log(restored ? "Restored portfolio image cache" : "No previous portfolio image cache");
  } catch (error) {
    console.warn("Could not restore portfolio image cache. Building from source.", error.message);
  }
}

export async function onPostBuild({ utils }) {
  try {
    const saved = await utils.cache.save(directory);
    console.log(saved ? "Saved portfolio image cache" : "No portfolio image cache to save");
  } catch (error) {
    console.warn("Could not save portfolio image cache.", error.message);
  }
}
