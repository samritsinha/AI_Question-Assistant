let box = null;

document.addEventListener("mouseup", () => {
  const text = window.getSelection().toString().trim();
  if (!text) return;
  showBox(text);
});

function showBox(text) {
  if (box) box.remove();

  box = document.createElement("div");
  box.style.cssText = `
    position: fixed;
    top: 120px;
    right: 30px;
    width: 320px;
    background: #1e1e1e;
    color: white;
    padding: 10px;
    border-radius: 8px;
    z-index: 999999;
    font-family: Arial;
  `;

  box.innerHTML = `
    <div style="font-weight:bold;margin-bottom:6px">AI Question Assistant</div>
    <textarea id="aiTextarea" style="width:100%;height:60px;color:black;">${text}</textarea>
    <button id="askAI" style="width:100%;margin-top:6px;padding:6px;cursor:pointer;">Ask AI</button>
    <div id="answer" style="margin-top:8px;font-size:13px;line-height:1.5;"></div>
  `;

  document.body.appendChild(box);

  box.querySelector("#askAI").addEventListener("click", () => {
    const question = box.querySelector("#aiTextarea").value.trim();
    const answerDiv = box.querySelector("#answer");
    answerDiv.innerText = "Thinking... 🤖";

    try {
      chrome.runtime.sendMessage({ question }, (response) => {
        if (chrome.runtime.lastError) {
          answerDiv.innerText = "Error: " + chrome.runtime.lastError.message;
          return;
        }
        answerDiv.innerText = response?.answer || "No response";
      });
    } catch(e) {
      answerDiv.innerText = "Error: " + e.message;
    }
  });
}