import { Metadata } from 'next';
import FAQSection from '@/components/FAQ';
import Breadcrumb from '@/components/Common/Breadcrumb';

export const metadata: Metadata = {
  title: 'FAQ Compléments Alimentaires & Livraison en Tunisie | Protein.tn',
  description: 'Trouvez les réponses à vos questions sur les compléments alimentaires, les méthodes de paiement, la livraison et notre service client en Tunisie.',
  keywords: ['FAQ protéines Tunisie', 'questions fréquentes compléments', 'aide commande Tunisie', 'livraison protéines Tunisie', 'support client compléments alimentaires'],
  alternates: {
    canonical: '/faq',
  },
};

export default function FAQPage() {
  return (
    <div className="faq-page">
      <Breadcrumb title="FAQ" pages={[]} />
      <FAQSection />
    </div>
  );
}