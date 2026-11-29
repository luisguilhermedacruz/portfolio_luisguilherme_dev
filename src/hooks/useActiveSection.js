import { useEffect, useState } from "react";

/*
  "Hook" é uma função do React que guarda lógica reaproveitável.
  Este aqui descobre QUAL seção está aparecendo na tela agora.

  Como funciona:
  - O IntersectionObserver é um "vigia" do navegador.
  - Ele avisa quando uma seção entra no meio da tela.
  - Quando isso acontece, guardamos o id dela (ex.: "about").
*/
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // Só conta como "ativa" quando a seção passa pela faixa do meio da tela
      { rootMargin: "-45% 0px -50% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Quando o componente sai da tela, desligamos o vigia
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
