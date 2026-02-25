import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import { getProduits } from "../../redux/produitSlice";

const TableProduits: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { produits, isLoading, error } = useSelector((state: RootState) => state.produit);

  useEffect(() => {
    dispatch(getProduits());
  }, [dispatch]);

  return (
    <div>
      <h3>Produits disponible</h3>
      {isLoading && (
        <span className="text-xs text-muted-foreground">
          Chargement des produits...
        </span>
      )}

      {error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
          {error}
        </p>
      )}
      <table className="w-full bg-white">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-2">Nom produit</th>
            <th className="p-2 text-center">Prix unité</th>
            <th className="p-2 text-center">Stock</th>
            <th className="p-2 text-left">Categorie</th>
          </tr>
        </thead>
        <tbody>
        {produits.length === 0 && !isLoading ? (
          <tr>
            <td
              colSpan={4}
              className="px-3 py-6 text-center text-xs text-muted-foreground"
            >
              Aucun produit pour le moment. Cliquez sur &laquo; Nouveau produit &raquo; pour en ajouter.
            </td>
          </tr>
        ) : (
          produits.map((produit) => (
            <tr key={produit.id} className="border-b hover:bg-gray-50">
              <td className="p-2">{produit.nom}</td>
              <td className="p-2 text-center">{produit.prix} Ar</td>
              <td className="p-2 text-center">{produit.stock}</td>
              <td className="p-2">{produit.idCategorie.nom}</td>
            </tr>
          ))
        )}
        </tbody>
      </table>
    </div>
  );
};

export default TableProduits;
