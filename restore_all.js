const fs = require('fs');
const path = require('path');

const transcriptPath = '/Users/2sd-065/.gemini/antigravity/brain/422a9e86-ea0f-4e91-a47f-628fd11b7482/.system_generated/logs/transcript_full.jsonl';
const projectRoot = '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp';

const history = {};

function processTranscript(file) {
  if (!fs.existsSync(file)) return;
  const lines = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    try {
      const entry = JSON.parse(line);
      if (!entry.created_at) continue;
      if (entry.type === 'PLANNER_RESPONSE' && entry.tool_calls) {
        for (const call of entry.tool_calls) {
          if (call.name === 'write_to_file' && call.args.TargetFile && call.args.TargetFile.startsWith(projectRoot)) {
            const target = call.args.TargetFile;
            if (!history[target]) history[target] = [];
            history[target].push({
              time: entry.created_at,
              code: call.args.CodeContent,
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

let restoredCount = 0;
for (const [file, versions] of Object.entries(history)) {
  if (versions.length > 0 && (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css'))) {
    versions.sort((a, b) => new Date(a.time) - new Date(b.time));
    fs.writeFileSync(file, versions[0].code);
    restoredCount++;
  }
}

console.log(`Restored ${restoredCount} files to their absolute original state.`);
