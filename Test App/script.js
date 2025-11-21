// Kalkulator
function calculate() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operator = document.getElementById('operator').value;
    const resultDiv = document.getElementById('result');

    if (isNaN(num1) || isNaN(num2)) {
        resultDiv.textContent = 'Proszę wprowadzić obie liczby';
        resultDiv.style.color = '#ff4757';
        return;
    }

    let result;
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                resultDiv.textContent = 'Nie można dzielić przez zero!';
                resultDiv.style.color = '#ff4757';
                return;
            }
            result = num1 / num2;
            break;
    }

    resultDiv.textContent = `Wynik: ${result.toFixed(2)}`;
    resultDiv.style.color = '#667eea';
}

// Lista zadań
function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();

    if (taskText === '') {
        alert('Proszę wpisać treść zadania');
        return;
    }

    const taskList = document.getElementById('taskList');
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = taskText;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Usuń';
    deleteBtn.onclick = function() {
        taskList.removeChild(li);
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    input.value = '';
}

// Możliwość dodawania zadania klawiszem Enter
document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Możliwość obliczania klawiszem Enter w kalkulatorze
document.getElementById('num1').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculate();
    }
});

document.getElementById('num2').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculate();
    }
});

// Animacja powitalna
window.addEventListener('load', function() {
    console.log('Aplikacja testowa UEK załadowana pomyślnie!');
    console.log('Wersja: 1.0');
    console.log('Data: ' + new Date().toLocaleDateString('pl-PL'));
});
