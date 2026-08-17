// Pegando os elementos do HTML que vamos usar
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Função para adicionar uma nova tarefa
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Digite uma tarefa antes de adicionar!');
        return;
    }

    // Criando o item da lista (li)
    const li = document.createElement('li');

    // Criando o texto da tarefa
    const span = document.createElement('span');
    span.textContent = taskText;

    // Criando a área dos botões (concluir e apagar)
    const buttonsDiv = document.createElement('div');
    buttonsDiv.classList.add('task-buttons');

    // Botão de concluir
    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✅';
    completeBtn.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    // Botão de apagar
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑️';
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    // Montando tudo dentro do li
    buttonsDiv.appendChild(completeBtn);
    buttonsDiv.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(buttonsDiv);

    // Adicionando o li na lista
    taskList.appendChild(li);

    // Limpando o campo de input
    taskInput.value = '';
    taskInput.focus();
}

// Clique no botão "Adicionar"
addBtn.addEventListener('click', addTask);

// Também permite adicionar apertando Enter
taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});