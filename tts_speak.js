const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync } = require('child_process');

let stdin = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { stdin += chunk; });
process.stdin.on('end', () => {
  try {
    const json = JSON.parse(stdin);
    const text = json.last_assistant_message;
    if (!text) return;

    // Temp files in OS temp dir
    const tmpDir = os.tmpdir();
    const txtFile = path.join(tmpDir, 'claude_tts_text.txt');
    const mp3File = path.join(tmpDir, 'claude_tts_output.mp3');
    fs.writeFileSync(txtFile, text, 'utf8');

    // Edge TTS: generate MP3
    // Customize voice/rate here:
    //   --voice zh-CN-YunxiNeural (male), zh-CN-XiaoxiaoNeural (female, default)
    //   --rate +30% (faster), -20% (slower)
    execSync(
      `edge-tts --voice zh-CN-XiaoxiaoNeural --rate +30% --file "${txtFile}" --write-media "${mp3File}"`,
      { timeout: 30000, encoding: 'utf8', stdio: 'pipe' }
    );

    // Play via Python MCI (Windows) or platform-specific player
    const playScript = path.join(__dirname, 'play_tts.py');
    if (process.platform === 'win32' && fs.existsSync(playScript)) {
      execSync(`python "${playScript}" "${mp3File}"`, { timeout: 60000, encoding: 'utf8', stdio: 'pipe' });
    } else if (process.platform === 'darwin') {
      execSync(`afplay "${mp3File}"`, { timeout: 60000, encoding: 'utf8', stdio: 'pipe' });
    } else {
      execSync(`mpv --no-video "${mp3File}" 2>/dev/null || ffplay -nodisp -autoexit "${mp3File}" 2>/dev/null || true`, { timeout: 60000, encoding: 'utf8' });
    }
  } catch (e) {
    // Silent fail — don't block the user's workflow
  }
});
