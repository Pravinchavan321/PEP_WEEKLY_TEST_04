const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3031;

app.use(express.json());

let tasks = [
    { id: 1, title: "Learn Express", completed: false },
    { id: 2, title: "Build API", completed: true }
];

app.get('/', (req, res) => {
    res.send(`
        <html>
            <head>
                <title>Task Manager API</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    h1 { color: #333; }
                    ul { line-height: 1.6; }
                    code { background: #f4f4f4; padding: 2px 5px; border-radius: 3px; }
                </style>
            </head>
            <body>
                <h1>Task Manager API</h1>
                <p>Welcome! The server is running.</p>
                <h3>Available Endpoints:</h3>
                <ul>
                    <li>GET <code>/tasks</code> - Get all tasks</li>
                    <li>GET <code>/tasks?completed=true</code> - Filter tasks</li>
                    <li>GET <code>/tasks/:id</code> - Get single task</li>
                    <li>POST <code>/tasks</code> - Create task</li>
                    <li>PUT <code>/tasks/:id</code> - Update task</li>
                    <li>DELETE <code>/tasks/:id</code> - Delete task</li>
                    <li>GET <code>/external-tasks</code> - Fetch from JSONPlaceholder (Axios)</li>
                </ul>
            </body>
        </html>
    `);
});

app.get('/tasks', (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
        const isCompleted = completed === 'true';
        const filteredTasks = tasks.filter(task => task.completed === isCompleted);
        return res.json(filteredTasks);
    }
    res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (!task) {
        return res.status(404).send('Task not found');
    }
    res.json(task);
});

app.get('/external-tasks', async (req, res) => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=3');
        res.json(response.data);
    } catch (error) {
        res.status(500).send('Error fetching data from external API');
    }
});

app.post('/tasks', (req, res) => {
    const { title, completed } = req.body;
    const newTask = {
        id: tasks.length + 1,
        title: title,
        completed: completed !== undefined ? completed : false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (!task) {
        return res.status(404).send('Task not found');
    }
    if (req.body.title !== undefined) task.title = req.body.title;
    if (req.body.completed !== undefined) task.completed = req.body.completed;
    res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) {
        return res.status(404).send('Task not found');
    }
    tasks.splice(taskIndex, 1);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});