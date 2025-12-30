function addTask() {
    let input = document.getElementById('taskInput');
    let ul = document.getElementById('taskList');
    
    if (input.value.trim() !== "") {
        let li = document.createElement('li');
        li.innerHTML = `${input.value} <span style="color:red; cursor:pointer" onclick="this.parentElement.remove()">✕</span>`;
        ul.appendChild(li);
        input.value = "";
    } else {
        alert("Please enter a task!");
    }
}