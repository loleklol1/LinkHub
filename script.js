document.querySelector('.change-btn').addEventListener('click', function() {
    document.body.style.backgroundColor = getRandomColor();
document.querySelector('.card').style.backgroundColor = getRandomColor();
document.querySelector('.change-btn').style.backgroundColor = getRandomColor();
document.querySelectorAll('.btn').forEach(btn => {
    btn.style.backgroundColor = getRandomColor();
});
});

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}