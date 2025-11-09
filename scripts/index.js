// Добавляем наши элементы, чтобы дальше с ними работать
const input = document.querySelector(".check_list_input")
const addButton = document.querySelector(".check_list_button_add")
const tasksList = document.querySelector(".check_list_ul")

// Переменная для айди заданий
let taskId = 1

// Создаем функцию по получению и созданию задачи
function addNewTask() {
	// Получаем текст из инпута и убираем лишние пробелы в начале и конце
	const taskText = input.value.trim();

	// Проверяем, что задача непустая
	if (taskText === '') {
		alert('Пожалуйста, введите задачу!');
		return;
	}

	// Создаем Блок задачи при помощи html и css
	const newTaskItem = document.createElement("li");
	newTaskItem.classList.add("check_list_li");
	newTaskItem.innerHTML = `
        <input type="checkbox" id="check-${taskId}">
        <label for="check-${taskId}">${taskText}</label>
        <button class="delete-btn">X</button>
    `;
	taskId = taskId + 1;

	// Добавляем наш html файл в разметку
	tasksList.appendChild(newTaskItem);
	input.value = '';
}

// Делаем кнопку рабочей
addButton.addEventListener('click', addNewTask);
input.addEventListener('keypress', function(event) {
	if (event.key === 'Enter') {
		addNewTask();
	} 
});

// Удаляем задачу
tasksList.addEventListener('click', function(event) {
	if (event.target.classList.contains('delete-btn')) {
		event.target.parentElement.remove();
	}
});