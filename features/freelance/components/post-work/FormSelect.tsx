/**
 * FormSelect — Styled dropdown select replacing native browser select
 *
 * Features:
 * - Custom chevron icon
 * - Proper keyboard navigation
 * - Click-outside to close
 * - Inline error display
 * - Consistent design system styling
 * - ARIA attributes for accessibility
 */

"use client";

import React, {
  memo,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { FieldError } from "react-hook-form";
import { ChevronDown } from "lucide-react";

interface FormSelectOption {
  value: string;
  label: string;
}

interface FormSelectProps {
  label: string;
  options: ReadonlyArray<FormSelectOption>;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: FieldError;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  /** Stable ID to avoid useId() hydration mismatches. Falls back to useId(). */
  id?: string;
}

const FormSelect = memo(
  ({
    label,
    options,
    value,
    onChange,
    onBlur,
    error,
    placeholder = "Select an option",
    required = false,
    disabled = false,
    className = "",
    id: externalId,
  }: FormSelectProps) => {
    const autoId = useId();
    const fieldId = externalId ?? autoId;
    const errorId = `${fieldId}-error`;
    const listboxId = `${fieldId}-listbox`;
    const hasError = Boolean(error);

    const [isOpen, setIsOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const containerRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    const selectedLabel = options.find((o) => o.value === value)?.label ?? "";

    /* Close on click outside */
    useEffect(() => {
      const handler = (e: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(e.target as Node)
        ) {
          setIsOpen(false);
        }
      };
      document.addEventListener("mousedown", handler);
      return () => document.removeEventListener("mousedown", handler);
    }, []);

    /* Scroll highlighted option into view */
    useEffect(() => {
      if (isOpen && listRef.current && highlightedIndex >= 0) {
        const el = listRef.current.children[highlightedIndex] as
          | HTMLElement
          | undefined;
        el?.scrollIntoView({ block: "nearest" });
      }
    }, [highlightedIndex, isOpen]);

    const toggleOpen = useCallback(() => {
      if (!disabled) {
        setIsOpen((prev) => !prev);
      }
    }, [disabled]);

    const selectOption = useCallback(
      (optionValue: string) => {
        onChange(optionValue);
        setIsOpen(false);
        onBlur?.();
      },
      [onChange, onBlur],
    );

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent) => {
        if (disabled) return;

        switch (e.key) {
          case "Enter":
          case " ": {
            e.preventDefault();
            if (isOpen && highlightedIndex >= 0) {
              selectOption(options[highlightedIndex].value);
            } else {
              setIsOpen(true);
            }
            break;
          }
          case "ArrowDown": {
            e.preventDefault();
            if (!isOpen) {
              setIsOpen(true);
            } else {
              setHighlightedIndex((prev) =>
                prev < options.length - 1 ? prev + 1 : 0,
              );
            }
            break;
          }
          case "ArrowUp": {
            e.preventDefault();
            if (!isOpen) {
              setIsOpen(true);
            } else {
              setHighlightedIndex((prev) =>
                prev > 0 ? prev - 1 : options.length - 1,
              );
            }
            break;
          }
          case "Escape": {
            setIsOpen(false);
            break;
          }
          case "Tab": {
            setIsOpen(false);
            break;
          }
        }
      },
      [disabled, isOpen, highlightedIndex, options, selectOption],
    );

    return (
      <div className="flex flex-col gap-1.5" ref={containerRef}>
        {/* Label */}
        <label
          htmlFor={fieldId}
          className="text-[13px] font-semibold text-zinc-900"
        >
          {label}
          {required && (
            <span className="text-red-500 ml-0.5" aria-hidden="true">
              *
            </span>
          )}
        </label>

        {/* Select trigger */}
        <div className="relative">
          <button
            type="button"
            id={fieldId}
            role="button"
            // aria-expanded={isOpen ? "true" : "false"}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls={isOpen ? listboxId : undefined}
            aria-label={label}
            aria-describedby={hasError ? errorId : undefined}
            onClick={toggleOpen}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              /* Delay to allow option click to register */
              setTimeout(() => {
                if (!containerRef.current?.contains(document.activeElement)) {
                  setIsOpen(false);
                  onBlur?.();
                }
              }, 150);
            }}
            disabled={disabled}
            className={[
              "w-full flex items-center justify-between px-4 py-3 text-[13px] text-left",
              "border rounded-lg outline-none transition-all duration-200 bg-white",
              hasError
                ? "border-red-400 focus:ring-2 focus:ring-red-200 focus:border-red-400"
                : "border-zinc-200 focus:ring-2 focus:ring-[#2d3282]/10 focus:border-[#2d3282]",
              disabled
                ? "opacity-60 cursor-not-allowed bg-zinc-50"
                : "cursor-pointer",
              className,
            ].join(" ")}
          >
            <span className={selectedLabel ? "text-zinc-800" : "text-zinc-400"}>
              {selectedLabel || placeholder}
            </span>
            <ChevronDown
              size={16}
              className={`text-zinc-400 transition-transform duration-200 shrink-0 ml-2 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown list */}
          {isOpen && (
            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              className={[
                "absolute z-50 w-full mt-1 py-1 bg-white border border-zinc-200",
                "rounded-lg shadow-lg max-h-55 overflow-y-auto",
                "animate-in fade-in-0 zoom-in-95 duration-100",
              ].join(" ")}
            >
              {options.map((option, idx) => (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={value === option.value}
                  onMouseDown={(e) => {
                    /* Prevent button blur so onClick fires reliably */
                    e.preventDefault();
                    selectOption(option.value);
                  }}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  className={[
                    "px-4 py-2.5 text-[13px] cursor-pointer transition-colors duration-100",
                    value === option.value
                      ? "bg-[#2d3282]/5 text-[#2d3282] font-medium"
                      : "text-zinc-700",
                    highlightedIndex === idx && value !== option.value
                      ? "bg-zinc-50"
                      : "",
                  ].join(" ")}
                >
                  {option.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Error */}
        {hasError && (
          <p
            id={errorId}
            className="text-[11px] text-red-500 mt-0.5"
            role="alert"
          >
            {error?.message}
          </p>
        )}
      </div>
    );
  },
);

FormSelect.displayName = "FormSelect";

export default FormSelect;
