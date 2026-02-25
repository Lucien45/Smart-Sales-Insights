import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Produit } from '../../types/Produit';
import { AddAllProducts } from '../../components/products/AddAllProducts';
import { RootState, AppDispatch } from '../../redux/store';
import { deleteProduits, getProduits } from '../../redux/produitSlice';
import { EditProduct } from '../../components/products/EditProduct';

// type ProductManagerProps = Omit<Produit, 'id'>;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ProductManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { produits, isLoading, error } = useSelector((state: RootState) => state.produit);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Produit | undefined>();



  useEffect(() => {
    dispatch(getProduits());
  }, [dispatch]);

  const handleProductAdded = () => {
    setIsModalOpen(false);
    dispatch(getProduits());
  };

  const handleDelete = (id: number) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce produit ?')) return;
  
    dispatch(deleteProduits(id));
  };  

  return (
    <div className="px-4 py-6 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-col gap-2 border-b pb-4">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Gestion des produits
              </h1>
              <p className="max-w-2xl text-sm text-muted-foreground">
                Visualisez votre catalogue et ajoutez de nouveaux produits en quelques clics.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              + Nouveau produit
            </button>
          </div>
        </header>

        <section className="rounded-xl border bg-card p-4 shadow-sm md:p-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold tracking-tight md:text-base">
                Liste des produits
              </h2>
              {isLoading && (
                <span className="text-xs text-muted-foreground">
                  Chargement des produits...
                </span>
              )}
            </div>

            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
                {error}
              </p>
            )}

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="whitespace-nowrap px-3 py-2 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Nom
                    </th>
                    <th className="whitespace-nowrap px-3 py-2 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Catégorie
                    </th>
                    <th className="whitespace-nowrap px-3 py-2 text-right text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Prix
                    </th>
                    <th className="whitespace-nowrap px-3 py-2 text-right text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Stock
                    </th>
                    <th className="px-3 py-2 text-center text-xs font-medium uppercase text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-background/60">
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
                      <tr key={produit.id} className="hover:bg-muted/40">
                        <td className="px-3 py-2 text-sm font-medium">
                          {produit.nom}
                        </td>
                        <td className="px-3 py-2 text-sm text-muted-foreground">
                          {produit.idCategorie?.nom ?? '-'}
                        </td>
                        <td className="px-3 py-2 text-right text-sm">
                          {produit.prix} Ar
                        </td>
                        <td className="px-3 py-2 text-right text-sm">
                          {produit.stock}
                        </td>
                        <td className="px-3 py-2 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => {
                                console.log('Edit', produit);
                                setSelectedProduct(produit);
                                setIsEditOpen(true);
                              }}
                              className="rounded-md border px-2 py-1 text-xs font-medium text-primary hover:bg-primary/10"
                            >
                              Éditer
                            </button>
                            <button
                              onClick={() => handleDelete(produit.id)}
                              className="rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                            >
                              Supprimer
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <AddAllProducts
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onProductAdded={handleProductAdded}
        />

        <EditProduct
          isOpen={isEditOpen}
          product={selectedProduct}
          onClose={() => setIsEditOpen(false)}
          onProductEdited={() => dispatch(getProduits())}
        />
      </div>
    </div>
  )
}

export default ProductManager