"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { FaqItem } from "@/data/faq";
import { RichParagraph } from "./CallToAction";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndices, setOpenIndices] = useState<number[]>(() =>
    items.map((_, i) => i)
  );

  const toggle = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const expandAll = () => setOpenIndices(items.map((_, i) => i));
  const collapseAll = () => setOpenIndices([]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 pb-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {items.length} Answered Questions for Schertz Property Owners
        </p>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <button
            type="button"
            onClick={expandAll}
            className="body-link cursor-pointer"
          >
            Expand All
          </button>
          <span className="text-stone-300">|</span>
          <button
            type="button"
            onClick={collapseAll}
            className="body-link cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        return (
          <div
            key={item.question}
            className="rounded-2xl border border-stone-200 bg-white shadow-xs overflow-hidden transition-colors hover:border-amber-300"
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 font-mono text-xs font-extrabold text-amber-900 mt-0.5">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                  {item.question}
                </h2>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-amber-700 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-stone-100 px-5 pb-6 pt-4 sm:px-6 sm:pl-16">
                    <RichParagraph
                      segments={item.answer}
                      className="text-sm sm:text-base leading-relaxed text-slate-700"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
