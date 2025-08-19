"use client";
import React from "react";
import Orders from "@/components/Orders";
import Link from "next/link";
import { useAuth } from "@/context/authContext"; // Assurez-vous que le chemin est correct

// Ce composant reçoit les commandes et l'état de connexion depuis la page serveur
export default function OrdersClient({ initialOrders }: { initialOrders: any[] }) {
  const { user, isLoading } = useAuth();

  // Affiche un message de chargement pendant la vérification de l'authentification
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <p className="text-gray-500">Chargement de votre session...</p>
      </div>
    );
  }

  // Si l'utilisateur n'est pas connecté, affiche un message l'invitant à se connecter
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-xl shadow-md p-8 max-w-lg mx-auto">
            <h1 className="text-2xl font-bold text-purple-800 mb-4">
              Accédez à vos commandes
            </h1>
            <p className="text-gray-600 mb-6">
              Veuillez vous connecter pour consulter l'historique de vos commandes.
            </p>
            <Link
              href="/signin"
              className="inline-block px-8 py-3 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4 space-y-10">
        <h1 className="text-3xl font-extrabold text-purple-800 mb-8 text-center drop-shadow">
          Mes Commandes
        </h1>
        <section className="bg-white rounded-xl shadow-md p-6">
          {initialOrders.length > 0 ? (
            <Orders orders={initialOrders} />
          ) : (
            <div className="text-center py-10">
              <p className="text-lg text-gray-500">Vous n'avez encore passé aucune commande.</p>
              <Link
                href="/products"
                className="inline-block mt-4 px-6 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
              >
                Commencer mes achats
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}