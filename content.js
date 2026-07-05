const FIELD_SYNONYMS = {
  fullName: ['full name', 'your name', 'name'],
  email: ['email', 'e-mail'],
  phone: ['phone', 'mobile', 'contact number'],
  rollNumber: ['roll number', 'roll no', 'registration number', 'reg no', 'student id'],
  branch: ['branch', 'department', 'stream'],
  college: ['college', 'university', 'institute'],
  address: ['address'],
  cgpa: ['cgpa', 'gpa', 'grade point average'],
};

function setNativeValue(el, value) {
  const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
  setter.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

function matchField(questionText, profile) {
  const t = questionText.toLowerCase();
  for (const [key, synonyms] of Object.entries(FIELD_SYNONYMS)) {
    if (!profile[key]) continue;
    if (synonyms.some(s => t.includes(s))) return profile[key];
  }
  return null;
}

function fillForm(profile) {
  const items = document.querySelectorAll('div[role="listitem"]');
  let filled = 0;
  items.forEach(item => {
    const heading = item.querySelector('[role="heading"]');
    if (!heading) return;
    const value = matchField(heading.textContent.trim(), profile);
    if (!value) return;
    const input = item.querySelector(
      'input[type="text"], input[type="email"], input[type="tel"], input[type="number"], textarea'
    );
    if (!input) return;
    setNativeValue(input, value);
    filled++;
  });
  return filled;
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'fill') {
    sendResponse({ filled: fillForm(msg.profile) });
  }
  return true;
});
