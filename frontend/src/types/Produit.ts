import { Categorie } from "./Categorie";

export interface Produit {
  id: number;
  nom: string;
  prix: string | number;
  stock: number;
  idCategorie: Categorie;
}
