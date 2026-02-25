/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react'
import { Categorie } from '../../types/Categorie';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { updateCategories } from '../../redux/categorieSlice';
import { Input } from '../ui/input';

interface EditCategoriesProps {
    isOpen: boolean;
    categorie?: Categorie;
    onClose: () => void;
    onProductEdited: () => void;
}

export const EditCategorie: React.FC<EditCategoriesProps> = ({
    isOpen,
    categorie,
    onClose,
    onProductEdited,
}) => {
    const dispatch = useDispatch<AppDispatch>();

    const [nomCategorie, setNomCategorie] = useState('');

    useEffect(() => {
        if (categorie) {
          setNomCategorie(categorie.nom);
        }
    }, [categorie]);

    if (!isOpen || !categorie) return null;

    const handleSubmitEdit = async (e: React.FormEvent) => {
        e.preventDefault();
    
        try {
    
          await dispatch(
            updateCategories({
              id: categorie.id,
              categorie: {
                nom: nomCategorie,
              } as any,
            })
          ).unwrap();
    
          onProductEdited();
          onClose();
        } catch (error) {
          console.error(error);
          alert("Erreur lors de la modification de la catégorie");
        }
    };


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-xl rounded-xl border bg-card p-4 shadow-lg md:p-6">
                <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">
                            Modifier une catégorie
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Mettez à jour le nom de la catégorie.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted transition-colors"
                        aria-label="Fermer"
                    >
                        ×
                    </button>
                </div>

                <div className="rounded-xl bg-background/60 p-3 md:p-4">
                    <form onSubmit={handleSubmitEdit} className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-foreground">
                                Nom
                            </label>
                            <Input
                                type="text"
                                value={nomCategorie}
                                onChange={(e) => setNomCategorie(e.target.value)}
                            />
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
    )
}
