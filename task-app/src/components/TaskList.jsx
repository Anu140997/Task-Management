import moment from 'moment';
import React, { useState, useEffect } from 'react';
import AddTask from './AddTask';
import TaskListMessageModal from './TaskListMessageModal';
import { useSelector, useDispatch } from 'react-redux';
import { setIsModalOpen, setFilter, setSortBy, selectFilteredTasks, setDarkMode } from '../redux/taskSlice';
import { fetchTasks, editTask, deleteTask } from '../redux/taskAction';


const initialTasks = [
  {
    id: 1,
    title: 'Design homepage',
    description: 'Create a modern homepage layout',
    dueDate: '2025-10-10',
    priority: 'High',
    status: 'Pending',
  },
  {
    id: 2,
    title: 'Write documentation',
    description: 'Document all API endpoints',
    dueDate: '2025-10-08',
    priority: 'Medium',
    status: 'In Progress',
  },
  {
    id: 3,
    title: 'Fix login bug',
    description: 'Resolve login issue for new users',
    dueDate: '2025-10-05',
    priority: 'High',
    status: 'Completed',
  },
  {
    id: 4,
    title: 'Update dependencies',
    description: 'Upgrade to latest React and Vite',
    dueDate: '2025-10-12',
    priority: 'Low',
    status: 'Pending',
  },
  {
    id: 5,
    title: 'Add user profile',
    description: 'Implement user profile page',
    dueDate: '2025-10-15',
    priority: 'Medium',
    status: 'In Progress',
  },
  {
    id: 6,
    title: 'Refactor dashboard',
    description: 'Improve dashboard performance',
    dueDate: '2025-10-20',
    priority: 'Low',
    status: 'Pending',
  },
];

const statusOptions = ['All', 'Pending', 'In Progress', 'Completed'];
const priorityOptions = ['All', 'High', 'Medium', 'Low'];
const sortOptions = [
  { value: 'dueDate', label: 'Due Date' },
];


const PAGE_SIZE = 10;

const TaskList = () => {
  const dispatch = useDispatch();
  const isModalOpen = useSelector(state => state.tasks.model);
  const darkMode = useSelector(state => state.tasks.darkMode);
  const tasks = useSelector(selectFilteredTasks);
  const [page, setPage] = useState(1);
  const [editTask, setEditTask] = useState(null);
  const [modal, setModal] = useState({ isOpen: false, type: 'success', message: '' });
  const statusFilter = useSelector(state => state.tasks.filter.status);
  const priorityFilter = useSelector(state => state.tasks.filter.priority || 'All');
  const searchTerm = useSelector(state => state.tasks.filter.search);
  const sortBy = useSelector(state => state.tasks.sortBy);

  // Pagination
  const totalPages = Math.ceil(tasks.length / PAGE_SIZE);
  const paginatedTasks = tasks.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleStatusChange = (e) => {
    dispatch(setFilter({ status: e.target.value }));
    setPage(1);
  };

  const handlePriorityChange = (e) => {
    dispatch(setFilter({ priority: e.target.value }));
    setPage(1);
  };

  const handleSortChange = (e) => {
    dispatch(setSortBy(e.target.value));
    setPage(1);
  };

  const handleSearchChange = (e) => {
    dispatch(setFilter({ search: e.target.value }));
    setPage(1);
  };

  const handlePrevPage = () => {
    setPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteTask(id)).unwrap();
      setModal({ isOpen: true, type: 'success', message: 'Task deleted successfully!' });
    } catch (error) {
      setModal({ isOpen: true, type: 'error', message: 'Failed to delete task.' });
    }
  };

  return (
  <div className={darkMode ? "p-8 bg-gray-900 text-white rounded-lg shadow-md" : "p-8 bg-white text-gray-900 rounded-lg shadow-md"}>
      <div className="flex justify-end mb-4">
        <button
          className={darkMode ? "px-4 py-2 rounded bg-gray-700 text-white font-medium" : "px-4 py-2 rounded bg-gray-200 text-gray-700 font-medium"}
          onClick={() => dispatch(setDarkMode(!darkMode))}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    <AddTask
      isOpen={isModalOpen || !!editTask}
      onClose={() => { dispatch(setIsModalOpen(false)); setEditTask(null);  }}
      editTask={editTask}
      showMessage={(type, message) => setModal({ isOpen: true, type, message })}
    />
    <TaskListMessageModal
      isOpen={modal.isOpen}
      type={modal.type}
      message={modal.message}
      onClose={() => setModal({ ...modal, isOpen: false })}
    />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Task List</h2>
        </div>
        <button
          className="bg-violet-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-violet-700"
          onClick={() => dispatch(setIsModalOpen(true))}
        >
          Add Task
        </button>
      </div>
      <div className="flex flex-col md:flex-row justify-end items-center gap-4 mb-4">
        <div className="w-full md:w-1/3">
          <label className={darkMode ? "block text-sm font-medium text-gray-300 mb-1" : "block text-sm font-medium text-gray-700 mb-1"}>Search</label>
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by title or description"
            className="border rounded px-2 py-1 w-full"
          />
        </div>
        <div>
          <label className={darkMode ? "block text-sm font-medium text-gray-300 mb-1" : "block text-sm font-medium text-gray-700 mb-1"} >Filter by Status</label>
          <select value={statusFilter} onChange={handleStatusChange} className="border rounded px-2 py-1">
            {statusOptions.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div>
            <label className={darkMode ? "block text-sm font-medium text-gray-300 mb-1" : "block text-sm font-medium text-gray-700 mb-1"} >Filter by Priority</label>

          <select value={priorityFilter} onChange={handlePriorityChange} className="border rounded px-2 py-1">
            {priorityOptions.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className={darkMode ? "min-w-full divide-y divide-gray-700 bg-gray-900" : "min-w-full divide-y divide-gray-200 bg-white"}>
          <thead className={darkMode ? "bg-gray-800" : "bg-gray-50"}>
            <tr>
              <th className={darkMode ? "px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider" : "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"}>S.No</th>
              <th className={darkMode ? "px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider" : "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"}>Title</th>
              <th className={darkMode ? "px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider" : "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"}>Description</th>
              <th className={darkMode ? "px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider" : "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"}>Due Date</th>
              <th className={darkMode ? "px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider" : "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"}>Priority</th>
              <th className={darkMode ? "px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider" : "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"}>Status</th>
              <th className={darkMode ? "px-6 py-3" : "px-6 py-3"}></th>
            </tr>
          </thead>
          <tbody className={darkMode ? "bg-gray-900 divide-y divide-gray-700" : "bg-white divide-y divide-gray-200"}>
            {paginatedTasks.map((task, idx) => (
              <tr key={task.id}>
                <td className={darkMode ? "px-6 py-4 whitespace-nowrap text-white" : "px-6 py-4 whitespace-nowrap text-gray-700"}>{(page - 1) * PAGE_SIZE + idx + 1}</td>
                <td className={darkMode ? "px-6 py-4 whitespace-nowrap font-semibold text-white" : "px-6 py-4 whitespace-nowrap font-semibold text-gray-900"}>{task.title}</td>
                <td className={darkMode ? "px-6 py-4 whitespace-nowrap text-white" : "px-6 py-4 whitespace-nowrap text-gray-700"}>{task.description}</td>
                <td className={darkMode ? "px-6 py-4 whitespace-nowrap text-white" : "px-6 py-4 whitespace-nowrap text-gray-700"}>{
                  task.dueDate ? moment(task.dueDate, ["DD-MM-YY", "DD-MM-YYYY", "YYYY-MM-DD"]).format("DD-MM-YYYY") : ''
                }</td>
                <td className={darkMode ? "px-6 py-4 whitespace-nowrap text-white" : "px-6 py-4 whitespace-nowrap text-gray-700"}>{task.priority}</td>
                <td className={
                  `px-6 py-4 whitespace-nowrap font-semibold ` +
                  (task.status === 'Pending' ? 'text-red-500' :
                   task.status === 'In Progress' ? 'text-orange-500' :
                   task.status === 'Completed' ? 'text-green-500' : 'text-gray-700')
                }>
                  {task.status}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {task.status !== 'Completed' ? (
                    <>
                      <span className="text-violet-600 font-medium cursor-pointer hover:underline mr-4" onClick={() => setEditTask(task)}>Edit</span>
                      <span className="text-red-600 font-medium cursor-pointer hover:underline" onClick={() => handleDelete(task.id)}>Delete</span>
                    </>
                  ) : (
                    <>

                    <span className="text-gray-400 font-medium mr-4 cursor-not-allowed">Edit</span>
                     <span className="text-gray-400 font-medium mr-4 cursor-not-allowed">Delete</span>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className={`px-4 py-2 rounded-lg font-medium ${page === 1 ? 'bg-gray-200 text-gray-400' : 'bg-violet-600 text-white hover:bg-violet-700'}`}
        >
          Previous
        </button>
        <span className="text-sm text-gray-700">Page {page} of {totalPages}</span>
        <button
          onClick={handleNextPage}
          disabled={page === totalPages}
          className={`px-4 py-2 rounded-lg font-medium ${page === totalPages ? 'bg-gray-200 text-gray-400' : 'bg-violet-600 text-white hover:bg-violet-700'}`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TaskList;