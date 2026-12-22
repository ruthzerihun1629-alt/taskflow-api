
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

async function fetchTodos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const todos = await response.json();

        console.log('Successfully fetched todos!');
        console.log(todos);

    } catch (error) {
        console.error('Failed to fetch todos:', error.message);
    }
}

fetchTodos();
