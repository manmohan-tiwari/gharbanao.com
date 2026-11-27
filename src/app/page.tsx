"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValueStrip from "@/components/ValueStrip";
import CategoriesSection from "@/components/CategoriesSection";
import WorkflowSection from "@/components/WorkflowSection";
import RequestForm from "@/components/RequestForm";
import TrackingSection from "@/components/TrackingSection";
import TeamDashboard from "@/components/TeamDashboard";
import CategoryModal from "@/components/CategoryModal";
import BasketDrawer from "@/components/BasketDrawer";
import MobileBottomNav from "@/components/MobileBottomNav";
import Footer from "@/components/Footer";
import { CategoryItem } from "@/data/categories";

export default function Home() {
  const [location, setLocation] = useState("Indore");
  const [activePillar, setActivePillar] = useState<"all" | "civil" | "interior">("all");
  const [activeView, setActiveView] = useState<"customer" | "team">("customer");
  const [basket, setBasket] = useState<string[]>([]);
  const [selectedCategoryModal, setSelectedCategoryModal] = useState<CategoryItem | null>(null);
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [currentRef, setCurrentRef] = useState("GB-2026-1042");

  const toggleBasket = (id: string) => {
    setBasket((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const removeBasketItem = (id: string) => {
    setBasket((prev) => prev.filter((item) => item !== id));
  };

  const clearBasket = () => {
    setBasket([]);
  };

  const handleSelectPillarFromHero = (pillar: "civil" | "interior") => {
    setActivePillar(pillar);
    const catSection = document.getElementById("categories");
    if (catSection) {
      catSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleProceedToRequest = () => {
    setIsBasketOpen(false);
    const reqSection = document.getElementById("request-section");
    if (reqSection) {
      reqSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation Header */}
      <Header
        location={location}
        onLocationChange={setLocation}
        basketCount={basket.length}
        onOpenBasket={() => setIsBasketOpen(true)}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      <main className="flex-1">
        {activeView === "team" ? (
          /* Internal Team Dashboard */
          <TeamDashboard />
        ) : (
          /* Customer Experience */
          <>
            <Hero
              location={location}
              onLocationChange={setLocation}
              onSelectPillar={handleSelectPillarFromHero}
            />

            <ValueStrip />

            <CategoriesSection
              location={location}
              activePillar={activePillar}
              onPillarChange={setActivePillar}
              basket={basket}
              onSelectCategory={(item) => setSelectedCategoryModal(item)}
              onToggleBasket={toggleBasket}
            />

            <WorkflowSection />

            <RequestForm
              location={location}
              basket={basket}
              onRemoveBasketItem={removeBasketItem}
              onRequestSubmitted={(ref) => setCurrentRef(ref)}
            />

            <TrackingSection currentRef={currentRef} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Sticky Bar for 1-hand phone use */}
      <MobileBottomNav
        basketCount={basket.length}
        onOpenBasket={() => setIsBasketOpen(true)}
      />

      {/* Modals & Drawers */}
      <CategoryModal
        item={selectedCategoryModal}
        location={location}
        isInBasket={selectedCategoryModal ? basket.includes(selectedCategoryModal.id) : false}
        onClose={() => setSelectedCategoryModal(null)}
        onToggleBasket={toggleBasket}
        onRequestQuote={(item) => {
          if (!basket.includes(item.id)) toggleBasket(item.id);
          handleProceedToRequest();
        }}
      />

      <BasketDrawer
        isOpen={isBasketOpen}
        onClose={() => setIsBasketOpen(false)}
        basket={basket}
        onRemoveItem={removeBasketItem}
        onClearBasket={clearBasket}
        onProceedToRequest={handleProceedToRequest}
      />
    </div>
  );
}
