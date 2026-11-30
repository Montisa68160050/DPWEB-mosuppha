const balloon = document.getElementById('balloon');
const colors = ['red', 'green', 'blue'];
let size = 200;
let colorIndex = 0;

function updateBalloon() {
    balloon.style.width = size + 'px';
    balloon.style.height = size + 'px';
    balloon.style.backgroundColor = colors[colorIndex];
}

// คลิกเพื่อขยายขนาด +10px และเปลี่ยนสีไปข้างหน้า
balloon.addEventListener('click', function () {
    size += 10;
    colorIndex = (colorIndex + 1) % colors.length;

    if (size > 420) {
        size = 200;
    }

    updateBalloon();
});

// เมาส์ออกจากลูกโป่งเพื่อลดขนาด -5px (ขั้นต่ำ 200px) และเปลี่ยนสีย้อนกลับ
balloon.addEventListener('mouseleave', function () {
    size = Math.max(200, size - 5);
    colorIndex = (colorIndex - 1 + colors.length) % colors.length;

    updateBalloon();
});
