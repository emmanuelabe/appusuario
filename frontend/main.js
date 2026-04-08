const btn = document.getElementById('btn')
const nameInput = document.getElementById('name')
const msg = document.getElementById('msg')
btn.addEventListener('click', async () => {
    const res = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: { 'content-Type': 'application/json' },
        body: JSON.stringify({ name: nameInput.value })
    });
    const data = await res.json();
    msg.textContent = data.message;
});