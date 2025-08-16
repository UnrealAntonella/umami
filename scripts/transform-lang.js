const fs = require('fs/promises');
const path =require('path');

const sourceDir = path.resolve(__dirname, '../public/intl/messages');
const destDir = path.resolve(__dirname, '../svelte-src/lib/intl/messages');

function buildMessage(parts) {
  if (!parts) {
    return '';
  }

  let message = '';
  for (const part of parts) {
    if (part.type === 0) {
      message += part.value;
    } else if (part.type === 1) {
      message += `{${part.value}}`;
    } else if (part.type === 6) {
      const { value, options } = part;
      message += `{${value}, plural, `;
      for (const key in options) {
        message += `${key} {${buildMessage(options[key].value)}} `;
      }
      message += '}';
    } else if (part.type === 8) {
      const { value, children } = part;
      message += `<${value}>${buildMessage(children)}</${value}>`;
    }
  }
  return message;
}

async function transform() {
  await fs.mkdir(destDir, { recursive: true });

  const files = await fs.readdir(sourceDir);

  for (const file of files) {
    if (file.endsWith('.json')) {
      const sourcePath = path.join(sourceDir, file);
      const destPath = path.join(destDir, file);

      const content = await fs.readFile(sourcePath, 'utf-8');
      const data = JSON.parse(content);

      const newData = {};
      for (const key in data) {
        newData[key] = buildMessage(data[key]);
      }

      await fs.writeFile(destPath, JSON.stringify(newData, null, 2));
    }
  }

  console.log('Language files transformed successfully!');
}

transform().catch(console.error);
