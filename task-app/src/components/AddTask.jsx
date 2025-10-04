import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, editTask as editTaskThunk } from '../redux/taskAction';
import moment from 'moment';
import { setIsModalOpen } from '../redux/taskSlice';

const schema = yup.object().shape({
  title: yup.string().required('Title is required'),
  description: yup.string().required('Description is required'),
  dueDate: yup.date().required('Due date is required').typeError('Due date is required'),
  priority: yup.string().oneOf(['High', 'Medium', 'Low']).required('Priority is required'),
  status: yup.string().oneOf(['Pending', 'In Progress', 'Completed']).required('Status is required'),
});

const priorities = ['High', 'Medium', 'Low'];
const statuses = ['Pending', 'In Progress', 'Completed'];

const AddTask = ({ isOpen, onClose, editTask, showMessage }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const dispatch = useDispatch();

  useEffect(() => {
  if (isOpen) {
    if (editTask) {
      const formattedTask = {
        ...editTask,
        dueDate: editTask.dueDate
          ? moment(editTask.dueDate, ["DD-MM-YY", "DD-MM-YYYY", "YYYY-MM-DD"]).format("YYYY-MM-DD")
          : ""
      };
      reset(formattedTask);
    } else {
      reset();
    }
  }
}, [isOpen, editTask, reset]);

  const formatDateForApi = (dateStr) => {
    if (!dateStr) return '';
    const m = moment(dateStr, ["YYYY-MM-DD", "DD-MM-YY", "DD-MM-YYYY"]);
    return m.isValid() ? m.format("DD-MM-YY") : '';
  };
  const onSubmit = async (data) => {
    const formattedData = {
      ...data,
      dueDate: formatDateForApi(data.dueDate)
    };
    try {
      if (editTask) {
        await dispatch(editTaskThunk({ ...editTask, ...formattedData })).unwrap();
        showMessage && showMessage('success', 'Task updated successfully!');
      } else {
        await dispatch(addTask(formattedData)).unwrap();
        showMessage && showMessage('success', 'Task added successfully!');
      }
      reset({
        title: '',
        description: '',
        dueDate: '',
        priority: '',
        status: ''
      });
      onClose();
      dispatch(setIsModalOpen(false));
    } catch (error) {
      showMessage && showMessage('error', 'Operation failed.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">{editTask ? 'Edit Task' : 'Add Task'}</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
            <input {...register('title')} className="border rounded px-3 py-2 w-full" placeholder='Task Title' />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea {...register('description')} className="border rounded px-3 py-2 w-full" placeholder='Description' />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
            <input
              type="date"
              {...register('dueDate')}
              className="border rounded px-3 py-2 w-full"
              min={new Date().toISOString().slice(0, 10)}
            />
            {errors.dueDate && <p className="text-red-500 text-xs mt-1">{errors.dueDate.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select {...register('priority')} className="border rounded px-3 py-2 w-full">
              <option value="">Select priority</option>
              {priorities.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            {errors.priority && <p className="text-red-500 text-xs mt-1">{errors.priority.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select {...register('status')} className="border rounded px-3 py-2 w-full">
              <option value="">Select status</option>
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.status && <p className="text-red-500 text-xs mt-1">{errors.status.message}</p>}
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded bg-gray-200 text-gray-700 font-medium">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded bg-violet-600 text-white font-medium hover:bg-violet-700">{editTask ? 'Update Task' : 'Add Task'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTask;