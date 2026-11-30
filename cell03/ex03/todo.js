const ftList = document.getElementById('ft_list');
const newBtn = document.getElementById('newBtn');
const COOKIE_NAME = 'ft_todo_list';

// บันทึกรายการปัจจุบันทั้งหมดลง Cookie (เรียงจากบนลงล่าง)
function saveTodos() {
    const items = [];
    const children = ftList.children;
    for (let i = 0; i < children.length; i++) {
        items.push(children[i].textContent);
    }
    const jsonStr = encodeURIComponent(JSON.stringify(items));
    const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = `${COOKIE_NAME}=${jsonStr}; expires=${expires}; path=/`;
}

// อ่านข้อมูลจาก Cookie
function getSavedTodos() {
    const cookies = document.cookie.split('; ');
    for (let i = 0; i < cookies.length; i++) {
        const [name, value] = cookies[i].split('=');
        if (name === COOKIE_NAME && value) {
            try {
                return JSON.parse(decodeURIComponent(value));
            } catch (e) {
                return [];
            }
        }
    }
    return [];
}

// สร้าง Element <div> ของ To-do และแทรกไว้บนสุดของ #ft_list
function addTodoElement(text, shouldSave = true) {
    const div = document.createElement('div');
    div.textContent = text;

    div.addEventListener('click', function () {
        if (confirm(`Do you want to remove "${text}"?`)) {
            ftList.removeChild(div);
            saveTodos();
        }
    });

    ftList.prepend(div);

    if (shouldSave) {
        saveTodos();
    }
}

// กดปุ่ม New เพื่อเปิดหน้าต่าง prompt
newBtn.addEventListener('click', function () {
    const task = prompt('Enter a new TO DO:');
    if (task !== null && task.trim() !== '') {
        addTodoElement(task.trim(), true);
    }
});

// โหลดรายการจาก Cookie ทันทีที่เปิดหน้าเว็บ
window.addEventListener('DOMContentLoaded', function () {
    const savedTodos = getSavedTodos();
    // วนลูปย้อนกลับเพื่อให้รายการแรกสุดใน Cookie ถูก prepend ขึ้นมาอยู่บนสุดเหมือนเดิม
    for (let i = savedTodos.length - 1; i >= 0; i--) {
        addTodoElement(savedTodos[i], false);
    }
});
