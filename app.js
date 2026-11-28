const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filters button');

let todos = JSON.parse(localStorage.getItem('todos') || '[]');
let filter = 'all';

function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {
  list.innerHTML = '';
  todos
    .filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done))
    .forEach((t, i) => {
      const li = document.createElement('li');
      if (t.done) li.classList.add('done');

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = t.done;
      cb.onchange = () => {
        t.done = cb.checked;
        save(); render();
      };

      const span = document.createElement('span');
      span.textContent = t.text;

      const del = document.createElement('button');
      del.textContent = '✕';
      del.className = 'del';
      del.onclick = () => {
        todos.splice(i, 1);
        save(); render();
      };

      li.append(cb, span, del);
      list.appendChild(li);
    });
}

form.onsubmit = e => {
  e.preventDefault();
  todos.push({ text: input.value.trim(), done: false });
  input.value = '';
  save(); render();
};

filterBtns.forEach(btn => {
  btn.onclick = () => {
    filter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));
    render();
  };
});

render();
