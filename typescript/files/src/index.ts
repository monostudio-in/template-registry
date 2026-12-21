interface Task {
  id: number;
  title: string;
  done: boolean;
}

const tasks: Task[] = [
  { id: 1, title: 'Set up TypeScript project', done: true },
  { id: 2, title: 'Build something great', done: false },
];

for (const task of tasks) {
  const status = task.done ? '[x]' : '[ ]';
  console.log(`${status} #${task.id} ${task.title}`);
}
