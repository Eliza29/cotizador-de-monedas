<template>
  <div class="relative w-full mb-[21px]">
    <!-- Input con prefijo -->
    <div class="flex h-12 w-full overflow-hidden rounded-lg border border-[#6E46E6]">
      <span
        class="flex items-center justify-center bg-[#F3F3F6] text-sm text-[#6E46E6] w-[95px]"
      >
        {{ nameCurrency }}
      </span>
      
      <input
        :id="id"
        type="text"
        inputmode="numeric"
        :placeholder="placeholder"
        v-model="localValue"
        @blur="emitChange"
        @keyup.enter="emitChange"
        class="w-full px-2 pt-5 text-[#3D3D67] text-base placeholder-transparent focus:outline-none text-right font-semibold"
      />
    </div>

    <!-- Label flotante -->
    <label
      :for="id"
      class="absolute right-[10px] top-1 text-xs text-[#717191]"
    >
      {{ floatLabel }}
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface Props {
  id: string
  nameCurrency: string
  placeholder?: string
  floatLabel?: string
  modelValue: number
   currencySymbol: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

// valor interno del input
const localValue = ref("")

// sincronizar valor inicial y cuando cambie desde el padre/store
function formatWithSymbol(value: number | null, symbol: string) {
  if (value == null) return ""
  return `${symbol}${value}`
}

watch(
  () => props.modelValue,
  (newVal) => {
    localValue.value = formatWithSymbol(newVal, props.currencySymbol)
  },
  { immediate: true }
)

// emitir cambios hacia el padre/store
function emitChange() {
  if (localValue.value) {
    const numeric = Number(localValue.value.replace(/[^\d.]/g, ""))
    emit("update:modelValue", numeric)
  }
}


</script>


