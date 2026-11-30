const form = document.getElementById('calcForm');

// แจ้งเตือนทุกๆ 30 วินาที (30,000 มิลลิวินาที)
setInterval(function () {
    alert('Please, use me...');
}, 30000);

// ตรวจสอบว่าเป็นจำนวนเต็ม >= 0 เท่านั้น
function isPositiveInteger(str) {
    return /^\d+$/.test(str.trim());
}

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const leftVal = document.getElementById('leftInput').value;
    const op = document.getElementById('operator').value;
    const rightVal = document.getElementById('rightInput').value;

    if (!isPositiveInteger(leftVal) || !isPositiveInteger(rightVal)) {
        alert('Error :(');
        return;
    }

    const a = parseInt(leftVal.trim(), 10);
    const b = parseInt(rightVal.trim(), 10);

    if ((op === '/' || op === '%') && b === 0) {
        console.log("It's over 9000!");
        alert("It's over 9000!");
        return;
    }

    let result;
    switch (op) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            result = a / b;
            break;
        case '%':
            result = a % b;
            break;
    }

    console.log(result);
    alert(result);
});
