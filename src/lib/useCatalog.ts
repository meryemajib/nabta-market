
import { useEffect, useState } from "react";
import { products as localProducts, producers as localProducers } from "@/data/catalog";
import { api } from "@/lib/api";
import type { Product, Producer } from "@/data/catalog";

export function useCatalog() {
  const [products, setProducts] = useState<Product[]>(localProducts);
  const [producers, setProducers] = useState<Producer[]>(localProducers);

  useEffect(() => {
    let active = true;

    api.products()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setProducts(data as Product[]);
        }
      })
      .catch((error) => {
        console.error("Erreur chargement produits:", error);
      });

    api.producers()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setProducers(data as Producer[]);
        }
      })
      .catch((error) => {
        console.error("Erreur chargement producteurs:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  return { products, producers };
}
