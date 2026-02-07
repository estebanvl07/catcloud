"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Section } from "@/types/database";

interface ProductFiltersProps {
  sections: Section[];
  selectedSectionId: string | null;
  onSectionChange: (id: string | null) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export function ProductFilters({
  sections,
  selectedSectionId,
  onSectionChange,
  search,
  onSearchChange,
}: ProductFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Buscar</label>
        <Input
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full"
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Secciones</label>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedSectionId === null ? "default" : "outline"}
            size="sm"
            onClick={() => onSectionChange(null)}
          >
            Todas
          </Button>
          {sections.map((s) => (
            <Button
              key={s.id}
              variant={selectedSectionId === s.id ? "default" : "outline"}
              size="sm"
              onClick={() => onSectionChange(s.id)}
            >
              {s.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
