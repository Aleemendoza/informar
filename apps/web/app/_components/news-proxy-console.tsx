"use client";

import { useEffect } from "react";
import type { ProxyNewsDebug, ProxyNewsResponse } from "../../lib/news-proxy";

type NewsProxyConsoleProps = {
  headlines: ProxyNewsResponse | null;
  everything: ProxyNewsResponse | null;
  debug: ProxyNewsDebug | null;
};

export function NewsProxyConsole({ headlines, everything, debug }: NewsProxyConsoleProps) {
  useEffect(() => {
    console.group("[Informar] news-proxy payload");
    console.log("debug", debug);
    console.log("top-headlines", headlines);
    console.log("everything", everything);
    console.groupEnd();
  }, [debug, headlines, everything]);

  return null;
}
