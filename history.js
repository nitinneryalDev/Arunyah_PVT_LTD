const fs = require('fs');
const path = require('path');

const transcriptPath = '/Users/2sd-065/.gemini/antigravity/brain/422a9e86-ea0f-4e91-a47f-628fd11b7482/.system_generated/logs/transcript_full.jsonl';
const targetFiles = [
  '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp/src/app/(public)/contact/page.tsx',
  '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp/src/app/(public)/page.tsx',
  '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp/src/app/(public)/about/page.tsx',
  '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp/src/app/(public)/services/page.tsx',
  '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp/src/app/(public)/services/[slug]/page.tsx',
  '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp/src/app/globals.css',
  '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp/src/app/layout.tsx',
  '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp/src/components/public/Navbar.tsx'
];

const history = {};
targetFiles.forEach(f => history[f] = []);

function processTranscript(file) {
  if (!fs.existsSync(file)) return;
  const lines = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    try {
      const entry = JSON.parse(line);
      if (!entry.created_at) continue;
      if (entry.type === 'PLANNER_RESPONSE' && entry.tool_calls) {
        for (const call of entry.tool_calls) {
          if (call.name === 'write_to_file' && call.args.TargetFile && targetFiles.includes(call.args.TargetFile)) {
            history[call.args.TargetFile].push({
              time: entry.created_at,
              code: call.args.CodeContent,
              source: file
            });
          }
        }
      }
    } catch(e) {}
  }
}

processTranscript(transcriptPath);

const subagentDir = '/Users/2sd-065/.gemini/antigravity/brain/422a9e86-ea0f-4e91-a47f-628fd11b7482/.agents/agents';
if (fs.existsSync(subagentDir)) {
  const agents = fs.readdirSync(subagentDir);
  for (const agent of agents) {
    processTranscript(path.join(subagentDir, agent, '.system_generated', 'logs', 'transcript_full.jsonl'));
  }
}

for (const file of targetFiles) {
  history[file].sort((a, b) => new Date(a.time) - new Date(b.time));
  console.log(`\nFile: ${path.basename(file)}`);
  history[file].forEach((h, i) => {
    console.log(`  [${i}] ${h.time} (length: ${h.code.length})`);
  });
}

// Write the history to a json file so we can easily restore any version
fs.writeFileSync('file_history.json', JSON.stringify(history, null, 2));
