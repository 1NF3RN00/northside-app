"use client";

/**
 * BusinessPlaceSearch — Google Places autocomplete with manual fallback
 *
 * Uses the Places API (New) programmatic autocomplete instead of the legacy
 * google.maps.places.Autocomplete widget, which is unavailable to new API keys.
 */

import { Loader } from "@googlemaps/js-api-loader";
import { Plus, Search } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { fieldVariants } from "@/lib/forms/fieldVariants";
import { cn } from "@/lib/utils";

export interface BusinessPlaceSelection {
  businessName: string;
  googlePlaceId: string;
  googleAddress: string;
  googleMapsUrl: string;
  isManualEntry: boolean;
}

export interface BusinessPlaceSearchProps {
  onSelect: (selection: BusinessPlaceSelection) => void;
  placeholder?: string;
  id?: string;
  "aria-labelledby"?: string;
  className?: string;
}

interface PlaceSuggestion {
  id: string;
  primaryText: string;
  secondaryText: string;
  placePrediction: google.maps.places.PlacePrediction;
}

export function BusinessPlaceSearch({
  onSelect,
  placeholder = "Search Google Business...",
  id,
  "aria-labelledby": ariaLabelledBy,
  className,
}: BusinessPlaceSearchProps) {
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sessionTokenRef =
    useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestIdRef = useRef(0);

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [placesReady, setPlacesReady] = useState(false);
  const [placesError, setPlacesError] = useState<string | null>(null);

  const trimmedQuery = query.trim();
  const showManualOption = trimmedQuery.length > 0;
  const optionCount = suggestions.length + (showManualOption ? 1 : 0);

  const resetSessionToken = useCallback(async () => {
    const { AutocompleteSessionToken } = (await google.maps.importLibrary(
      "places",
    )) as google.maps.PlacesLibrary;
    sessionTokenRef.current = new AutocompleteSessionToken();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function initializePlaces() {
      const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

      if (!apiKey) {
        setPlacesError(
          "Google Maps API key is not configured. You can still add your business manually.",
        );
        return;
      }

      try {
        const loader = new Loader({
          apiKey,
          version: "weekly",
        });

        await loader.load();
        if (cancelled) return;

        await resetSessionToken();
        if (cancelled) return;

        setPlacesReady(true);
      } catch {
        if (cancelled) return;
        setPlacesError(
          "Google Places search is unavailable. You can still add your business manually.",
        );
      }
    }

    void initializePlaces();

    return () => {
      cancelled = true;
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [resetSessionToken]);

  const fetchSuggestions = useCallback(
    async (input: string) => {
      const trimmed = input.trim();
      if (!trimmed || !placesReady) {
        setSuggestions([]);
        setLoading(false);
        return;
      }

      const requestId = ++requestIdRef.current;

      try {
        const { AutocompleteSuggestion } = (await google.maps.importLibrary(
          "places",
        )) as google.maps.PlacesLibrary;

        if (!sessionTokenRef.current) {
          await resetSessionToken();
        }

        const { suggestions: results } =
          await AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: trimmed,
            sessionToken: sessionTokenRef.current ?? undefined,
          });

        if (requestId !== requestIdRef.current) return;

        setSuggestions(
          results
            .map((suggestion) => suggestion.placePrediction)
            .filter(
              (prediction): prediction is google.maps.places.PlacePrediction =>
                prediction !== null,
            )
            .map((prediction) => ({
              id: prediction.placeId,
              primaryText: prediction.mainText?.text ?? prediction.text.text,
              secondaryText: prediction.secondaryText?.text ?? "",
              placePrediction: prediction,
            })),
        );
      } catch {
        if (requestId !== requestIdRef.current) return;
        setSuggestions([]);
        setPlacesError(
          "Google Places search is unavailable. You can still add your business manually.",
        );
      } finally {
        if (requestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    },
    [placesReady, resetSessionToken],
  );

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!trimmedQuery) {
      setSuggestions([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    debounceRef.current = setTimeout(() => {
      void fetchSuggestions(trimmedQuery);
    }, 300);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [trimmedQuery, fetchSuggestions]);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  useEffect(() => {
    setHighlightIndex(0);
  }, [query, suggestions.length, showManualOption]);

  const selectGooglePlace = useCallback(
    async (suggestion: PlaceSuggestion) => {
      try {
        const place = suggestion.placePrediction.toPlace();
        await place.fetchFields({
          fields: ["id", "displayName", "formattedAddress", "googleMapsURI"],
        });

        const placeId = place.id?.replace(/^places\//, "") ?? suggestion.id;

        onSelect({
          businessName: place.displayName ?? suggestion.primaryText,
          googlePlaceId: placeId,
          googleAddress: place.formattedAddress ?? "",
          googleMapsUrl: place.googleMapsURI ?? "",
          isManualEntry: false,
        });

        setQuery(place.displayName ?? suggestion.primaryText);
        setOpen(false);
        setSuggestions([]);
        await resetSessionToken();
      } catch {
        onSelect({
          businessName: suggestion.primaryText,
          googlePlaceId: suggestion.id,
          googleAddress: suggestion.secondaryText,
          googleMapsUrl: "",
          isManualEntry: false,
        });
        setQuery(suggestion.primaryText);
        setOpen(false);
        setSuggestions([]);
        await resetSessionToken();
      }
    },
    [onSelect, resetSessionToken],
  );

  const selectManualEntry = useCallback(() => {
    onSelect({
      businessName: trimmedQuery,
      googlePlaceId: "",
      googleAddress: "",
      googleMapsUrl: "",
      isManualEntry: true,
    });
    setOpen(false);
    setSuggestions([]);
    void resetSessionToken();
  }, [onSelect, resetSessionToken, trimmedQuery]);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      if (trimmedQuery) setOpen(true);
      return;
    }

    if (!open || optionCount === 0) {
      if (event.key === "Escape") setOpen(false);
      return;
    }

    switch (event.key) {
      case "Escape":
        event.preventDefault();
        setOpen(false);
        break;
      case "ArrowDown":
        event.preventDefault();
        setHighlightIndex((index) => Math.min(index + 1, optionCount - 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setHighlightIndex((index) => Math.max(index - 1, 0));
        break;
      case "Enter":
        event.preventDefault();
        if (highlightIndex < suggestions.length) {
          void selectGooglePlace(suggestions[highlightIndex]);
        } else if (showManualOption) {
          selectManualEntry();
        }
        break;
    }
  };

  const showDropdown =
    open && trimmedQuery.length > 0 && (optionCount > 0 || loading);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <Search
        size={18}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-subtle pointer-events-none"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        id={id}
        type="text"
        role="combobox"
        aria-expanded={showDropdown}
        aria-controls={`${listboxId}-listbox`}
        aria-autocomplete="list"
        aria-labelledby={ariaLabelledBy}
        value={query}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
          setPlacesError(null);
        }}
        onFocus={() => {
          if (trimmedQuery) setOpen(true);
        }}
        onKeyDown={handleKeyDown}
        className={cn(fieldVariants({ variant: "operational", inputSize: "md" }), "pl-12")}
      />

      <div
        className={cn(
          "absolute left-0 right-0 top-[calc(100%+0.375rem)] z-dropdown",
          "rounded-md border border-glass-border bg-overlay-nav backdrop-blur-glass shadow-panel",
          "overflow-hidden transition-fast origin-top",
          showDropdown
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-[0.98] pointer-events-none",
        )}
      >
        <ul
          id={`${listboxId}-listbox`}
          role="listbox"
          aria-label="Business search results"
          className="max-h-dropdown overflow-y-auto py-2"
        >
          {loading && suggestions.length === 0 && (
            <li className="px-4 py-3 text-body-sm text-muted-subtle">
              Searching...
            </li>
          )}

          {!loading &&
            suggestions.length === 0 &&
            !showManualOption && (
              <li className="px-4 py-3 text-body-sm text-muted-subtle">
                Start typing to search businesses
              </li>
            )}

          {suggestions.map((suggestion, index) => {
            const isHighlighted = index === highlightIndex;

            return (
              <li
                key={suggestion.id}
                role="option"
                aria-selected={isHighlighted}
                onMouseEnter={() => setHighlightIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => void selectGooglePlace(suggestion)}
                className={cn(
                  "px-4 py-3 cursor-pointer transition-fast",
                  isHighlighted && "bg-accent-surface",
                )}
              >
                <p className="text-body-sm font-medium">{suggestion.primaryText}</p>
                {suggestion.secondaryText && (
                  <p className="text-caption text-muted-subtle mt-0.5">
                    {suggestion.secondaryText}
                  </p>
                )}
              </li>
            );
          })}

          {showManualOption && (
            <li
              role="option"
              aria-selected={highlightIndex === suggestions.length}
              onMouseEnter={() => setHighlightIndex(suggestions.length)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={selectManualEntry}
              className={cn(
                "flex items-center gap-2 px-4 py-3 cursor-pointer transition-fast border-t border-glass-border",
                highlightIndex === suggestions.length && "bg-accent-surface",
              )}
            >
              <Plus size={16} className="shrink-0 text-accent-muted" />
              <span className="text-body-sm font-medium">
                Add &ldquo;{trimmedQuery}&rdquo;
              </span>
            </li>
          )}
        </ul>
      </div>

      {placesError && (
        <p className="mt-2 text-caption text-muted-subtle">{placesError}</p>
      )}
    </div>
  );
}
