import React, {useEffect} from 'react';
import Chart from 'react-apexcharts';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { fetchTasks } from '../redux/taskAction';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';



const TaskAnalytics = () => {
  const tasks = useSelector(state => state.tasks.tasks);
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const overdueTasks = tasks.filter(t => {
    if (!t.dueDate) return false;
    const date = moment(t.dueDate, ["DD-MM-YY", "DD-MM-YYYY", "YYYY-MM-DD"]);
    return date.isBefore(moment(), 'day') && t.status !== 'Completed';
  }).length;
  const navigate = useNavigate();

    const dispatch = useDispatch();

  useEffect(() => {
      dispatch(fetchTasks());
    }, [dispatch]);

  const chartOptions = {
    chart: { type: 'donut' },
    labels: ['Total', 'Completed', 'Overdue'],
    colors: ['#6366f1', '#22c55e', '#ef4444'],
    legend: { show: true, position: 'bottom' },
  };

  console.log(tasks)

  const chartSeries = [totalTasks, completedTasks, overdueTasks];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Task Analytics</h2>
        <button
          className="bg-violet-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-violet-700"
          onClick={() => navigate('/tasklist')}
        >
          Task List
        </button>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-full md:w-1/2">
          <Chart options={chartOptions} series={chartSeries} type="donut" height={250} />
        </div>
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <div className="text-lg font-medium text-gray-700">Total Tasks: <span className="font-bold">{totalTasks}</span></div>
          <div className="text-lg font-medium text-green-600">Completed: <span className="font-bold">{completedTasks}</span></div>
          <div className="text-lg font-medium text-red-500">Overdue: <span className="font-bold">{overdueTasks}</span></div>
        </div>
      </div>
    </div>
  );
};

export default TaskAnalytics;
