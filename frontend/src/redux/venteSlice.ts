/* eslint-disable no-empty-pattern */
// venteSlice.tsx
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Vente } from "../types/Vente";
import Axios from "../services/axios";
import { apiUrl } from "../services/api";

interface VenteState {
  ventes: Vente[];
  isLoading: boolean;
  error: string | null;
}

const venteurl = "/ventes"

export const getVentes = createAsyncThunk(
  "vente/getVente",
  async () => {
    const response = await Axios.get(`${apiUrl}${venteurl}`);
    console.log(response.data);
    return response.data;
  }
);

export const addVentes = createAsyncThunk(
  "vente/addVente",
  async (vente: Vente) => {
    const response = await Axios.post(`${apiUrl}${venteurl}`, vente);
    return response.data;
  }
);

export const getByIdVentes = createAsyncThunk(
  "vente/getByIdVente",
  async (id: number) => {
    const response = await Axios.get(`${apiUrl}${venteurl}/${id}`);
    return response.data;
  }
);

export const updateVentes = createAsyncThunk(
  "vente/updateVente",
  async ({ id, vente }: { id: number; vente: Vente }) => {
    const response = await Axios.patch(`${apiUrl}${venteurl}/${id}`, vente);
    return response.data;
  }
);

export const deleteVentes = createAsyncThunk(
  "vente/deleteVente",
  async (id: number) => {
    const response = await Axios.delete(`${apiUrl}${venteurl}/${id}`);
    return response.data;
  }
);

const initialState: VenteState = {
  ventes: [],
  isLoading: false,
  error: null,
};

const venteSlice = createSlice({
  name: "vente",
  initialState,
  reducers: {
    setVente(state, action: PayloadAction<Vente[]>) {
      state.ventes = action.payload;
    },
    addVente(state, action: PayloadAction<Vente>) {
      state.ventes.push(action.payload);
    },
    deleteVente(state, action: PayloadAction<number>) {
      state.ventes = state.ventes.filter(
        (vente) => vente.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder
      // getVentes
      .addCase(getVentes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getVentes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ventes = action.payload;
      })
      .addCase(getVentes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la récupération des vente";
      })
      // addVentes
      .addCase(addVentes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addVentes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ventes.push(action.payload);
      })
      .addCase(addVentes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de l'ajout du vente";
      })
      // getByIdVentes
      .addCase(getByIdVentes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getByIdVentes.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(getByIdVentes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la récupération du vente";
      })
      // updateVentes
      .addCase(updateVentes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateVentes.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.ventes.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
            state.ventes[index] = action.payload;
        }
      })
      .addCase(updateVentes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la mise à jour du produit";
      })
      // deleteVentes
      .addCase(deleteVentes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteVentes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ventes = state.ventes.filter(
          (vente) => vente.id !== action.meta.arg
        );
      })
      .addCase(deleteVentes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la suppression du produit";
      });
  },
});

export const { setVente, addVente, deleteVente } = venteSlice.actions;

export default venteSlice.reducer;
