"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Search } from "lucide-react";
import { ListingItem, ListingDetails } from "@/features/jobs/types/jobs.types";
import { ListingCard } from "./ListingCard";
import { ListingDetailsView } from "./ListingDetailsView";
import { ListingSkeleton } from "./ListingSkeleton";

interface ListingLayoutProps {
  title: string;
  items: ListingItem[];
  isLoading: boolean;
  onSelectItem: (id: string) => Promise<ListingDetails | null>;
}

export const ListingLayout: React.FC<ListingLayoutProps> = ({
  title,
  items,
  isLoading,
  onSelectItem,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedDetails, setSelectedDetails] = useState<ListingDetails | null>(
    null,
  );
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

   const handleSelect = useCallback(
    async (id: string) => {
      setSelectedId(id);
      setIsDetailsLoading(true);
      try {
        const details = await onSelectItem(id);
        setSelectedDetails(details);
      } catch (error) {
        console.error("Failed to fetch details", error);
      } finally {
        setIsDetailsLoading(false);
      }
    },
    [onSelectItem],
  );
  
  // Select first item by default on load if available
  useEffect(() => {
    if (items.length > 0 && !selectedId && !isLoading) {
      handleSelect(items[0].id);
    }
  }, [items, isLoading, selectedId, handleSelect]);

 

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.companyName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="flex-1 flex flex-col h-full bg-[#fbfbfb] overflow-hidden">
      {/* Local Page Header */}
      <div className="px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-[24px] font-bold text-zinc-900 tracking-tight font-outfit">
          {title}
        </h1>

        <div className="relative flex-1 max-w-70">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search size={16} className="text-zinc-400" />
          </div>
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-zinc-100 rounded-sm text-[13px] focus:outline-none focus:ring-1 focus:ring-zinc-400 focus:border-transparent transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)] placeholder:text-zinc-400"
          />
        </div>
      </div>

      {/* Split Content Area */}
      <div className="flex-1 flex flex-col xl:flex-row gap-6 px-6 pb-6 overflow-hidden">
        {/* Left List Pane */}
        <div className="w-full xl:w-90 flex flex-col h-full overflow-hidden">
          <div className="flex-1 overflow-y-auto no-scrollbar">
            {isLoading ? (
              <ListingSkeleton type="list" count={3} />
            ) : filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <ListingCard
                  key={item.id}
                  item={item}
                  isActive={selectedId === item.id}
                  onClick={() => handleSelect(item.id)}
                />
              ))
            ) : (
              <div className="p-8 text-center text-zinc-500">
                <p>No {title.toLowerCase()} found.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Details Pane */}
        <div className="hidden xl:flex flex-1 bg-white border border-zinc-200 rounded-lg shadow-sm overflow-hidden flex-col h-full">
          <div className="flex-1 p-6 pt-4 overflow-hidden">
            {isLoading ? (
              <ListingSkeleton type="details" />
            ) : (
              <ListingDetailsView
                details={selectedDetails}
                isLoading={isDetailsLoading}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Details Overlay (simplified for now) */}
      {/* In a real FAANG app, this would use a bottom drawer or separate route */}
    </div>
  );
};
