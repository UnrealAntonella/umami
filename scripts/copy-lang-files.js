const fs = require('fs/promises');
const path = require('path');

const sourceBaseDir = path.resolve(__dirname, '../public/intl');
const destBaseDir = path.resolve(__dirname, '../svelte-src/lib/intl');

async function copyFiles(type) {
  const sourceDir = path.join(sourceBaseDir, type);
  const destDir = path.join(destBaseDir, type);

  await fs.mkdir(destDir, { recursive: true });

  const files = await fs.readdir(sourceDir);

  for (const file of files) {
    if (file.endsWith('.json')) {
      const sourcePath = path.join(sourceDir, file);
      const destPath = path.join(destDir, file);
      await fs.copyFile(sourcePath, destPath);
    }
  }
}

async function main() {
  await copyFiles('country');
  await copyFiles('language');
  console.log('Language and country files copied successfully!');
}

main().catch(console.error);
