<template>
  <main class="app-shell">
    <section class="container py-5">
      <div class="d-flex flex-column flex-lg-row justify-content-between gap-3 mb-4">
        <div>
          <p class="text-uppercase text-primary fw-semibold mb-1">Employee Management</p>
          <h1 class="display-6 fw-bold mb-2">Team Directory</h1>
          <p class="text-secondary mb-0">
            Add, update, search, and remove employees from a simple local dashboard.
          </p>
        </div>
        <div class="summary-panel">
          <span class="summary-number">{{ employees.length }}</span>
          <span class="summary-label">employees</span>
        </div>
      </div>

      <div v-if="error" class="alert alert-danger" role="alert">
        {{ error }}
      </div>

      <div class="workspace-grid">
        <aside class="panel">
          <h2 class="h5 fw-bold mb-3">{{ selectedEmployee ? 'Edit employee' : 'Add employee' }}</h2>
          <EmployeeForm
            :employee="selectedEmployee"
            @save="saveEmployee"
            @cancel="selectedEmployee = null"
          />
        </aside>

        <section class="panel">
          <div class="d-flex flex-column flex-md-row justify-content-between gap-3 mb-3">
            <div>
              <h2 class="h5 fw-bold mb-1">Employees</h2>
              <p class="text-secondary mb-0">Records are saved in this browser.</p>
            </div>
            <div class="search-box">
              <i class="bi bi-search"></i>
              <input
                v-model.trim="searchTerm"
                class="form-control"
                type="search"
                placeholder="Search employees"
              />
            </div>
          </div>

          <EmployeeTable
            :employees="filteredEmployees"
            @edit="editEmployee"
            @delete="deleteEmployee"
          />
        </section>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import EmployeeForm from './components/EmployeeForm.vue'
import EmployeeTable from './components/EmployeeTable.vue'
import { employeeService } from './services/employeeService'

const employees = ref([])
const selectedEmployee = ref(null)
const searchTerm = ref('')
const error = ref('')

const filteredEmployees = computed(() => {
  const term = searchTerm.value.toLowerCase()

  if (!term) {
    return employees.value
  }

  return employees.value.filter((employee) =>
    [employee.name, employee.designation, employee.department]
      .join(' ')
      .toLowerCase()
      .includes(term),
  )
})

onMounted(loadEmployees)

async function loadEmployees() {
  try {
    const { data } = await employeeService.getAll()
    employees.value = data
    error.value = ''
  } catch {
    error.value = 'Could not load employees.'
  }
}

async function saveEmployee(employee) {
  try {
    if (selectedEmployee.value) {
      await employeeService.update(selectedEmployee.value.id, employee)
    } else {
      await employeeService.create(employee)
    }

    selectedEmployee.value = null
    await loadEmployees()
  } catch {
    error.value = 'Could not save employee.'
  }
}

function editEmployee(employee) {
  selectedEmployee.value = { ...employee }
}

async function deleteEmployee(employee) {
  const shouldDelete = window.confirm(`Delete ${employee.name}?`)

  if (!shouldDelete) {
    return
  }

  try {
    await employeeService.delete(employee.id)

    if (selectedEmployee.value?.id === employee.id) {
      selectedEmployee.value = null
    }

    await loadEmployees()
  } catch {
    error.value = 'Could not delete employee.'
  }
}
</script>

<style>
:root {
  color: #1f2937;
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #eef2f7;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background:
    linear-gradient(135deg, rgba(30, 64, 175, 0.08), rgba(16, 185, 129, 0.08)),
    #eef2f7;
}

.app-shell {
  min-height: 100vh;
}

.workspace-grid {
  display: grid;
  grid-template-columns: minmax(280px, 0.8fr) minmax(0, 1.4fr);
  gap: 1.5rem;
}

.panel,
.summary-panel {
  background: #ffffff;
  border: 1px solid rgba(148, 163, 184, 0.28);
  border-radius: 8px;
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
}

.panel {
  padding: 1.5rem;
}

.summary-panel {
  align-items: center;
  display: flex;
  gap: 0.75rem;
  min-width: 180px;
  padding: 1rem 1.25rem;
}

.summary-number {
  color: #0d6efd;
  font-size: 2.25rem;
  font-weight: 800;
  line-height: 1;
}

.summary-label {
  color: #64748b;
  font-weight: 600;
}

.search-box {
  align-items: center;
  display: flex;
  max-width: 320px;
  min-width: 240px;
  position: relative;
  width: 100%;
}

.search-box .bi {
  color: #64748b;
  left: 0.9rem;
  position: absolute;
}

.search-box .form-control {
  padding-left: 2.4rem;
}

.btn .bi {
  margin-right: 0.35rem;
}

.btn-sm .bi {
  margin-right: 0;
}

@media (max-width: 991px) {
  .workspace-grid {
    grid-template-columns: 1fr;
  }
}
</style>
