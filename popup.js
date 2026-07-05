const FIELDS = [
  { key: 'fullName', label: 'Full Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'rollNumber', label: 'Roll Number' },
  { key: 'branch', label: 'Branch' },
  { key: 'college', label: 'College' },
  { key: 'address', label: 'Address' },
  { cgpa: 'cgpa', label: 'CGPA' },
  
];

const form = document.getElementById('profileForm');
const status = document.getElementById('status');

function buildForm(profile) {
  form.innerHTML = '';
  FIELDS.forEach(f => {
    const wrap = document.createElement('div');
    wrap.className = 'field';
    const label = document.createElement('label');
    label.textContent = f.label;
    const input = document.createElement('input');
    input.type = 'text';
    input.id = f.key;
    input.value = profile[f.key] || '';
    wrap.appendChild(label);
    wrap.appendChild(input);
    form.appendChild(wrap);
  });
}

chrome.storage.sync.get('profile', ({ profile }) => buildForm(profile || {}));

document.getElementById('save').addEventListener('click', () => {
  const profile = {};
  FIELDS.forEach(f => profile[f.key] = document.getElementById(f.key).value.trim());
  chrome.storage.sync.set({ profile }, () => {
    status.textContent = 'Saved';
    setTimeout(() => status.textContent = '', 1500);
  });
});

document.getElementById('fill').addEventListener('click', () => {
  chrome.storage.sync.get('profile', ({ profile }) => {
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      if (!tab.url || !tab.url.includes('docs.google.com/forms')) {
        status.textContent = 'Open a Google Form first';
        return;
      }
      chrome.tabs.sendMessage(tab.id, { action: 'fill', profile: profile || {} }, (res) => {
        if (chrome.runtime.lastError) {
          status.textContent = 'Reload the form tab, then retry';
          return;
        }
        status.textContent = res && res.filled
          ? `Filled ${res.filled} field(s)`
          : 'No matching fields found';
      });
    });
  });
});
