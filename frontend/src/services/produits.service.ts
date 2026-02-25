import { IProduit } from './../../../backend/src/types/Produit';
import Axios from './axios';

const producturl = '/produits';

export const getProducts = async() : Promise<IProduit[]> => {
    const result = await Axios.get(producturl)
    return result.data;
  }
  
  export const createProduct = async (produit: IProduit): Promise<IProduit> => {
    const result = await Axios.post(`${producturl}/create`, produit);
    return result.data;   
  }
  
  export const updateProduct = async (id: number, product: Partial<IProduit>) : Promise<IProduit> => {
    const result = await Axios.put(`${producturl}/${id}`, product);
    return result.data;
  }
  
  export const deleteProduct = async(id: number): Promise<IProduit[]> => {
    const result = await Axios.delete(`${producturl}/${id}`);
    return result.data;
  }