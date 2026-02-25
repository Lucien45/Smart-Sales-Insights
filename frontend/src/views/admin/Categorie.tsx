import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { Categorie } from '../../types/Categorie';
import { deleteCategories, getCategories } from '../../redux/categorieSlice';
import { AddCategorie } from '../../components/categories/AddCategorie';
import { EditCategorie } from '../../components/categories/EditCategorie';

export const CategorieManager = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, isLoading, error } = useSelector((state: RootState) => state.categorie);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedCategorie, setSelectedCategorie] = useState<Categorie | undefined>();

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  const handleCategorieAdded = () => {
    setIsModalOpen(false);
    dispatch(getCategories());
  };

  const handleDelete = (id: number) => {
    if (!window.confirm('Voulez-vous vraiment supprimer cette catégorie ?')) return;
  
    dispatch(deleteCategories(id));
  };  

  return (
    <div className="px-4 py-6 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-col gap-2 border-b pb-4">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Gestion de categorie des produits
              </h1>
              <p className="max-w-2xl text-sm text-muted-foreground">
                Visualisez votre catalogue et ajoutez de nouveaux categories en quelques clics.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              + Nouveau categorie
            </button>
          </div>
        </header>

        <section className="rounded-xl border bg-card p-4 shadow-sm md:p-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold tracking-tight md:text-base">
                Liste des catégories
              </h2>
              {isLoading && (
                <span className="text-xs text-muted-foreground">
                  Chargement des catégories...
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
                      Totals Produits
                    </th>
                    <th className="whitespace-nowrap px-3 py-2 text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-background/60">
                  {categories.length === 0 && !isLoading ? (
                    <tr>
                      <td
                        colSpan={2}
                        className="px-3 py-6 text-center text-xs text-muted-foreground"
                      >
                        Aucune catégorie pour le moment. Cliquez sur &laquo; Nouvelle catégorie &raquo; pour en ajouter.
                      </td>
                    </tr>
                  ) : (
                    categories.map((categorie) => (
                      <tr key={categorie.id} className="hover:bg-muted/40">
                        <td className="px-3 py-2 text-sm font-medium">
                          {categorie.nom}
                        </td>
                        <td className="px-3 py-2 text-sm font-medium">
                          <div className="flex items-center justify-center gap-2">
                            {categorie?.produits?.length || 0}
                          </div>
                        </td>
                        <td className="px-3 py-2 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedCategorie(categorie);
                                setIsEditOpen(true);
                              }}
                              className="rounded-md border px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                            >
                              Éditer
                            </button>
                            <button
                              onClick={() => handleDelete(categorie.id)}
                              className="rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-1"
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

        <AddCategorie
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCategorieAdded={handleCategorieAdded}
        />

        <EditCategorie
          isOpen={isEditOpen}
          categorie={selectedCategorie}
          onClose={() => setIsEditOpen(false)}
          onProductEdited={() => dispatch(getCategories())}
        />
      </div>
    </div>
  )
}