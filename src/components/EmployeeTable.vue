<template>
  <div class="table-responsive">
    <table class="table align-middle">
      <thead>
        <tr>
          <th>Name</th>
          <th>Designation</th>
          <th>Department</th>
          <th>Salary</th>
          <th class="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="employees.length === 0">
          <td class="empty-state" colspan="5">No employees found.</td>
        </tr>
        <tr v-for="employee in employees" :key="employee.id">
          <td class="fw-semibold">{{ employee.name }}</td>
          <td>{{ employee.designation }}</td>
          <td>
            <span class="badge text-bg-light">{{ employee.department }}</span>
          </td>
          <td>{{ formatSalary(employee.salary) }}</td>
          <td>
            <div class="d-flex gap-2 justify-content-end">
              <button
                class="btn btn-sm btn-outline-primary"
                type="button"
                title="Edit employee"
                @click="$emit('edit', employee)"
              >
                <i class="bi bi-pencil-square"></i>
              </button>
              <button
                class="btn btn-sm btn-outline-danger"
                type="button"
                title="Delete employee"
                @click="$emit('delete', employee)"
              >
                <i class="bi bi-trash3"></i>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  employees: {
    type: Array,
    required: true,
  },
})

defineEmits(['edit', 'delete'])

const salaryFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function formatSalary(value) {
  return salaryFormatter.format(Number(value || 0))
}
</script>

<style scoped>
.table {
  margin-bottom: 0;
}

.empty-state {
  color: #6c757d;
  padding: 2rem;
  text-align: center;
}
</style>
