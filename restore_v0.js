const fs = require('fs');

const history = JSON.parse(fs.readFileSync('file_history.json', 'utf8'));

for (const [file, versions] of Object.entries(history)) {
  if (versions.length > 0) {
    // Restore the very first version [0]
    fs.writeFileSync(file, versions[0].code);
    console.log(`Restored ${file} to original state.`);
  }
}
