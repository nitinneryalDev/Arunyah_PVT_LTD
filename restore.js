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
  '/Users/2sd-065/.gemini/antigravity/scratch/practice-erp/src/app/layout.tsx'
];

// Read all lines
const lines = fs.readFileSync(transcriptPath, 'utf8').split('\n').filter(Boolean);

// Map of filepath -> { code: string, timestamp: string }
const filesData = {};

// Find the last known state *before* our big UI consistency turn (2026-07-16T07:46:20)
// wait, the sed commands were run around 07:42. 
// Let's just find the latest write/replace *before* the user's request at 07:46:20.
const cutoff = new Date('2026-07-16T07:46:20Z').getTime();

for (const line of lines) {
  try {
    const entry = JSON.parse(line);
    if (!entry.created_at) continue;
    const time = new Date(entry.created_at).getTime();
    
    // We only care about events before the cutoff
    if (time > cutoff) continue;

    if (entry.type === 'PLANNER_RESPONSE' && entry.tool_calls) {
      for (const call of entry.tool_calls) {
        if (call.name === 'write_to_file' && call.args.TargetFile && call.args.CodeContent) {
          filesData[call.args.TargetFile] = call.args.CodeContent;
        }
      }
    }
    
    // We can also check if a subagent did it. Subagent logs are in the main transcript but maybe under a different structure?
    // Subagents send messages back. If the file was written by a subagent, the parent transcript might not have the direct write_to_file call, 
    // it's in the subagent's transcript. Let's check subagent transcripts too!
  } catch(e) {}
}

// Since subagents were spawned, let's also read all subagent transcripts!
const subagentDir = '/Users/2sd-065/.gemini/antigravity/brain/422a9e86-ea0f-4e91-a47f-628fd11b7482/.agents/agents';
if (fs.existsSync(subagentDir)) {
  const agents = fs.readdirSync(subagentDir);
  for (const agent of agents) {
    const logsDir = path.join(subagentDir, agent, '.system_generated', 'logs');
    const subTranscript = path.join(logsDir, 'transcript_full.jsonl');
    if (fs.existsSync(subTranscript)) {
      const subLines = fs.readFileSync(subTranscript, 'utf8').split('\n').filter(Boolean);
      for (const line of subLines) {
        try {
          const entry = JSON.parse(line);
          const time = new Date(entry.created_at).getTime();
          if (time > cutoff) continue;
          if (entry.type === 'PLANNER_RESPONSE' && entry.tool_calls) {
            for (const call of entry.tool_calls) {
              if (call.name === 'write_to_file' && call.args.TargetFile && call.args.CodeContent) {
                filesData[call.args.TargetFile] = call.args.CodeContent;
              }
            }
          }
        } catch(e) {}
      }
    }
  }
}

// Now write the restored files back
for (const file of targetFiles) {
  if (filesData[file]) {
    fs.writeFileSync(file, filesData[file]);
    console.log(`Restored: ${file}`);
  } else {
    console.log(`Not found in transcript: ${file}`);
  }
}
