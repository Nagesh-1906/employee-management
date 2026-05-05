# Employee Management System

A simple Employee Management dashboard built with Vue 3, Vite, Bootstrap, and Bootstrap Icons.

![Employee Management Dashboard](docs/images/dashboard-preview.svg)

## Features

- Add new employees with name, designation, department, and salary
- Edit existing employee records
- Delete employee records
- Search employees by name, designation, or department
- Browser-based local storage, so records stay saved on the same browser
- Responsive dashboard layout

## Tech Stack

- Vue 3
- Vite
- Bootstrap 5
- Bootstrap Icons

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
employee-mgmt/
|-- docs/images/
|-- src/
|   |-- components/
|   |   |-- EmployeeForm.vue
|   |   `-- EmployeeTable.vue
|   |-- services/
|   |   `-- employeeService.js
|   |-- App.vue
|   `-- main.js
|-- index.html
|-- package.json
`-- vite.config.js
```

## Notes

This app uses `localStorage` for employee data. It does not require a backend server or database.
