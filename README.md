# 🤖 AI Question Assistant — Chrome Extension

A lightweight Chrome extension that lets you **select any text on any webpage** and instantly get an AI-powered answer using Google Gemini 2.5 Flash API — without leaving the page.

---

## ✨ Features

- 🖱️ **Select text anywhere** on any webpage to trigger the AI assistant
- ⚡ **Real-time responses** powered by Google Gemini 2.5 Flash API
- 🔁 **Retry logic** — automatically retries if the service worker is inactive
- 🔌 **Dynamic LLM switching** — architecture supports multiple AI providers
- 🛡️ **Error handling** — graceful fallbacks for API errors and rate limits
- 📦 **Zero dependencies** — pure vanilla JavaScript, no build tools needed

---

## 📁 Project Structure

```
ai-hover-extension/
│
├── manifest.json       # Chrome Extension config (Manifest V3)
├── background.js       # Service worker — handles Gemini API calls
├── content.js          # Injected into webpages — UI & message passing
├── popup.html          # Extension popup (usage instructions)
└── style.css           # Optional styles
```

---

## 🚀 Getting Started

### Prerequisites
- Google Chrome browser
- A free [Google Gemini API key](https://aistudio.google.com)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/samritsinha/ai-hover-extension.git
   cd ai-hover-extension
   ```

2. **Add your Gemini API key**

   Open `background.js` and replace the placeholder:
   ```javascript
   const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE";
   ```

3. **Load the extension in Chrome**
   - Go to `chrome://extensions`
   - Enable **Developer mode** (top right toggle)
   - Click **"Load unpacked"**
   - Select the `ai-hover-extension` folder

4. **You're ready!** The extension icon will appear in your Chrome toolbar.

---

## 🎮 How to Use

1. Go to **any webpage** (e.g. an article, Wikipedia, blog post)
2. **Highlight / select any text** with your mouse
3. A floating **AI Question Assistant** box appears on the right
4. Edit the question if needed, then click **"Ask AI"**
5. The answer appears instantly below the button

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript (ES6+) | Core extension logic |
| Chrome Extensions API (MV3) | Browser integration |
| Google Gemini 2.5 Flash API | AI response generation |
| REST API / Fetch | API communication |
| Service Workers | Background processing |

---

## ⚙️ Configuration

You can swap the AI model by changing the URL in `background.js`:

```javascript
// Gemini 2.5 Flash (default — fast & free tier)
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`

// To use a different model, replace gemini-2.5-flash with any supported model
// Full list: https://ai.google.dev/gemini-api/docs/models
```

---

## 🔑 Getting a Free Gemini API Key

1. Go to [aistudio.google.com](https://aistudio.google.com)
2. Sign in with your Google account
3. Click **"Get API Key"** → **"Create API key in new project"**
4. Copy the key and paste it into `background.js`

> **Note:** The free tier has rate limits. If you hit quota errors, create a new project and generate a fresh key.

---

## 🏗️ Architecture

```
User selects text on webpage
        │
        ▼
  content.js (injected)
  - Creates floating UI box
  - Captures selected text
  - Sends message to service worker
        │
        ▼
  background.js (service worker)
  - Receives message from content.js
  - Makes POST request to Gemini API
  - Returns AI response
        │
        ▼
  content.js
  - Displays response in floating box
```

**Key design decisions:**
- **Service worker** handles all API calls to avoid CORS issues on restricted pages
- **Retry logic** (3 retries, 500ms gap) handles MV3 service worker inactivity
- **Modular architecture** allows easy swapping of LLM providers

---

## 🐛 Known Issues & Troubleshooting

| Issue | Cause | Fix |
|---|---|---|
| "Receiving end does not exist" | Service worker went inactive | Extension retries automatically |
| "Quota exceeded" | Free tier limit hit | Create a new Google Cloud project and generate a new API key |
| No floating box appearing | Content script not loaded | Reload the extension and refresh the page |
| Box appears but no response | API key invalid or wrong model | Check `background.js` for correct key and model name |

---

## 🔮 Future Improvements

- [ ] Add conversation history (multi-turn chat)
- [ ] Support for summarising entire pages
- [ ] Dark/light theme toggle
- [ ] Keyboard shortcut to trigger the assistant
- [ ] Export answers to clipboard or notes
- [ ] Support for OpenAI and other LLM providers via settings panel

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Samrit Sinha**
- GitHub: [@samritsinha](https://github.com/samritsinha)
- LinkedIn: [samrit-sinha-354027286](https://www.linkedin.com/in/samrit-sinha-354027286/)
- Email: samrit04dec@gmail.com

---

> Built as part of a personal AI/ML project portfolio. Feedback and contributions welcome!
