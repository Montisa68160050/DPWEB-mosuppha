const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = 'Light Mode';
    } else {
        themeBtn.textContent = 'Dark Mode';
    }
});

const randomBtn = document.getElementById('randomBtn');
const drinkName = document.getElementById('drinkName');
const drinkReason = document.getElementById('drinkReason');

const drinks = [
    {
        name: "Iced Americano (65 THB)",
        reason: "ตาสว่างทันที! เหมาะสำหรับเช้าวันที่ต้องลุยโจทย์ C หรือ Norminette ให้ผ่าน"
    },
    {
        name: "Dirty Coffee (85 THB)",
        reason: "นุ่มละมุน เย็นชื่นใจ ช่วยฮีลสมองหลังจากนั่งจ้องหน้าจอมาทั้งวัน"
    },
    {
        name: "Matcha Latte (80 THB)",
        reason: "คาเฟอีนแบบค่อยเป็นค่อยไป ทำให้มีสมาธิโค้ดยาวๆ โดยไม่ใจสั่น"
    }
];

randomBtn.addEventListener('click', function () {
    const randomIndex = Math.floor(Math.random() * drinks.length);
    const selected = drinks[randomIndex];

    drinkName.textContent = selected.name;
    drinkReason.textContent = selected.reason;
});
