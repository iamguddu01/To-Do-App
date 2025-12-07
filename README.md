# Todo List App

A modern, object-oriented Todo List application built with vanilla JavaScript, featuring persistent local storage and a clean, intuitive user interface.

## 🚀 Features

- ✅ **Add Tasks** - Create new tasks with a minimum of 3 characters
- ✅ **Mark as Complete** - Toggle task completion status with checkboxes
- ✅ **Edit Tasks** - Update task descriptions inline
- ✅ **Delete Tasks** - Remove tasks you no longer need
- ✅ **Filter Tasks** - View All, Pending, or Completed tasks
- ✅ **Persistent Storage** - All tasks are saved to browser's localStorage
- ✅ **Keyboard Support** - Press Enter to quickly add tasks
- ✅ **Responsive Design** - Modern UI with smooth interactions

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox
- **Vanilla JavaScript (ES6+)** - Object-oriented programming with classes
- **LocalStorage API** - Client-side data persistence

## 📁 Project Structure

```
ToDoApp/
├── index.html      # Main HTML structure
├── app.js          # Application logic (OOP classes)
├── style.css       # Styling and layout
└── README.md       # Project documentation
```

## 🏗️ Architecture

The application follows an Object-Oriented Programming (OOP) approach with three main classes:

1. **Task Class** - Represents individual task objects with properties:
   - `id` - Unique identifier
   - `description` - Task text
   - `isCompleted` - Completion status

2. **TaskManager Class** - Manages task operations:
   - Create, delete, edit, and toggle tasks
   - Filter tasks by status
   - Handle localStorage operations

3. **UiHandler Class** - Manages user interface:
   - Event listeners for user interactions
   - Dynamic rendering of tasks
   - Filter button management

## 🎯 How to Use

1. **Add a Task**
   - Type your task in the input field (minimum 3 characters)
   - Click "Add" button or press Enter

2. **Complete a Task**
   - Click the checkbox next to a task to mark it as completed
   - Completed tasks show with a strikethrough effect

3. **Edit a Task**
   - Click the "Edit" button on any task
   - Enter the new description in the prompt

4. **Delete a Task**
   - Click the "Delete" button on any task

5. **Filter Tasks**
   - Click "All" to see all tasks
   - Click "Pending" to see only incomplete tasks
   - Click "Completed" to see only finished tasks

## 💾 Data Persistence

All tasks are automatically saved to the browser's localStorage. Your tasks will persist even after closing the browser, making it perfect for daily task management.

## 🎨 UI Features

- Dark theme with modern color scheme
- Smooth transitions and hover effects
- Visual feedback for completed tasks
- Active filter button highlighting
- Clean and minimal design

## 📝 Code Highlights

- **Unique ID Generation**: Uses timestamp and random string for unique task IDs
- **Event Delegation**: Efficient event handling for dynamically created elements
- **Data Validation**: Input validation for task descriptions
- **Modular Design**: Separation of concerns with dedicated classes

## 🔧 Browser Compatibility

Works on all modern browsers that support:
- ES6+ JavaScript features
- LocalStorage API
- CSS Flexbox`

## 👨‍💻 Author

Built as a practice project to demonstrate OOP concepts and localStorage usage in vanilla JavaScript.

---

**Note**: This is a client-side only application. All data is stored locally in your browser.

