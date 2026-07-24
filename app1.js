const fruits = [
    'Apple', 'Banana', 'Cherry', 'Date', 'Elderberry',
    'Fig', 'Grape', 'Honeydew', 'Kiwi', 'Lemon',
    'Mango', 'Nectarine', 'Orange', 'Papaya', 'Quince'
]
document.querySelector('ul').innerHTML = fruits.map(fruit => `<li>${fruit}</li>`).join('');

document.getElementById("filter").addEventListener("input", function(e) {
    const filterText = e.target.value.toLowerCase().trim();
    const items = document.querySelectorAll('ul li');
    let found = false;
    items.forEach(item => {
        if (item.textContent.toLowerCase().includes(filterText)) {
            item.style.display = '';
            found = true;
        } else {
            item.style.display = 'none';
        }
    });
    if (!found) {
        document.getElementById("message").textContent = "No matching items found";
    } else {
        document.getElementById("message").textContent = "";
    }   
})
