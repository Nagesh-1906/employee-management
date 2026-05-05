const STORAGE_KEY = 'employee-management.employees'

const starterEmployees = [
  {
    id: '1',
    name: 'Aarav Sharma',
    designation: 'Frontend Developer',
    department: 'Engineering',
    salary: 72000,
  },
  {
    id: '2',
    name: 'Maya Iyer',
    designation: 'HR Manager',
    department: 'Human Resources',
    salary: 68000,
  },
  {
    id: '3',
    name: 'Rohan Mehta',
    designation: 'Accountant',
    department: 'Finance',
    salary: 61000,
  },
]

function readEmployees() {
  const saved = localStorage.getItem(STORAGE_KEY)

  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(starterEmployees))
    return [...starterEmployees]
  }

  try {
    return JSON.parse(saved)
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(starterEmployees))
    return [...starterEmployees]
  }
}

function writeEmployees(employees) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
}

function response(data) {
  return Promise.resolve({ data })
}

export const employeeService = {
  getAll() {
    return response(readEmployees())
  },

  getById(id) {
    const employee = readEmployees().find((item) => item.id === String(id))
    return response(employee)
  },

  create(employee) {
    const employees = readEmployees()
    const newEmployee = {
      ...employee,
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      salary: Number(employee.salary),
    }

    employees.push(newEmployee)
    writeEmployees(employees)

    return response(newEmployee)
  },

  update(id, employee) {
    const employees = readEmployees()
    const nextEmployees = employees.map((item) =>
      item.id === String(id)
        ? { ...item, ...employee, id: item.id, salary: Number(employee.salary) }
        : item,
    )
    const updated = nextEmployees.find((item) => item.id === String(id))

    writeEmployees(nextEmployees)

    return response(updated)
  },

  delete(id) {
    const employees = readEmployees().filter((item) => item.id !== String(id))
    writeEmployees(employees)

    return response({ id })
  },
}
