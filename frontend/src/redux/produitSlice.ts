// produitSlice.tsx
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Produit } from "../types/Produit";
import Axios from "../services/axios";
import { apiUrl } from "../services/api";

interface ProduitState {
  produits: Produit[];
  isLoading: boolean;
  error: string | null;
}

const produiturl = "/produits";

export const getProduits = createAsyncThunk(
  "produit/getProduit",
  async () => {
    const response = await Axios.get(`${apiUrl}${produiturl}`);
    return response.data;
  }
);

export const addProduits = createAsyncThunk(
  "produit/addProduit",
  async (produit: Produit) => {
    const response = await Axios.post(`${apiUrl}${produiturl}`, produit);
    return response.data;
  }
);

export const getByIdProduits = createAsyncThunk(
  "produit/getByIdProduit",
  async (id: number) => {
    const response = await Axios.get(`${apiUrl}${produiturl}/${id}`);
    return response.data;
  }
);

export const updateProduits = createAsyncThunk(
  "produit/updateProduit",
  async ({ id, produit }: { id: number; produit: Produit }) => {
    const response = await Axios.patch(`${apiUrl}${produiturl}/${id}`, produit);
    return response.data;
  }
);

export const deleteProduits = createAsyncThunk(
  "produit/deleteProduit",
  async (id: number) => {
    const response = await Axios.delete(`${apiUrl}${produiturl}/${id}`);
    return response.data;
  }
);

const initialState: ProduitState = {
  produits: [],
  isLoading: false,
  error: null,
};

const produitSlice = createSlice({
  name: "produit",
  initialState,
  reducers: {
    setProduits(state, action: PayloadAction<Produit[]>) {
      state.produits = action.payload;
    },
    addProduit(state, action: PayloadAction<Produit>) {
      state.produits.push(action.payload);
    },
    deleteProduit(state, action: PayloadAction<number>) {
      state.produits = state.produits.filter(
        (produit) => produit.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder
      // getProduits
      .addCase(getProduits.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getProduits.fulfilled, (state, action) => {
        state.isLoading = false;
        state.produits = action.payload;
      })
      .addCase(getProduits.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la récupération des produits";
      })
      // addProduits
      .addCase(addProduits.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addProduits.fulfilled, (state, action) => {
        state.isLoading = false;
        state.produits.push(action.payload);
      })
      .addCase(addProduits.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de l'ajout du produit";
      })
      // getByIdProduits
      .addCase(getByIdProduits.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getByIdProduits.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(getByIdProduits.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la récupération du produit";
      })
      // updateProduits
      .addCase(updateProduits.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProduits.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.produits.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.produits[index] = action.payload;
        }
      })
      .addCase(updateProduits.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la mise à jour du produit";
      })
      // deleteProduits
      .addCase(deleteProduits.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteProduits.fulfilled, (state, action) => {
        state.isLoading = false;
        state.produits = state.produits.filter(
          (produit) => produit.id !== action.meta.arg
        );
      })
      .addCase(deleteProduits.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la suppression du produit";
      });
  },
});

export const { setProduits, addProduit, deleteProduit } = produitSlice.actions;

export default produitSlice.reducer;
