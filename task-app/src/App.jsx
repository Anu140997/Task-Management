
import './App.css';
import TaskList from './components/TaskList';
import TaskAnalytics from './Dashboard/TaskAnalytics';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskAnalytics />} />
        <Route path="/tasklist" element={<TaskList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
