const GEMINI_API_KEY = "AIzaSyDORUyRPj64LNnAi7-wQtC8yj4r25qYNXc";

// Keep service worker alive
const keepAlive = () => setInterval(chrome.runtime.getPlatformInfo, 20000);
chrome.runtime.onStartup.addListener(keepAlive);
keepAlive();

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.question) {
    fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "Answer clearly and concisely.\n\n" + request.question }] }]
        })
      }
    )
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        sendResponse({ answer: "Error: " + data.error.message });
        return;
      }
      const answer = data.candidates?.[0]?.content?.parts?.[0]?.text || "No answer returned";
      sendResponse({ answer });
    })
    .catch(err => sendResponse({ answer: "Failed: " + err.message }));

    return true;
  }
});