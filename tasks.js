const fs = require('fs').promises;
const path = require('path');
const DATA_FILE = path.resolve(__dirname, 'tasks.json');

async function loadTasks() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

async function saveTasks(tasks) {
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf8');
}

function nextId(tasks) {
  const max = tasks.reduce((m, t) => (typeof t.id === 'number' && t.id > m ? t.id : m), 0);
  return max + 1;
}

async function addTask(description) {
  if (!description || !description.trim()) throw new Error('Deskripsi kosong');
  const tasks = await loadTasks();
  const task = { id: nextId(tasks), description: description.trim(), done: false, createdAt: new Date().toISOString() };
  tasks.push(task);
  await saveTasks(tasks);
  return task;
}

async function listTasks() {
  return await loadTasks();
}

async function markDone(id) {
  const tasks = await loadTasks();
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) throw new Error('Tugas tidak ditemukan');
  tasks[idx].done = true;
  tasks[idx].finishedAt = new Date().toISOString();
  await saveTasks(tasks);
  return tasks[idx];
}

async function removeTask(id) {
  const tasks = await loadTasks();
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) throw new Error('Tugas tidak ditemukan');
  const removed = tasks.splice(idx, 1)[0];
  await saveTasks(tasks);
  return removed;
}

module.exports = { addTask, listTasks, markDone, removeTask };
