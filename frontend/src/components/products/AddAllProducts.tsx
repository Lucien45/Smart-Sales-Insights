import React from 'react';
import { AddProduct } from './AddProduct';

interface AddAllProductsProps {
  isOpen: boolean;
  onClose: () => void;
  onProductAdded: () => void;
}

export const AddAllProducts: React.FC<AddAllProductsProps> = ({
  isOpen,
  onClose,
  onProductAdded,
}) => {
  if (!isOpen) return null;

  const handleProductAddedInternal = () => {
    onProductAdded();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-xl rounded-xl border bg-card p-4 shadow-lg md:p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Ajouter un produit
            </h2>
            <p className="text-sm text-muted-foreground">
              Renseignez les informations du produit à ajouter au catalogue.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
            aria-label="Fermer"
          >
            ×
          </button>
        </div>

        <div className="rounded-xl bg-background/60 p-3 md:p-4">
          <AddProduct onProductAdded={handleProductAddedInternal} />
        </div>
      </div>
    </div>
  );
};
