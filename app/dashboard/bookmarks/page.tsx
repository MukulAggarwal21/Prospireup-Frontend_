"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ListingLayout } from "@/components/shared/Listing/ListingLayout";
import { ListingService } from "@/services/listing.service";
import { ListingItem, ListingDetails } from "@/types/listing.types";

export default function BookmarksPage() {
    const [items, setItems] = useState<ListingItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchItems = async () => {
            setIsLoading(true);
            try {
                const data = await ListingService.getListings();
                setItems(data);
            } catch (error) {
                console.error("Error fetching bookmarks:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchItems();
    }, []);

    const handleSelectItem = async (id: string): Promise<ListingDetails | null> => {
        return await ListingService.getListingDetails(id);
    };

    return (
        <div className="flex flex-col h-full min-h-0 bg-white">
            {/* 
        The DashboardLayout handles the actual sidebar toggling logic.
        We just pass the callbacks down if they were available via context,
        or handle local state if this was a standalone page.
        In this project, DashboardLayout wraps this page.
      */}
            <Navbar breadcrumb="Bookmarks" />

            <div className="flex-1 overflow-hidden">
                <ListingLayout
                    title="Bookmarks"
                    items={items}
                    isLoading={isLoading}
                    onSelectItem={handleSelectItem}
                />
            </div>
        </div>
    );
}
