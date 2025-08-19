"use client";
import React from "react";
import Breadcrumb from "@/components/Common/Breadcrumb";
import ProductItem from "@/components/Common/ProductItem";
import { Product } from "@/types/product";

// Ce composant reçoit les produits directement depuis la page serveur
const PromotionsClient = ({ products }: { products: Product[] }) => {

  // Logique pour s'assurer que les données du produit sont cohérentes
  const normalizeProduct = (item: any) => ({
    ...item,
    price: Number(item.prix ?? item.price) || 0,
    discountedPrice: Number(item.promo ?? item.discountedPrice) || Number(item.prix ?? item.price) || 0,
    cover: item.cover || item.mainImage?.url || "",
    title: item.designation_fr || item.designation || "Produit",
  });

  return (
    <>
      <Breadcrumb title={"Promotions"} pages={["Promotions"]} />
      <section className="overflow-hidden py-20 bg-gray-2">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="text-center mb-12">
             <h1 className="font-bold text-3xl sm:text-4xl text-dark mb-4">
                Nos Meilleures Promotions
              </h1>
              <p className="text-base text-dark-4 max-w-2xl mx-auto">
                Profitez de réductions exclusives sur une sélection de nos meilleurs produits. Des offres à ne pas manquer pour booster vos performances !
              </p>
          </div>
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7.5 gap-y-9">
              {products.map((item, key) => (
                <ProductItem item={normalizeProduct(item)} key={item._id || key} />
              ))}
            </div>
          ) : (
             <div className="text-center py-10">
                <p className="text-lg text-gray-500">Aucune promotion en cours pour le moment. Revenez bientôt !</p>
             </div>
          )}
        </div>
      </section>
    </>
  );
};

export default PromotionsClient;