import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import toast from "react-hot-toast";
import { Client } from "../../types/Client";
import { InfoVente } from "../../types/InfoVente";
import { Produit } from "../../types/Produit";
import { Input } from "../ui/input";

interface CustomerFormAddProps {
  customer: Client;
  onChange: (updatedCustomer: Client, infoSale: InfoVente) => void;
  handleSave: () => void;
  onClose: () => void;
}

const AddForm: React.FC<CustomerFormAddProps> = ({
  customer,
  onChange,
  handleSave,
  onClose,
}) => {
  const availableProduct = useSelector(
    (state: RootState) => state.produit.produits
  );
  const [curCustomer, setCurCustomer] = useState<Client>({ ...customer });
  const [curInfoSale, setCurInfoSale] = useState<InfoVente>({
    nomProduit: "Produit B",
    nombre: 4,
  });
  const [selectedProduct, setSelectedProduct] = useState<Produit | null>(null);
  const [quantity, setQuantity] = useState<number>(1);

  const handleChange = (field: keyof Client, value: string | number) => {
    const updatedFormData = { ...curCustomer, [field]: value };
    setCurCustomer(updatedFormData);
    onChange(updatedFormData, curInfoSale);
  };

  console.log("curInfoSale aty amle fichier AddForm.tsx : ", curInfoSale);

  const handleProductChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const productName = event.target.value;

    const updatedInfoSale = { ...curInfoSale, nomProduit: productName };
    setCurInfoSale(updatedInfoSale);
    onChange(curCustomer, updatedInfoSale);

    const product = availableProduct.find((p) => p.nom === productName) || null;
    setSelectedProduct(product);
    setQuantity(1);
  };

  const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(
      parseInt(event.target.value, 10),
      selectedProduct?.stock || 1
    );
    setQuantity(value);

    const updatedInfoSale = { ...curInfoSale, nombre: value };
    setCurInfoSale(updatedInfoSale);
    onChange(curCustomer, updatedInfoSale);
  };

  const totalPrice = useMemo(() => {
    if (!selectedProduct || quantity <= 0) return 0;
    const price = typeof selectedProduct.prix === 'string' 
      ? parseFloat(selectedProduct.prix) || 0 
      : selectedProduct.prix || 0;
    return price * quantity;
  }, [selectedProduct, quantity]);

  const handleSaveWithValidation = () => {
    if (!curCustomer.nom || !curCustomer.email || !selectedProduct) {
      toast.error(
        "Les champs Nom, Email et le champ de produit sont obligatoire"
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(curCustomer.email)) {
      toast.error("L'adresse email est invalide.");
      return;
    }

    handleSave();
    toast.success("Enregistrement effectué avec succès");
    onClose();
  };

  return (
    <div className="space-y-6 w-full max-w-4xl">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 rounded-xl border bg-card p-4 shadow-sm">
          <div>
            <h3 className="text-lg font-semibold tracking-tight mb-1">
              Informations du client
            </h3>
            <p className="text-xs text-muted-foreground">
              Renseignez les informations du client
            </p>
          </div>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="prenom" className="text-sm font-medium text-foreground">
                Prénom
              </label>
              <Input
                id="prenom"
                placeholder="Prénom"
                value={curCustomer.prenom || ''}
                onChange={(e) => handleChange("prenom", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="nom" className="text-sm font-medium text-foreground">
                Nom <span className="text-red-500">*</span>
              </label>
              <Input
                id="nom"
                placeholder="Nom"
                value={curCustomer.nom || ''}
                onChange={(e) => handleChange("nom", e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email <span className="text-red-500">*</span>
              </label>
              <Input
                id="email"
                type="email"
                placeholder="email@exemple.com"
                value={curCustomer.email || ''}
                onChange={(e) => handleChange("email", e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="telephone" className="text-sm font-medium text-foreground">
                Téléphone
              </label>
              <Input
                id="telephone"
                placeholder="+261 XX XX XXX XX"
                value={curCustomer.numeroPhone || ''}
                onChange={(e) => handleChange("numeroPhone", e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border bg-card p-4 shadow-sm">
          <div>
            <h3 className="text-lg font-semibold tracking-tight mb-1">
              Informations du produit
            </h3>
            <p className="text-xs text-muted-foreground">
              Sélectionnez le produit et la quantité
            </p>
          </div>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="produit" className="text-sm font-medium text-foreground">
                Produit acheté <span className="text-red-500">*</span>
              </label>
              <select
                name="produit"
                onChange={handleProductChange}
                required
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="" disabled selected>
                  Choisir un produit
                </option>
                {availableProduct.map((p) => (
                  <option key={p.id} value={p.nom}>
                    {p.nom} {p.stock > 0 ? `(Stock: ${p.stock})` : '(Rupture de stock)'}
                  </option>
                ))}
              </select>

            </div>

            {selectedProduct && (
              <div className="rounded-md bg-muted/50 p-3 space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Prix unitaire:</span>
                  <span className="font-medium text-foreground">
                    {typeof selectedProduct.prix === 'string' 
                      ? parseFloat(selectedProduct.prix) || 0 
                      : selectedProduct.prix || 0} Ar
                  </span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Stock disponible:</span>
                  <span className={`font-medium ${selectedProduct.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {selectedProduct.stock}
                  </span>
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="nombreProduit"
                className="text-sm font-medium text-foreground"
              >
                Quantité <span className="text-red-500">*</span>
              </label>
              <Input
                id="nombreProduit"
                type="number"
                min={1}
                max={selectedProduct?.stock || 1}
                value={quantity}
                onChange={handleQuantityChange}
                placeholder="1"
                disabled={!selectedProduct}
                // className={`border-gray-300 focus:ring-blue-500 py-2 px-1 focus:border-blue-500 block w-full rounded-md shadow-sm text-gray-700 ${
                //   !selectedProduct ? "bg-gray-100 cursor-not-allowed" : ""
                // }`}
              />
              {selectedProduct && (
                <p className="text-xs text-muted-foreground">
                  Maximum disponible: {selectedProduct.stock}
                </p>
              )}
            </div>

            <div className="rounded-lg border-2 border-primary/20 bg-primary/5 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  Prix total
                </span>
                <span className="text-lg font-bold text-primary">
                  {totalPrice.toLocaleString('fr-FR')} Ar
                </span>
              </div>
              {selectedProduct && quantity > 0 && (
                <p className="text-xs text-muted-foreground mt-1">
                  {quantity} × {typeof selectedProduct.prix === 'string' 
                    ? parseFloat(selectedProduct.prix) || 0 
                    : selectedProduct.prix || 0} Ar
                </p>
              )}
            </div>

          </div>

        </div>
      </div>
      <div className="flex justify-between space-x-4">
        <button
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
          onClick={handleSaveWithValidation}
        >
          Enregistrer
        </button>
        <button
          className="w-full bg-gray-200 text-gray-700 py-2 rounded-md hover:bg-gray-300"
          onClick={onClose}
        >
          Annuler
        </button>
      </div>
    </div>
  );
};

export default AddForm;
