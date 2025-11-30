import { useState } from 'react';
import { useAuditData } from './hooks/useAuditData';
import { ErrorScreen } from './components/ErrorScreen';
import { AuditHeader } from './components/AuditHeader';
import { SpiderChart } from './components/SpiderChart';
import { RiskWarning } from './components/RiskWarning';
import { CategoryCard } from './components/CategoryCard';
import { Roadmap } from './components/Roadmap';
import { LegalDisclaimer } from './components/LegalDisclaimer';
import { OffersSection } from './components/OffersSection';
import { ExpertSection } from './components/ExpertSection';

function App() {
  const { data, error } = useAuditData();
  const [expandedCategoryIndex, setExpandedCategoryIndex] = useState<number | null>(null);

  // Si erreur ou pas de data, afficher l'écran d'erreur
  if (error || !data) {
    return <ErrorScreen message={error || "URL invalide"} />;
  }

  // Préparer les données des catégories pour les cards
  const categoryCards = [
    {
      category: data.categories.mentionsLegales,
      name: 'Mentions légales',
      icon: 'FileText' as const,
      color: 'blue' as const,
    },
    {
      category: data.categories.cgv,
      name: 'Conditions Générales de Vente',
      icon: 'ShoppingCart' as const,
      color: 'peach' as const,
    },
    {
      category: data.categories.donneesPersonnelles,
      name: 'Données personnelles (RGPD)',
      icon: 'Shield' as const,
      color: 'mint' as const,
    },
    {
      category: data.categories.psnc,
      name: 'Allégations trompeuses',
      icon: 'AlertCircle' as const,
      color: 'lilac' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <AuditHeader siteUrl={data.siteUrl} auditDate={data.auditDate} />

        {/* Spider Chart */}
        <SpiderChart categories={data.categories} />

        {/* Risk Warning */}
        <RiskWarning risks={data.legalRisks} />

        {/* Analyse détaillée par catégorie */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-3">
            Analyse détaillée par catégorie
          </h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Découvrez le détail de chaque point de conformité juridique avec des recommandations
            personnalisées pour sécuriser votre présence en ligne.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {categoryCards.map((card, index) => (
              <CategoryCard
                key={index}
                category={card.category}
                name={card.name}
                icon={card.icon}
                color={card.color}
                index={index}
                isExpanded={expandedCategoryIndex === index}
                onToggle={() => setExpandedCategoryIndex(expandedCategoryIndex === index ? null : index)}
              />
            ))}
          </div>
        </section>

        {/* Roadmap */}
        <Roadmap steps={data.roadmap} />

        {/* Legal Disclaimer */}
        <LegalDisclaimer />

        {/* Offers Section */}
        <OffersSection />

        {/* Expert Section */}
        <ExpertSection />
      </div>
    </div>
  );
}

export default App;
