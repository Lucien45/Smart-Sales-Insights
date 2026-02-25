/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react'
import { Input } from '../ui/input';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { addCategories } from '../../redux/categorieSlice';

interface AddAllCategoriesProps {
    isOpen: boolean;
    onClose: () => void;
    onCategorieAdded: () => void;
}

export const AddCategorie: React.FC<AddAllCategoriesProps> = ({
    isOpen,
    onClose,
    onCategorieAdded,
}) => {
    const [nomCategorie, setNomCategorie] = useState('');
  
    const dispatch = useDispatch<AppDispatch>();

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
    
        if (!nomCategorie) {
          alert('Veuillez remplir tous les champs correctement.');
          return;
        }
    
        try {
          await dispatch(
            addCategories({
              nom: nomCategorie,
            } as any)
          ).unwrap();
    
          alert('Catégorie créée avec succès !');
          setNomCategorie('');
    
          onCategorieAdded();
        } catch (error) {
          console.error('Erreur lors de l’ajout de la catégorie:', error);
          alert('Erreur lors de l’ajout de la catégorie.');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-xl rounded-xl border bg-card p-4 shadow-lg md:p-6">
                <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">
                            Ajouter une catégorie
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Créez une nouvelle catégorie pour organiser vos produits.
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
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-foreground">
                                Nom de la catégorie
                            </label>
                            <Input
                                type="text"
                                value={nomCategorie}
                                onChange={(e) => setNomCategorie(e.target.value)}
                                placeholder="Ex : Électronique, Vêtements, Alimentaire..."
                                required
                            />
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                            >
                                Ajouter la catégorie
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
