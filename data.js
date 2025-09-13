const Todo = mongoose.model('Todo', todoSchema);

// Find all documents
const todos = await Todo.find();

// Find documents that match a specific condition
const completedTodos = await Todo.find({ completed: true });

// Find a single document
const singleTodo = await Todo.findOne({ _id: todoId });