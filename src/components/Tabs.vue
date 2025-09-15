<template>
    <div class="flex pt-[21px] text-center text-xs leading-snug border-b-2 border-[#E7E7ED]">
        <div class="w-1/2">
            <button
                @click="store.activeTab = 'purchase_price'"
                :class="store.activeTab === 'purchase_price' ? 'text-[#2F00FF] border-b-2 border-[#2F00FF]' : 'text-[#717191] border-0'"
                class="pb-[5px] focus:outline-none"
            >
            <p>Dólar compra</p> 
            <p class="font-semibold">{{ store.rates.purchase_price }}</p>
            </button>
        </div>
        <div class="w-1/2">
            <button
                @click="store.activeTab = 'sale_price'"
                :class="store.activeTab === 'sale_price' ? 'text-[#2F00FF] border-b-2 border-[#2F00FF]' : 'text-[#717191] border-0'"
                class="pb-[5px] focus:outline-none"
            >
            <p>Dólar venta</p> 
            <p class="font-semibold">{{ store.rates.sale_price }}</p>
            </button>
        </div>
    </div>
</template>
<script setup lang="ts">
import { useCurrencyStore } from '@/stores/storeRates'

const store = useCurrencyStore()

</script>