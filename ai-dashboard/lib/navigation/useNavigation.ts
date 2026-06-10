"use client";

/**
 * useNavigation — Active route and navigation state hook.
 */

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import {
  isRouteActive,
  resolveActiveRoute,
  shouldHideNavigation,
  shouldShowSidebar,
} from "./config";
import { SIDEBAR_STORAGE_KEY, type SidebarMode } from "./types";

export function useNavigation() {
  const pathname = usePathname() ?? "";
  const activeRoute = resolveActiveRoute(pathname);
  const hidden = shouldHideNavigation(pathname);
  const showSidebar = shouldShowSidebar(pathname);

  const isActive = useCallback(
    (route: string) => isRouteActive(pathname, route),
    [pathname],
  );

  return {
    pathname,
    activeRoute,
    hidden,
    showSidebar,
    isActive,
  };
}

export function useSidebarState() {
  const [mode, setMode] = useState<SidebarMode>("expanded");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (stored === "true") setMode("collapsed");
    setHydrated(true);
  }, []);

  const toggle = useCallback(() => {
    setMode((current) => {
      const next = current === "expanded" ? "collapsed" : "expanded";
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next === "collapsed"));
      return next;
    });
  }, []);

  const collapse = useCallback(() => {
    setMode("collapsed");
    localStorage.setItem(SIDEBAR_STORAGE_KEY, "true");
  }, []);

  const expand = useCallback(() => {
    setMode("expanded");
    localStorage.setItem(SIDEBAR_STORAGE_KEY, "false");
  }, []);

  return { mode, hydrated, toggle, collapse, expand, collapsed: mode === "collapsed" };
}
