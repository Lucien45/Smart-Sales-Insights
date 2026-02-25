import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Categorie } from "../types/Categorie";
import Axios from "../services/axios";
import { apiUrl } from "../services/api";

interface CategorieState {
    categories: Categorie [];
    isLoading: boolean;
    error: string | null;
}

const categorieurl = "/categories";

export const getCategories = createAsyncThunk(
  "categorie/getCategorie",
  async () => {
    const response = await Axios.get(`${apiUrl}${categorieurl}`);
    console.log(response.data);
    return response.data;
  }
);

export const addCategories = createAsyncThunk(
  "categorie/addCategorie",
  async (categorie: Categorie) => {
    const response = await Axios.post(`${apiUrl}${categorieurl}`, categorie);
    return response.data;
  }
);

export const getByIdCategories = createAsyncThunk(
  "categorie/getByIdCategorie",
  async (id: number) => {
    const response = await Axios.get(`${apiUrl}${categorieurl}/${id}`);
    return response.data;
  }
);

export const updateCategories = createAsyncThunk(
  "categorie/updateCategorie",
  async ({ id, categorie }: { id: number; categorie: Categorie }) => {
    const response = await Axios.patch(`${apiUrl}${categorieurl}/${id}`, categorie);
    return response.data;
  }
);

export const deleteCategories = createAsyncThunk(
  "categorie/deleteCategorie",
  async (id: number) => {
    const response = await Axios.delete(`${apiUrl}${categorieurl}/${id}`);
    return response.data;
  }
);

const initialState: CategorieState = {
    categories: [],
    isLoading: false,
    error: null,
}

const categorieSlice = createSlice({
    name: "categorie",
    initialState,
    reducers: {
        setCategories(state, action: PayloadAction<Categorie[]>) {
            state.categories = action.payload
        },
        addCategorie(state, action: PayloadAction<Categorie>) {
            state.categories.push(action.payload);
        },
        deleteCategorie(state, action: PayloadAction<number>) {
            state.categories = state.categories.filter(
                (categorie) => categorie.id !== action.payload
            );
        },
    },
    extraReducers: (builder) => {
        builder
            // getCategories
            .addCase(getCategories.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getCategories.fulfilled, (state, action) => {
            state.isLoading = false;
            state.categories = action.payload;
            })
            .addCase(getCategories.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message || "Erreur lors de la récupération des categorie";
            })
            // addCategories
            .addCase(addCategories.pending, (state) => {
            state.isLoading = true;
            state.error = null;
            })
            .addCase(addCategories.fulfilled, (state, action) => {
            state.isLoading = false;
            state.categories.push(action.payload);
            })
            .addCase(addCategories.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message || "Erreur lors de l'ajout du produit";
            })
            // getByIdCategories
            .addCase(getByIdCategories.pending, (state) => {
            state.isLoading = true;
            state.error = null;
            })
            .addCase(getByIdCategories.fulfilled, (state) => {
            state.isLoading = false;
            })
            .addCase(getByIdCategories.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message || "Erreur lors de la récupération du produit";
            })
            // updateCategories
            .addCase(updateCategories.pending, (state) => {
            state.isLoading = true;
            state.error = null;
            })
            .addCase(updateCategories.fulfilled, (state, action) => {
            state.isLoading = false;
            const index = state.categories.findIndex((p) => p.id === action.payload.id);
            if (index !== -1) {
                state.categories[index] = action.payload;
            }
            })
            .addCase(updateCategories.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message || "Erreur lors de la mise à jour du produit";
            })
            // deleteCategories
            .addCase(deleteCategories.pending, (state) => {
            state.isLoading = true;
            state.error = null;
            })
            .addCase(deleteCategories.fulfilled, (state, action) => {
            state.isLoading = false;
            state.categories = state.categories.filter(
                (categorie) => categorie.id !== action.meta.arg
            );
            })
            .addCase(deleteCategories.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message || "Erreur lors de la suppression du produit";
            });
    },
});

export const { setCategories, addCategorie, deleteCategorie } = categorieSlice.actions;

export default categorieSlice.reducer;