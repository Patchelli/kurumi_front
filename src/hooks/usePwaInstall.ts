import { useEffect, useMemo, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function isIos() {
  const ua = window.navigator.userAgent.toLowerCase();
  return /iphone|ipad|ipod/.test(ua);
}

function isInStandaloneMode() {
  const iosStandalone = (window.navigator as any).standalone === true;
  const displayModeStandalone = window.matchMedia?.("(display-mode: standalone)")?.matches;
  return iosStandalone || displayModeStandalone;
}

export function usePwaInstall() {
  const [androidPrompt, setAndroidPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  const ios = useMemo(() => typeof window !== "undefined" && isIos(), []);
  const standalone = useMemo(() => typeof window !== "undefined" && isInStandaloneMode(), []);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setAndroidPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const canInstallAndroid = !!androidPrompt && !standalone;
  const shouldShowIosHint = ios && !standalone;

  const installAndroid = async () => {
    if (!androidPrompt) return;
    await androidPrompt.prompt();
    await androidPrompt.userChoice;
    setAndroidPrompt(null);
  };

  return {
    canInstallAndroid,
    installAndroid,
    shouldShowIosHint,
    isStandalone: standalone,
  };
}
