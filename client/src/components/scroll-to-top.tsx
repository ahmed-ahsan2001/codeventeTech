import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "wouter";

function scrollToHash() {
  const hash = decodeURIComponent(window.location.hash.slice(1));
  if (!hash) return false;
  const target = document.getElementById(hash);
  if (!target) return false;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

function scrollToHashWhenReady() {
  let tries = 0;
  const tick = () => {
    if (scrollToHash() || tries >= 24) return;
    tries += 1;
    window.setTimeout(tick, 50);
  };
  tick();
}

export default function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    if (window.location.hash) {
      scrollToHashWhenReady();
      return;
    }

    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location]);

  useEffect(() => {
    const onHashNav = () => {
      if (window.location.hash) scrollToHashWhenReady();
    };

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || !url.hash) return;
      if (url.pathname !== window.location.pathname) return;
      window.setTimeout(scrollToHashWhenReady, 0);
    };

    window.addEventListener("hashchange", onHashNav);
    window.addEventListener("popstate", onHashNav);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHashNav);
      window.removeEventListener("popstate", onHashNav);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
