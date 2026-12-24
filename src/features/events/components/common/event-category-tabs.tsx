"use client";

import { type ReactNode, useState } from "react";
import { SectionHeading } from "@/components/sections";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StateDisplay } from "@/components/ui/state-display";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Event } from "@/features/events";
import { Grid } from "./grid";

export interface EventCategory {
  id: string;
  navLabel: string;
  title: string;
  icon: ReactNode;
  events: Event[] | null;
  emptyTitle: string;
  emptyDescription: string;
  footer?: ReactNode;
}

export function EventCategoryTabs({ categories }: { categories: EventCategory[] }) {
  const defaultTab = categories[0]?.id ?? "";
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <div className="mb-8 flex justify-center md:hidden">
        <Select value={activeTab} onValueChange={setActiveTab}>
          <SelectTrigger className="w-[220px]">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.navLabel}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mb-10 hidden justify-center md:flex">
        <TabsList className="flex-wrap">
          {categories.map((category) => (
            <TabsTrigger key={category.id} value={category.id}>
              {category.icon}
              {category.navLabel}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {categories.map((category) => {
        const evs = category.events;
        const hasEvents = !!evs && evs.length > 0;

        return (
          <TabsContent key={category.id} value={category.id} className="mt-0">
            <SectionHeading
              align="left"
              size="sm"
              title={category.title}
              className="mx-auto mb-6 text-center md:mx-0 md:text-left"
            />

            {hasEvents ? (
              <Grid events={evs} />
            ) : (
              <StateDisplay
                variant="no-results"
                title={category.emptyTitle}
                description={category.emptyDescription}
                size="md"
              />
            )}
            {category.footer}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
