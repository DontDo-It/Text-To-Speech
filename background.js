// background.js
// MV3 service workers have no `window`, so speech goes through chrome.tts.
// Speaking here (not in the popup) also keeps it going after the popup closes.

const MENU_ID = 'read-selection';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: 'Read aloud: "%s"',
    contexts: ['selection']
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === MENU_ID && info.selectionText) {
    speak(info.selectionText, 1.0);
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'speak' && request.text) {
    speak(request.text, request.rate);
  } else if (request.action === 'stop') {
    chrome.tts.stop();
  }
});

function speak(text, rate) {
  chrome.tts.speak(text, {
    lang: 'en-US',
    rate: clampRate(rate),
    enqueue: false // replace whatever is currently being spoken
  });
}

function clampRate(rate) {
  const r = Number(rate);
  return Number.isFinite(r) ? Math.min(Math.max(r, 0.1), 10) : 1.0;
}
