const printBtn = document.getElementById('print-item');

printBtn.addEventListener('click', function() {
    const teachers = document.getElementsByClassName('teacher');
    for (const teacher of teachers) {
        console.log(teacher.textContent);
    }
})

const colorBtn = document.getElementById('change-color');

colorBtn.addEventListener('click', function() {
    const teacherList = document.getElementById('teacher-list');
    const secondElement = teacherList.children[1];
    secondElement.style.backgroundColor = 'lightblue';
})

const titleBtn = document.getElementById('change-title');

titleBtn.addEventListener('click', function() {
    const h1 = document.querySelector('h1');
    h1.textContent = 'Updated Trainers Demo';
})

const addBtn = document.getElementById('add-item');

addBtn.addEventListener('click', function() {
    const teacherList = document.querySelector('ul');

    const li = document.createElement('li');
    li.textContent = 'New Teacher';
    li.className = 'teacher'

    teacherList.appendChild(li);
})

const removeBtn = document.getElementById('remove-item');

removeBtn.addEventListener('click', function() {
    const teacherList = document.getElementById('teacher-list');
    const lastElement = teacherList.children[teacherList.children.length - 1];
    lastElement.remove();
})