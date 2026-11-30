$(document).ready(function () {
    setInterval(function () {
        alert('Please, use me...');
    }, 30000);

    function isPositiveInteger(str) {
        return /^\d+$/.test(str.trim());
    }

    $('#calcForm').on('submit', function (event) {
        event.preventDefault();

        const leftVal = $('#leftInput').val();
        const op = $('#operator').val();
        const rightVal = $('#rightInput').val();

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
});
