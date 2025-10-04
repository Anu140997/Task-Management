import { createSlice } from '@reduxjs/toolkit';

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
      tasks: [],
      model : false,
      page: 1,
      pageSize: 10,
      totalTasks: 0,
      filter: { status: 'All', search: '' },
      sortBy: 'dueDate',
      sortOrder: 'asc',
      searchResults: [],
      loading: false,
      error: null,
      darkMode: false,
    },

  reducers: {
    setIsModalOpen: (state, action) => {
      state.model = action.payload;
    },
    setFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },              
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setDarkMode: (state, action) => {
      state.darkMode = action.payload;
    },
    },
  
  extraReducers: (builder) => {
    builder
      .addCase('tasks/fetchTasks/pending', (state) => {
        state.loading = true;
        state.error = null;
        })
        .addCase('tasks/fetchTasks/fulfilled', (state, action) => {
            state.loading = false;
            state.tasks = action.payload;
            state.totalTasks = action.payload.length;
        })
        .addCase('tasks/fetchTasks/rejected', (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        })
      .addCase('tasks/addTask/pending', (state) => {
        state.loading = true;
        state.error = null;
        })
        .addCase('tasks/addTask/fulfilled', (state, action) => {
            state.loading = false;
            state.tasks.push(action.payload);
            state.totalTasks += 1;
        })
        .addCase('tasks/addTask/rejected', (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        })
        .addCase('tasks/editTask/pending', (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase('tasks/editTask/fulfilled', (state, action) => {
            state.loading = false;
            const index = state.tasks.findIndex(task => task.id === action.payload.id); 
            if (index !== -1) {
                state.tasks[index] = action.payload;
            }
        })
        .addCase('tasks/editTask/rejected', (state, action) => {
            state.loading = false;  
            state.error = action.error.message;
        })
        .addCase('tasks/deleteTask/pending', (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase('tasks/deleteTask/fulfilled', (state, action) => {
            state.loading = false;
            state.tasks = state.tasks.filter(task => task.id !== action.payload);
            state.totalTasks -= 1;
        })
        .addCase('tasks/deleteTask/rejected', (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        }); 
    }
});

const priorityOrder = { High: 1, Medium: 2, Low: 3 };

export const selectFilteredTasks = (state) => {
  const { tasks, filter, sortBy } = state.tasks;
  let filtered = tasks;
  if (filter.status && filter.status !== 'All') {
    filtered = filtered.filter(task => task.status === filter.status);
  }
  if (filter.priority && filter.priority !== 'All') {
    filtered = filtered.filter(task => task.priority === filter.priority);
  }
  if (filter.search) {
    filtered = filtered.filter(task =>
      task.title.toLowerCase().includes(filter.search.toLowerCase()) ||
      task.description.toLowerCase().includes(filter.search.toLowerCase())
    );
  }
  if (sortBy === 'dueDate') {
    filtered = filtered.slice().sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  } else if (sortBy === 'priority') {
    filtered = filtered.slice().sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  }
  return filtered;
};

export const { addTask, editTask, deleteTask, setIsModalOpen, setFilter, setSortBy, setDarkMode } = taskSlice.actions;

export default taskSlice.reducer;