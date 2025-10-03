tasks = [
  { title: "Купить продукты на неделю", isDone: false },
  { title: "Полить цветы", isDone: true },
  { title: "Сходить на тренировку", isDone: false },
]

const root = document.getElementById('root');

const title = document.createElement('h1');
title.append("Список дел");
const taskUl = document.createElement('ul');
root.append(title);
root.append(taskUl);

tasks.forEach((task) => {
    const taskLi = document.createElement('li');
    const taskDiv = document.createElement('div');
    taskDiv.append(task.title);
    const taskCheckbox = document.createElement('input');
    taskCheckbox.type = "checkbox";
    taskCheckbox.checked = task.isDone;
    taskLi.append(taskDiv);
    taskLi.append(taskCheckbox);

    taskUl.append(taskLi);
  }
)