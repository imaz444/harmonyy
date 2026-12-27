// The part after # never reaches a server. It is only handed to the app.
const details = location.hash.slice(1), open = document.getElementById('open')
if (/^[\w.%&=+~*-]+$/.test(details) && details.includes('c=')) open.href = 'harmonyy://pair?' + details
else {
  document.getElementById('lead').textContent = 'Scan the code in the window of Harmonyy for PC with your phone’s camera.'
  open.textContent = 'Go to Harmonyy'
}
// Gone from the address bar and history once read.
history.replaceState(null, '', location.pathname)
