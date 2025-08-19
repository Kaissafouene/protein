import { Order } from "@/types/order";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL}/commande`
    : "http://localhost:5000/commande";

// --- Fonctions existantes (conservées pour le dashboard admin, etc.) ---

export async function fetchOrders(p0: { type: string; }) {
  const res = await fetch(`${API_URL}`);
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json();
}

export async function fetchOrderById(id: string) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch order");
  return res.json();
}

export async function createOrder(order: any) {
  const res = await fetch(`${API_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error("Failed to create order");
  return res.json();
}

export async function updateOrder(id: string, order: any) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error("Failed to update order");
  return res.json();
}

export async function deleteOrder(id: string) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete order");
  return res.json();
}

// --- NOUVELLE FONCTION POUR LA PAGE "MES COMMANDES" ---
/**
 * Récupère les commandes spécifiques à l'utilisateur authentifié via son token.
 * @param {string} token - Le token d'authentification de l'utilisateur (JWT).
 * @returns {Promise<Order[]>} Une promesse qui résout avec la liste des commandes de l'utilisateur.
 * @throws Lève une erreur si la requête échoue pour une raison autre qu'une authentification invalide.
 * 
 * **Prérequis Backend :**
 * Cette fonction nécessite une route sur votre backend, par exemple `GET /commande/my-orders`,
 * qui est protégée et qui utilise le token `Authorization` pour identifier l'utilisateur
 * et retourner ses commandes personnelles.
 */
export async function fetchOrdersForUser(token: string): Promise<Order[]> {
  const res = await fetch(`${API_URL}/my-orders`, {
    headers: {
      'Authorization': `Bearer ${token}`, // Envoi du token pour l'authentification
      'Content-Type': 'application/json',
    },
    // Ne jamais mettre en cache les données personnelles d'un utilisateur
    cache: 'no-store',
  });

  if (!res.ok) {
    // Si le token est invalide ou expiré (401/403), ne pas faire planter la page.
    // Il est normal qu'un utilisateur non connecté n'ait pas de commandes.
    if (res.status === 401 || res.status === 403) {
      console.warn("Token invalide ou expiré. L'utilisateur n'est probablement pas connecté.");
      return []; 
    }
    // Pour les autres erreurs (ex: 500 - erreur serveur), on lance une exception.
    throw new Error("Échec de la récupération des commandes de l'utilisateur.");
  }
  
  const data = await res.json();
  // S'assurer que la fonction retourne toujours un tableau pour éviter des erreurs côté client.
  return Array.isArray(data) ? data : [];
}


// --- OBJET DE SERVICE EXPORTÉ (MIS À JOUR) ---

const orderService = {
  fetchOrders,
  fetchOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
  fetchOrdersForUser, // <-- La nouvelle fonction est maintenant incluse
};

export default orderService;