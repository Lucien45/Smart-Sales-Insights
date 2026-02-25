/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addCategories, getCategories } from '../../redux/categorieSlice';
import { AppDispatch, RootState } from '../../redux/store';
import { Input } from '../ui/input';
import { Produit } from '../../types/Produit';
import { updateProduits } from '../../redux/produitSlice';

interface EditProductsProps {
    isOpen: boolean;
    product?: Produit;
    onClose: () => void;
    onProductEdited: () => void;
}

export const EditProduct: React.FC<EditProductsProps> = ({
    isOpen,
    product,
    onClose,
    onProductEdited,
}) => {

    const dispatch = useDispatch<AppDispatch>();

    const { isLoading, categories } = useSelector(
        (state: RootState) => state.categorie
    );

    const [nomProduit, setNomProduit] = useState('');
    const [categorie, setCategorie] = useState<number | 'new'>('new');
    const [nouvelleCategorie, setNouvelleCategorie] = useState('');
    const [prix, setPrix] = useState<string | number>(0);
    const [stock, setStock] = useState<number>(0);


    useEffect(() => {
        if (product) {
          setNomProduit(product.nom);
          setPrix(product.prix);
          setStock(product.stock);
          setCategorie(product.idCategorie?.id ?? 'new');
        }
    }, [product]);

    useEffect(() => {
        dispatch(getCategories());
    }, [dispatch]);

    if (!isOpen || !product) return null;

    const handleSubmitEdit = async (e: React.FormEvent) => {
        e.preventDefault();
    
        try {
          let categorieId = categorie;
    
          if (categorie === 'new') {
            const result = await dispatch(
              addCategories({ nom: nouvelleCategorie } as any)
            ).unwrap();
    
            categorieId = result.id;
          }
    
          await dispatch(
            updateProduits({
              id: product.id,
              produit: {
                nom: nomProduit,
                idCategorie: categorieId,
                prix,
                stock,
              } as any,
            })
          ).unwrap();
    
          onProductEdited();
          onClose();
        } catch (error) {
          console.error(error);
          alert("Erreur lors de la modification du produit");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-xl rounded-xl border bg-card p-4 shadow-lg md:p-6">
                <div className="mb-4 flex items-start justify-between">
                    <h2 className="text-lg font-semibold">Modifier un produit</h2>
                    <button onClick={onClose}>×</button>
                </div>

                <div className="rounded-xl bg-background/60 p-3 md:p-4">
                    <form onSubmit={handleSubmitEdit} className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-foreground">
                                Nom du produit
                            </label>
                            <Input
                                type="text"
                                value={nomProduit}
                                onChange={(e) => setNomProduit(e.target.value)}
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
                                onChange={(e) => setPrix(Number(+e.target.value))}
                            />
                            </div>

                            <div className="space-y-1.5">
                            <label className="text-sm font-medium text-foreground">
                                Nombre en stock
                            </label>
                            <Input
                                type="number"
                                value={stock}
                                onChange={(e) => setStock(Number(+e.target.value))}
                            />
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                            >
                                Modifier le produit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );

}