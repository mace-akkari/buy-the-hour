"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AddPurchaseForm } from "@/components/inventory/AddPurchaseForm";
import { PurchaseHistory } from "@/components/inventory/PurchaseHistory";

export function PurchaseTabs() {
  return (
    <Tabs defaultValue="add" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="add" className="cursor-pointer">
          Add purchase
        </TabsTrigger>
        <TabsTrigger value="history" className="cursor-pointer">
          Purchase History
        </TabsTrigger>
      </TabsList>

      <TabsContent value="add">
        <AddPurchaseForm />
      </TabsContent>

      <TabsContent value="history">
        <PurchaseHistory />
      </TabsContent>
    </Tabs>
  );
}
