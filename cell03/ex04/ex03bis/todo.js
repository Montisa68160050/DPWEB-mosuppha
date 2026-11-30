$(document).ready(function () {
    const $ftList = $('#ft_list');
    const COOKIE_NAME = 'ft_todo_list_jq';

    function saveTodos() {
        const items = [];
        $ftList.children('div').each(function () {
            items.push($(this).text());
        });
        const jsonStr = encodeURIComponent(JSON.stringify(items));
        const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toUTCString();
        document.cookie = `${COOKIE_NAME}=${jsonStr}; expires=${expires}; path=/`;
    }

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

    function addTodoElement(text, shouldSave = true) {
        const $div = $('<div></div>').text(text);

        $div.on('click', function () {
            if (confirm(`Do you want to remove "${text}"?`)) {
                $(this).remove();
                saveTodos();
            }
        });

        $ftList.prepend($div);

        if (shouldSave) {
            saveTodos();
        }
    }

    $('#newBtn').on('click', function () {
        const task = prompt('Enter a new TO DO:');
        if (task !== null && task.trim() !== '') {
            addTodoElement(task.trim(), true);
        }
    });

    const savedTodos = getSavedTodos();
    for (let i = savedTodos.length - 1; i >= 0; i--) {
        addTodoElement(savedTodos[i], false);
    }
});
