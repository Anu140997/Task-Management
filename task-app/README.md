# Task App

A modern React + Redux task management application with filtering, sorting, search, CRUD, dark mode, drag-and-drop (optional), and analytics dashboard.

## Features
- Add, edit, delete tasks
- Filter by status and priority
- Search by title/description
- Sort by due date
- Pagination
- Colored status indicators
- Date validation
- Dark mode toggle (global)
- Success/error modal popups
- Analytics dashboard (ApexCharts)
- Unit tests (React Testing Library)

## Setup Instructions

1. **Install dependencies:**
	 ```sh
	 npm install
	 ```

2. **Start the backend (json-server):**
	 ```sh
	 npx json-server --watch src/db.json --port 3001
	 ```

3. **Start the frontend (Vite):**
	 ```sh
	 npm run dev
	 ```

4. **Run tests:**
	 ```sh
	 npm test
	 ```

## Architecture Overview

- **React**: UI built with functional components and Tailwind CSS for styling.
- **Redux Toolkit**: State management for tasks, filters, sorting, modal, and dark mode.
- **Async Thunks**: API calls for CRUD operations using axios and json-server.
- **Selectors**: Filtering, searching, and sorting logic in Redux selectors.
- **Components**:
	- `TaskList`: Main table view, filter/sort/search, pagination, dark mode toggle, modal integration.
	- `AddTask`: Modal form for add/edit, validation, API integration.
	- `TaskListMessageModal`/`MessageModal`: Success/error popups.
	- `TaskAnalytics`: Dashboard with donut chart (ApexCharts).
- **Routing**: React Router for navigation between dashboard and task list.
- **Testing**: React Testing Library for unit tests.

## Folder Structure
```
task-app/
	src/
		components/
			TaskList.jsx
			AddTask.jsx
			TaskListMessageModal.jsx
			__tests__/
				TaskList.test.jsx
		Dashboard/
			TaskAnalytics.jsx
			taskDashboard.jsx
		common/
			MessageModal.jsx
		redux/
			taskSlice.js
			taskAction.js
		db.json
		...
```

## Customization
- To enable drag-and-drop, install `react-beautiful-dnd` and follow integration steps in `TaskList.jsx`.
- To add more analytics, extend `TaskAnalytics.jsx`.
- To style further, edit Tailwind classes in components.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.
