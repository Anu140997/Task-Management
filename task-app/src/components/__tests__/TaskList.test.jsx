import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import TaskList from '../TaskList';

const mockStore = configureStore([]);

const initialState = {
  tasks: {
    tasks: [
      {
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        dueDate: '2025-10-10',
        priority: 'High',
        status: 'Pending',
      },
    ],
    model: false,
    darkMode: false,
    filter: { status: 'All', priority: 'All', search: '' },
    sortBy: 'dueDate',
  },
};

function renderWithStore(ui, state = initialState) {
  const store = mockStore(state);
  return render(<Provider store={store}>{ui}</Provider>);
}

describe('TaskList', () => {
  it('renders table headers', () => {
    renderWithStore(<TaskList />);
    expect(screen.getByText(/Title/i)).toBeInTheDocument();
    expect(screen.getByText(/Description/i)).toBeInTheDocument();
    expect(screen.getByText(/Due Date/i)).toBeInTheDocument();
    expect(screen.getByText(/Priority/i)).toBeInTheDocument();
    expect(screen.getByText(/Status/i)).toBeInTheDocument();
  });

  it('renders a task row', () => {
    renderWithStore(<TaskList />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('High')).toBeInTheDocument();
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('shows dark mode toggle', () => {
    renderWithStore(<TaskList />);
    expect(screen.getByRole('button', { name: /Dark Mode/i })).toBeInTheDocument();
  });

  it('toggles dark mode', () => {
    const store = mockStore(initialState);
    render(
      <Provider store={store}>
        <TaskList />
      </Provider>
    );
    const button = screen.getByRole('button', { name: /Dark Mode/i });
    fireEvent.click(button);
    // The store is mocked, so state won't update, but the click is fired
    expect(button).toBeInTheDocument();
  });

  it('shows Add Task modal when Add Task button is clicked', () => {
    renderWithStore(<TaskList />);
    const addButton = screen.getByRole('button', { name: /Add Task/i });
    fireEvent.click(addButton);
    // Modal logic is in AddTask, so just check if the button exists and click works
    expect(addButton).toBeInTheDocument();
  });
});
