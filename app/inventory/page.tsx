"use client";

import { PurchaseTabs } from "@/components/inventory/PurchaseTab";

export default function InventoryPage() {
  return (
    <main className="min-h-screen px-4 py-8 bg-background text-text">
      <div className="max-w-2xl mx-auto space-y-6">
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold text-primary">Inventory</h1>
          <p className="text-sm text-muted-foreground">
            Add purchases and review your saved history.
          </p>
        </header>

        <PurchaseTabs />
      </div>
    </main>
  );
}
