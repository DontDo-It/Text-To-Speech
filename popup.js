// popup.js — UI only; speech is handled by background.js via chrome.tts.
const textInput = document.getElementById('textToSpeak');
const rateSlider = document.getElementById('speechRate');
const rateValue = document.getElementById('rateValue');

function currentRate() {
  return parseFloat(rateSlider.value);
}

function speakText() {
  const text = textInput.value.trim();
  if (text) {
    chrome.runtime.sendMessage({ action: 'speak', text, rate: currentRate() });
  }
}

document.getElementById('speakButton').addEventListener('click', speakText);

document.getElementById('stopButton').addEventListener('click', () => {
  chrome.runtime.sendMessage({ action: 'stop' });
});

textInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    speakText();
  }
});

rateSlider.addEventListener('input', () => {
  rateValue.textContent = currentRate().toFixed(1);
});
