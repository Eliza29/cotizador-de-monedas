import { db } from '@/firebase/firebase'
import { doc, getDoc } from "firebase/firestore";
import type { Rates } from '@/interface/currency';


export const getRates = async (): Promise<Rates> => {
    const docId = 'TDmXIypgLKKfNggHHSnw';
    const docRef = doc(db, 'rates', docId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        throw new Error('No se encontró el documento de rates');
    }

    return docSnap.data() as Rates;
};
