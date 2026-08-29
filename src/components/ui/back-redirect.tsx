"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface BackRedirectProps {
  url: string;
}

export function BackRedirect({ url }: BackRedirectProps) {
  const router = useRouter();

  useEffect(() => {
    // Adiciona uma entrada extra no histórico assim que a página carrega
    window.history.pushState(null, "", window.location.href);

    const handlePopState = () => {
      // Quando o usuário tenta voltar (botão voltar do navegador),
      // nós o redirecionamos para a URL desejada
      window.location.href = url;
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [url]);

  return null;
}
