
document.getElementById("addTodoBtn").addEventListener("click", function() {
const todo = document.getElementById("todoInput").value; 
if (todo.trim() === "") {
    document.getElementById("message").textContent = "Please enter a task";
    return;
}
const ul = document.querySelector('ul')
const li = document.createElement('li')
    li.textContent = todo;
    ul.appendChild(li);
const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Delete';
deleteBtn.addEventListener('click', function() {
    ul.removeChild(li);
});
li.appendChild(deleteBtn);
document.getElementById("todoInput").value = "";
document.getElementById("message").textContent = "";

});

document.getElementById("todoInput").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        document.getElementById("addTodoBtn").click()
    }
})
