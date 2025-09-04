const input = document.getElementById('noteText');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('notesList');
let notes = JSON.parse(localStorage.getItem('notes')) || [];
function renderNotes() {
  list.innerHTML = '';
  notes.forEach((note, i) => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.className = 'note-text';
    span.textContent = note;
    const actions = document.createElement('div');
    actions.className = 'actions';
    const del = document.createElement('button');
    del.textContent = 'Löschen';
    del.className = 'delete-btn';
    del.addEventListener('click', () => {
      notes.splice(i, 1);
      saveNotes();
    });
    actions.appendChild(del);
    li.appendChild(span);
    li.appendChild(actions);
    list.appendChild(li);
  });
}
function saveNotes() {
  localStorage.setItem('notes', JSON.stringify(notes));
  renderNotes();
}
function addNote() {
  const text = input.value.trim();
  if (!text) return;
  notes.push(text);
  input.value = '';
  saveNotes();
}
addBtn.addEventListener('click', addNote);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addNote();
});
renderNotes();