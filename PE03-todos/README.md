# Input

The Todos application allows users to enter new tasks through a text input field. Users can press the Submit button to add tasks, mark tasks as completed, delete existing tasks, and select a filter to view different categories of tasks.

# Process

The application uses React Native and a class component to manage state. Each new task is stored as an object containing a title, an index, and a completion status. The addTodo method adds new tasks to the array. The toggleTodo method changes the completion status, while deleteTodo removes selected tasks. The filter function checks the current selection and displays all, active, or completed tasks. Console messages help monitor state changes.

# Output

The application displays the Todos list and updates it when users interact with the buttons. The bottom tab bar provides three filtering options: All, Active, and Complete. The console displays updated task information for testing and debugging.