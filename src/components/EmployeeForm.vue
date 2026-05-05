<template>
  <form class="employee-form" @submit.prevent="submitForm">
    <div class="row g-3">
      <div class="col-md-6">
        <label class="form-label" for="name">Name</label>
        <input
          id="name"
          v-model.trim="form.name"
          class="form-control"
          type="text"
          placeholder="Employee name"
          required
        />
      </div>

      <div class="col-md-6">
        <label class="form-label" for="designation">Designation</label>
        <input
          id="designation"
          v-model.trim="form.designation"
          class="form-control"
          type="text"
          placeholder="Job title"
          required
        />
      </div>

      <div class="col-md-6">
        <label class="form-label" for="department">Department</label>
        <select id="department" v-model="form.department" class="form-select" required>
          <option value="" disabled>Select department</option>
          <option>Engineering</option>
          <option>Human Resources</option>
          <option>Finance</option>
          <option>Marketing</option>
          <option>Operations</option>
          <option>Sales</option>
        </select>
      </div>

      <div class="col-md-6">
        <label class="form-label" for="salary">Salary</label>
        <input
          id="salary"
          v-model.number="form.salary"
          class="form-control"
          type="number"
          min="0"
          step="1000"
          placeholder="Annual salary"
          required
        />
      </div>
    </div>

    <div class="d-flex gap-2 justify-content-end mt-4">
      <button
        v-if="isEditing"
        class="btn btn-outline-secondary"
        type="button"
        @click="cancelEdit"
      >
        Cancel
      </button>
      <button class="btn btn-primary" type="submit">
        <i :class="isEditing ? 'bi bi-check2-circle' : 'bi bi-plus-circle'"></i>
        {{ isEditing ? 'Update employee' : 'Add employee' }}
      </button>
    </div>
  </form>
</template>

<script setup>
import { computed, reactive, watch } from 'vue'

const props = defineProps({
  employee: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['save', 'cancel'])

const blankForm = {
  name: '',
  designation: '',
  department: '',
  salary: '',
}

const form = reactive({ ...blankForm })
const isEditing = computed(() => Boolean(props.employee))

watch(
  () => props.employee,
  (employee) => {
    Object.assign(form, employee ? { ...employee } : { ...blankForm })
  },
  { immediate: true },
)

function submitForm() {
  emit('save', { ...form, salary: Number(form.salary) })
  Object.assign(form, { ...blankForm })
}

function cancelEdit() {
  Object.assign(form, { ...blankForm })
  emit('cancel')
}
</script>
