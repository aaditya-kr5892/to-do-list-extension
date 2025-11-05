const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');
const listcount = document.getElementById('clearB');
const clearButton = document.getElementById('clear');

function addTask() {
    if (input.value.trim() === '') {
        // alert('Please enter a task.');
        return;
    }

    let li = document.createElement('li');
    li.innerHTML = input.value;

    let span = document.createElement('span');
    span.innerHTML = '\u00d7';
    li.appendChild(span);

    list.appendChild(li);
    input.value = '';
    input.focus();

    if (list.children.length > 0) {
        listcount.style.display = 'block';
    }

    saveData();
}

function saveData() {
    chrome.storage.local.set({ data: list.innerHTML }, () => {
    });
}

function showTasks() {
    chrome.storage.local.get(['data'], (result) => {
        list.innerHTML = result.data || '';

        if (list.children.length > 0) {
            listcount.style.display = 'block';
        }
    });
}

list.addEventListener('click', function (e) {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
    }

    if (list.children.length === 0) {
        listcount.style.display = 'none';
    }

    saveData();
});

function clearTasks() {
    list.innerHTML = '';
    chrome.storage.local.remove(['data'], () => {
        listcount.style.display = 'none';
    });
}

document.addEventListener('DOMContentLoaded', showTasks);

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('addTaskButton').addEventListener('click', addTask);
});

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('clear').addEventListener('click', function () {
        list.innerHTML = '';
        chrome.storage.local.remove(['data'], () => {
            listcount.style.display = 'none';
        });
    });
});
