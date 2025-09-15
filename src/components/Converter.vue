<template>
  <section class="md:basis-1/2 flex justify-center items-center">
    <div class="bg-white w-full md:w-[386px] flex flex-col justify-center md:rounded-lg"> 
      
      <!-- Tabs -->
        <Tabs/>

      <!-- Inputs -->
      <div class="px-[55px] pt-[39px] pb-[26px] relative">
        <Input
          id="fromInput"
          :nameCurrency="store.activeTab === 'purchase_price' ? 'Dólares' : 'Soles'"
          floatLabel="Envías"
          :currencySymbol="store.activeTab === 'purchase_price'? '$':'S/.'"
          v-model="inputFrom"  
        />

       <img src="@/assets/arrows.svg" 
            alt="icon arrow"
            class="absolute top-[75px] left-[170px] sm:left-1/2 lg:left-[174px]  z-2 "
            @click="toggleButton"
       >

        <Input
          id="toInput"
          :nameCurrency="store.activeTab === 'purchase_price' ? 'Soles' : 'Dólares'"
          floatLabel="Recibes"
          :currencySymbol="store.activeTab === 'purchase_price'? 'S/.':'$'"
          v-model="inputTo"

        />
      </div>

      <!-- Botón -->
      <div class="px-[55px] pb-[46px]">
        <button class="bg-[#6E46E6] w-full py-2 rounded-lg">
          Iniciar operación
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useCurrencyStore } from '@/stores/storeRates'
import { computed, onMounted, ref } from 'vue'
import Input from './Input.vue'
import Tabs from './Tabs.vue'

const store = useCurrencyStore()


// Input del primer campo: cambia setter según activeTab
const inputFrom = computed({
  get: () => store.activeTab === 'purchase_price' ? store.dollar : store.soles,
  set: (value: number) => {
    if (store.activeTab === 'purchase_price') {
      store.setFromDollar(value)
    } else {
      store.setFromSoles(value)
    }
  }
})

// Input del segundo campo
const inputTo = computed({
  get: () => store.activeTab === 'purchase_price' ? store.soles : store.dollar,
  set: (value: number) => {
    if (store.activeTab === 'purchase_price') {
      store.setFromSoles(value)
    } else {
      store.setFromDollar(value)
    }
  }
})

// función que hace toggle
const toggleButton = () => {
    if (store.activeTab === 'purchase_price') {
      store.activeTab ='sale_price'
    } else {
      store.activeTab = 'purchase_price'
    }
}

onMounted(() => {
  store.fetchCurrencyRates()
})
</script>
