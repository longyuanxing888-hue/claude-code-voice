# Claude Code Voice 🎙️

> 一边写代码，一边听 AI 回复——Claude Code 全自动语音朗读方案。

Stop hook fires → Edge TTS (Xiaoxiao Neural) → auto-plays your Claude's response.  
No buttons, no loops, no interruptions. Just code and listen.

## ✨ Features

- **Fully automatic** — reads every Claude response aloud via Stop hook, no manual trigger
- **Edge Neural TTS** — Microsoft Xiaoxiao (`zh-CN-XiaoxiaoNeural`), far more natural than Windows built-in voices
- **Zero friction** — works while you type, read code, or browse; doesn't block your workflow
- **4 files, 2 minutes setup** — no complex configuration required

## 🎧 Quick Demo

[Add a short audio demo of Xiaoxiao reading a Claude response]

## 🚀 Installation

### Prerequisites

- Claude Code (VS Code extension or CLI)
- Node.js
- Python 3

### Step 1: Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/claude-code-voice.git ~/.claude/claude-code-voice
cd ~/.claude/claude-code-voice
pip install edge-tts
```

### Step 2: Add Stop hook

Open `~/.claude/settings.json` and add:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node \"~/.claude/claude-code-voice/tts_speak.js\""
          }
        ]
      }
    ]
  }
}
```

**Windows**: replace `~/.claude/claude-code-voice/tts_speak.js` with the actual path, e.g. `C:\\Users\\YourName\\.claude\\claude-code-voice\\tts_speak.js`.

**macOS/Linux**: use absolute path, e.g. `/home/yourname/.claude/claude-code-voice/tts_speak.js`.

### Step 3: Restart

Restart Claude Code (VS Code: `Ctrl+Shift+P` → `Developer: Reload Window`).

Done. Every Claude response will now be read aloud.

## ⚙️ Customization

### Change voice

Edit `tts_speak.js` and change the `--voice` parameter:

```bash
# List all available voices
edge-tts --list-voices | grep zh-CN

# Common Chinese voices:
# zh-CN-XiaoxiaoNeural  — warm, female (default)
# zh-CN-YunxiNeural     — professional, male
# zh-CN-XiaoyiNeural    — lively, female
# zh-CN-YunjianNeural   — deep, male

# English voices:
# en-US-AriaNeural      — clear, female
# en-US-GuyNeural       — natural, male
```

### Change playback method

**macOS**: replace `play_tts.py` with `afplay`:
```js
execSync(`afplay "${mp3}"`, { timeout: 60000 });
```

**Linux**: replace with `mpv` or `ffplay`:
```js
execSync(`mpv "${mp3}" --no-video`, { timeout: 60000 });
```

## 🧠 How It Works

```
Claude responds
  → Stop hook fires (settings.json)
    → node tts_speak.js receives stdin JSON
      → extracts last_assistant_message
        → edge-tts generates MP3 (Xiaoxiao Neural)
          → Python MCI plays audio (Windows)
            → 🎧 you hear the response
```

The Stop hook's stdin contains:
```json
{
  "session_id": "...",
  "last_assistant_message": "the full Claude response text",
  "hook_event_name": "Stop"
}
```

## 📁 File Overview

| File | Purpose |
|------|---------|
| `tts_speak.js` | Main hook handler: parses stdin JSON, calls edge-tts, triggers playback |
| `play_tts.py` | Windows MCI audio player (plays MP3 without external dependencies) |

## 🔧 Troubleshooting

**Hook not firing**: restart Claude Code. Settings changes require a restart to take effect.

**No sound**: run `edge-tts --voice zh-CN-XiaoxiaoNeural --text "hello" --write-media test.mp3` manually to verify edge-tts works.

**Python MCI error**: Windows only. On other platforms, replace `play_tts.py` with a native player (see Customization).

**Chinese text garbled**: ensure your terminal and file encodings are UTF-8.

## 📄 License

MIT
