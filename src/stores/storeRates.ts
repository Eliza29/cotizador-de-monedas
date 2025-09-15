import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import { getRates } from '@/services/ratesApi';
import type { Rates } from '@/interface/currency';

export const useCurrencyStore = defineStore('currency', () => {

    const activeTab = ref<'purchase_price' | 'sale_price'>('purchase_price');

    const rates = ref<Rates>({
        purchase_price: 0,
        sale_price: 0
    });

    const fetchCurrencyRates = async () => {
        rates.value = await getRates();
    };

    // Inputs
    const soles = ref(0);
    const dollar = ref(0);


    const rate = () => activeTab.value === 'purchase_price'
        ? rates.value.purchase_price : rates.value.sale_price


    function setFromDollar(val: number) {
        if (!rate()) return
        dollar.value = val
        soles.value = +(val * rate()).toFixed(2)
    }

    function setFromSoles(val: number) {
        if (!rate()) return
        soles.value = val
        dollar.value = +(val / rate()).toFixed(2)
    }

    watch([activeTab, rate], () => {
        if (!rate()) return
        if (dollar.value > 0) {
            setFromDollar(dollar.value)
        } else if (soles.value > 0) {
            setFromSoles(soles.value)
        }
    })

    return {
        rate,
        rates,
        activeTab,
        soles,
        dollar,
        setFromDollar,
        setFromSoles,
        fetchCurrencyRates
    };
});

