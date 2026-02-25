/* eslint-disable no-empty-pattern */
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Client } from "../types/Client";
import Axios from "../services/axios";
import { apiUrl } from "../services/api";

interface ClientState {
  clients: Client[];
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
}

const clienturl = "/clients";

export const getClients = createAsyncThunk(
  "client/getClient",
  async () => {
    const response = await Axios.get(`${apiUrl}${clienturl}`);
    console.log(response.data);
    
    console.log(response.data);
    return response.data;
  }
);

export const addClients = createAsyncThunk(
  "client/addClient",
  async (client: Client) => {
    const response = await Axios.post(`${apiUrl}${clienturl}`, client);
    console.log(response.data);
    return response.data;
  }
);

export const getByIdClients = createAsyncThunk(
  "client/getByIdClient",
  async (id: number) => {
    const response = await Axios.get(`${apiUrl}${clienturl}/${id}`);
    return response.data;
  }
);

export const updateClients = createAsyncThunk(
  "client/updateClient",
  async ({ id, client }: { id: number; client: Client }) => {
    const response = await Axios.patch(`${apiUrl}${clienturl}/${id}`, client);
    return response.data;
  }
);

export const deleteClients = createAsyncThunk(
  "client/deleteClient",
  async (id: number) => {
    const response = await Axios.delete(`${apiUrl}${clienturl}/${id}`);
    return response.data;
  }
);

const initialState: ClientState = {
  clients: [],
  searchQuery: "",
  isLoading: false,
  error: null,
};

const clientSlice = createSlice({
  name: "client",
  initialState,
  reducers: {
    setClients(state, action: PayloadAction<Client[]>) {
      state.clients = action.payload;
    },

    addClient(state, action: PayloadAction<Client>) {
      state.clients.push(action.payload);
    },

    deleteClient(state, action: PayloadAction<number>) {
      state.clients = state.clients.filter(
        (client) => client.id !== action.payload
      );
    },

    updateClient(state, action: PayloadAction<Client>) {
      const index = state.clients.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state.clients[index] = action.payload;
      }
    },

    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // getClients
      .addCase(getClients.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getClients.fulfilled, (state, action) => {
        state.isLoading = false;
        state.clients = action.payload;
      })
      .addCase(getClients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la récupération des clients";
      })
      // addClients
      .addCase(addClients.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addClients.fulfilled, (state, action) => {
        state.isLoading = false;
        state.clients.push(action.payload);
      })
      .addCase(addClients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de l'ajout du client";
      })
      // getByIdClients
      .addCase(getByIdClients.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getByIdClients.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(getByIdClients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la récupération du client";
      })
      // updateClients
      .addCase(updateClients.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateClients.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.clients.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
            state.clients[index] = action.payload;
        }
      })
      .addCase(updateClients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la mise à jour du client";
      })
      // deleteClients
      .addCase(deleteClients.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteClients.fulfilled, (state, action) => {
        state.isLoading = false;
        state.clients = state.clients.filter(
            (client) => client.id !== action.meta.arg
        );
      })
      .addCase(deleteClients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Erreur lors de la suppression du client";
      });
  },
});

export const { setClients, addClient, deleteClient,updateClient, setSearchQuery } =
  clientSlice.actions;

export default clientSlice.reducer;
