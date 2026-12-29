"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MagnifyingGlassIcon,
  XIcon,
  ArrowsCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface FilterConfig {
  key: string;
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}

export interface FilterProps {
  search?: string;
  onSearchChange?: (val: string) => void;
  debounceMs?: number;
  filters?: FilterConfig[];
  onReset?: () => void;
  placeholder?: string;
  className?: string;
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}

function FilterSelect({ label, value, options, onChange }: FilterSelectProps) {
  const ALL_VALUE = "__ALL__";
  const currentValue = value || ALL_VALUE;

  const handleValueChange = (val: string | null) => {
    onChange(!val || val === ALL_VALUE ? "" : val);
  };

  return (
    <Select value={currentValue} onValueChange={handleValueChange}>
      <SelectTrigger
        className={cn(
          value
            ? "bg-primary text-primary-foreground font-bold"
            : "bg-background text-foreground font-serif"
        )}
      >
        <SelectValue placeholder={`${label}: All`}>
          {value ? `${label}: ${value}` : `${label}: All`}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_VALUE}>{label}: All</SelectItem>
        {options.map((opt) => (
          <SelectItem key={opt} value={opt}>
            {opt}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function Filter({
  search = "",
  onSearchChange,
  debounceMs = 300,
  filters = [],
  onReset,
  placeholder = "Search by title or description...",
  className,
}: FilterProps) {
  const [localSearch, setLocalSearch] = useState<string>(search);
  const [prevSearch, setPrevSearch] = useState<string>(search);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (search !== prevSearch) {
    setPrevSearch(search);
    setLocalSearch(search);
  }

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const handleInputChange = (val: string) => {
    setLocalSearch(val);
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      onSearchChange?.(val);
    }, debounceMs);
  };

  const handleClearSearch = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    setLocalSearch("");
    onSearchChange?.("");
  };

  const handleReset = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    setLocalSearch("");
    onReset?.();
  };

  const hasActiveFilter = Boolean(
    localSearch || filters.some((f) => Boolean(f.value))
  );

  return (
    <div
      className={cn(
        "bg-card border-2 border-border p-4 shadow-retro my-2 flex flex-col lg:flex-row items-center gap-3 w-full",
        className
      )}
    >
      {/* 1. Debounced Search Bar Input */}
      <div className="relative flex-1 w-full">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
          <MagnifyingGlassIcon size={18} weight="bold" />
        </div>
        <input
          type="text"
          value={localSearch}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2.5 bg-background border-2 border-border font-serif text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-retro placeholder:text-muted-foreground transition-all"
        />
        {localSearch && (
          <button
            type="button"
            onClick={handleClearSearch}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground cursor-pointer"
            title="Clear search"
          >
            <XIcon size={16} weight="bold" />
          </button>
        )}
      </div>

      {/* 2. Generic Dropdown Filters Side-by-Side */}
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full lg:w-auto">
        {filters.map((f) => (
          <FilterSelect
            key={f.key}
            label={f.label}
            value={f.value}
            options={f.options}
            onChange={f.onChange}
          />
        ))}

        {/* Reset Filter Button */}
        {hasActiveFilter && onReset && (
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto bg-accent text-accent-foreground border-2 border-border px-3 py-2.5 text-xs font-bold font-mono flex items-center justify-center gap-1.5 shadow-retro hover-retro-lift cursor-pointer whitespace-nowrap"
            title="Reset all filters"
          >
            <ArrowsCounterClockwiseIcon size={16} weight="bold" />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
}
