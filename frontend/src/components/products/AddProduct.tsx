/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from 'react';
import { Input } from '../ui/input';

import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../redux/store";
import { getCategories, addCategories } from "../../redux/categorieSlice";
import { addProduits } from '../../redux/produitSlice';


export const AddProduct: React.FC<{ onProductAdded: () => void }> = ({ onProductAdded }) => {
  const [nomProduit, setNomProduit] = useState('');
  const [categorie, setCategorie] = useState<number | 'new'>('new');
  const [nouvelleCategorie, setNouvelleCategorie] = useState('');
  const [prix, setPrix] = useState<number>(0);
  const [stock, setStock] = useState<number>(0);

  const dispatch = useDispatch<AppDispatch>();

  const { categories, isLoading } = useSelector(
    (state: RootState) => state.categorie
  );


  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nomProduit || prix <= 0 || stock <= 0) {
      alert('Veuillez remplir tous les champs correctement.');
      return;
    }

    try {
      let categorieId = categorie;

      if (categorie === 'new') {
        const result = await dispatch(
          addCategories({ nom: nouvelleCategorie } as any)
        ).unwrap();
        
        categorieId = result.id;        
      }

      await dispatch(
        addProduits({
          nom: nomProduit,
          idCategorie: categorieId,
          prix,
          stock,
        } as any)
      ).unwrap();

      alert('Produit ajouté avec succès !');
      setNomProduit('');
      setCategorie('new');
      setNouvelleCategorie('');
      setPrix(0);
      setStock(0);

      onProductAdded();
    } catch (error) {
      console.error('Erreur lors de l’ajout du produit:', error);
      alert('Erreur lors de l’ajout du produit.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">
          Nom du produit
        </label>
        <Input
          type="text"
          value={nomProduit}
          onChange={(e) => setNomProduit(e.target.value)}
          placeholder="Ex : Ordinateur portable"
          required
        />
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Catégorie
          </label>
          <select
            value={categorie}
            onChange={(e) =>
              setCategorie(e.target.value === 'new' ? 'new' : Number(e.target.value))
            }
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm"
          >
            <option value="new">Créer une nouvelle catégorie</option>
            {!isLoading &&
              categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nom}
                </option>
              ))}
          </select>
        </div>

        {categorie === 'new' && (
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">
              Nouvelle catégorie
            </label>
            <Input
              type="text"
              value={nouvelleCategorie}
              onChange={(e) => setNouvelleCategorie(e.target.value)}
              placeholder="Ex : Accessoires"
              disabled={categorie !== 'new'}
              required={categorie === 'new'}
            />
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Prix unitaire (Ariary)
          </label>
          <Input
            type="number"
            value={prix}
            onChange={(e) => setPrix(Number(e.target.value))}
            min={0.01}
            step={0.01}
            required
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Nombre en stock
          </label>
          <Input
            type="number"
            value={stock}
            onChange={(e) => setStock(Number(e.target.value))}
            min={1}
            required
          />
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Ajouter le produit
        </button>
      </div>
    </form>
  );
};
