"use client";

import React from "react";
import {
  MapPin,
  Calendar,
  Users,
  Bookmark,
  Mail,
  Wallet,
  Phone,
} from "lucide-react";
import Image from "next/image";
import { ListingDetails } from "@/features/jobs/types/jobs.types";
import { motion, AnimatePresence } from "framer-motion";

import { ListingSkeleton } from "./ListingSkeleton";

interface ListingDetailsViewProps {
  details: ListingDetails | null;
  isLoading?: boolean;
}

export const ListingDetailsView: React.FC<ListingDetailsViewProps> = ({
  details,
  isLoading,
}) => {
  if (isLoading) {
    return <ListingSkeleton type="details" />;
  }

  if (!details) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-zinc-400 p-8 text-center">
        <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mb-4 border border-zinc-100">
          <Bookmark size={24} className="text-zinc-200" />
        </div>
        <h3 className="text-zinc-900 font-bold mb-1">No details available</h3>
        <p className="text-sm max-w-60">
          Select an item from the list to view its complete information.
        </p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={details.id}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="h-full flex flex-col"
      >
        {/* Header Section */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-zinc-900 flex items-center justify-center overflow-hidden shrink-0 shadow-sm border border-zinc-100">
              <Image
                src={details.logo}
                alt={`${details.companyName} logo`}
                width={36}
                height={36}
                className="object-cover invert rounded-full"
                unoptimized
              />
            </div>
            <h2 className="text-[16px] font-bold text-indigo-700 tracking-tight font-outfit">
              {details.companyName}
            </h2>
          </div>
          <button
            aria-label={
              details.isBookmarked ? "Remove bookmark" : "Add bookmark"
            }
            className="p-2 text-zinc-900 hover:bg-zinc-50 rounded-lg transition-all border border-transparent hover:border-zinc-100"
          >
            <Bookmark
              size={20}
              className={details.isBookmarked ? "fill-blue-800" : ""}
            />
          </button>
        </div>

        <h1 className="text-[22px] font-bold text-zinc-900 mb-3 tracking-tight leading-snug font-outfit">
          {details.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-7 text-zinc-500">
          <div className="flex items-center gap-2 text-[12px] font-medium">
            <MapPin size={15} className="text-zinc-400" />
            <span>{details.location}</span>
          </div>
          <div className="flex items-center gap-2 text-[12px] font-medium">
            <Calendar size={15} className="text-zinc-400" />
            <span>: {details.date}</span>
          </div>
          <div className="flex items-center gap-2 text-[12px] font-medium">
            <Wallet size={14} className="shrink-0" />
            <span className="text-zinc-500 ">{details.salary}</span>
          </div>
          <div className="flex items-center gap-2 text-[12px] font-medium">
            <Users size={15} className="text-zinc-400" />
            <span>{details.applicantCount}</span>
          </div>
          <div className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
            FRN : ENA2354
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 overflow-y-auto pr-3 no-scrollbar">
          <div className="space-y-6 pb-10">
            {/* Type of Work */}
            <section>
              <h4 className="text-[15px] font-bold text-zinc-900 mb-2 tracking-tight">
                Type of Work
              </h4>
              <p className="text-zinc-600 text-[13px] leading-relaxed font-medium">
                {details.typeOfWork || "Not specified"}
              </p>
            </section>

            {/* Requirements */}
            <section>
              <h4 className="text-[16px] font-bold text-zinc-900 mb-3 tracking-tight">
                Requirements
              </h4>
              <div className="text-zinc-600 text-[12px] leading-[1.8] font-medium text-justify">
                {details.requirements?.join(". ")}. {details.requirements?.[0]}
              </div>
            </section>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-10">
              <section>
                <h4 className="text-[14px] font-bold text-zinc-900 mb-2.5">
                  No. of Resources Required
                </h4>
                <p className="text-zinc-500 text-[12px] font-medium leading-relaxed">
                  {details.resourcesRequired || "N/A"}
                </p>
              </section>
              <section>
                <h4 className="text-[14px] font-bold text-zinc-900 mb-2.5">
                  Location
                </h4>
                <p className="text-zinc-500 text-[12px] font-medium leading-relaxed">
                  {details.location} (Hybrid — 3 Days On-Site, 2 Days Remote)
                </p>
              </section>
            </div>

            <div className="grid grid-cols-2 gap-10">
              <div className="flex gap-4">
                <section className="flex-1">
                  <h4 className="text-[12px] font-bold text-zinc-400 mb-2">
                    Date
                  </h4>
                  <div className="bg-[#fbfbfb] border border-zinc-100 px-3 py-2 rounded-md text-zinc-600 text-[13px] font-semibold">
                    09-10-2025
                  </div>
                </section>
                <section className="flex-1">
                  <h4 className="text-[12px] font-bold text-zinc-400 mb-2">
                    Time
                  </h4>
                  <div className="bg-[#fbfbfb] border border-zinc-100 px-3 py-2 rounded-md text-zinc-600 text-[13px] font-semibold">
                    09:30 AM
                  </div>
                </section>
              </div>
              <section>
                <h4 className="text-[14px] font-bold text-zinc-900 mb-2.5 tracking-tight">
                  For or other Amenities Provided
                </h4>
                <p className="text-zinc-500 text-[12px] font-medium">
                  {details.amenities || "Only Tea"}
                </p>
              </section>
            </div>

            {/* Recruiting Contact */}
            {details.recruitingContact && (
              <section className="pt-2">
                <h4 className="text-[15px] font-bold text-zinc-900 mb-4 tracking-tight">
                  Recruiting Contact
                </h4>
                <div className="flex items-center gap-4">
                  <div className="w-21 h-21 rounded-full overflow-hidden shrink-0 bg-white border border-zinc-100 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
                    <Image
                      src={details.recruitingContact.avatar}
                      alt={details.recruitingContact.name}
                      width={84}
                      height={84}
                      className="object-cover rounded-full"
                      unoptimized
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h5 className="text-[18px] font-bold text-zinc-900 tracking-tight leading-none">
                      {details.recruitingContact.name}
                    </h5>
                    <div className="flex flex-col gap-1.5 mt-1">
                      <div className="flex items-center gap-2.5 text-[12px] text-zinc-500 font-medium">
                        <Mail size={14} className="text-zinc-400" />
                        <span>{details.recruitingContact.email}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-[12px] text-zinc-500 font-medium">
                        <Phone size={14} className="text-zinc-400" />
                        <span>{details.recruitingContact.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-[12px] font-bold text-zinc-900 mt-2 ml-25 tracking-tight uppercase opacity-60">
                  Manager
                </p>
              </section>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
