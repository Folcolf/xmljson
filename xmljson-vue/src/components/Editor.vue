<script setup lang="ts">
import { ref, watch } from "vue"

const { type, modelValue } = defineProps<{
  type?: string
  modelValue: string
}>()
const emit = defineEmits<{ "update:modelValue": (value: string) => void }>()

const content = ref(modelValue)

watch(content, (newValue) => {
  emit("update:modelValue", newValue)
})

watch(
  () => modelValue,
  (newValue) => {
    content.value = newValue
  },
)
</script>

<template>
  <div class="shadow-md bg-white h-full flex">
    <textarea
      v-model="content"
      class="p-4 grow resize-none w-full h-full"
      :placeholder="'Enter ' + (type || 'text') + ' here...'"
      rows="10"
      cols="30"
    ></textarea>
  </div>
</template>
