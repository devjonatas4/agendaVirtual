import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Instagram, Lock, MessageCircle, Music, Youtube } from "lucide-react";

import agendajs from "@/assets/agenda-js.jpeg";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/booking";
import { getPublicProfile } from "@/lib/public-profile.functions";

const publicProfileQuery = queryOptions({
  queryKey: ["public_profile", "public"],
  queryFn: () => getPublicProfile(),
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jessica Norma — Cantora evangélica | Agendamentos" },
      {
        name: "description",
        content: "Leve o louvor de Jessica Norma à sua igreja. Fale direto no WhatsApp para agendar.",
      },
      { property: "og:title", content: "Jessica Norma — Cantora evangélica" },
      {
        property: "og:description",
        content: "Leve o louvor de Jessica Norma à sua igreja. Agende pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publicProfileQuery),
  component: LinkPage,
});

function LinkPage() {
  const { data: profile } = useSuspenseQuery(publicProfileQuery);
  const name = profile?.artist_name || "Jessica Norma";
  const tagline = profile?.tagline || "Cantora evangélica";
  const message = profile?.booking_message || `Olá, ${name}! Gostaria de agendar uma data.`;

  const socials = [
    { href: profile?.instagram, label: "Instagram", icon: Instagram },
    { href: profile?.youtube, label: "YouTube", icon: Youtube },
    { href: profile?.spotify, label: "Ouvir as músicas", icon: Music },
  ].filter((s) => s.href);

  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-night text-night-foreground">
      {/* Foto enquadrada no topo para deixar o rosto e o punho erguido 100% livres */}
      <img
        src={agendajs}
        alt={name}
        className="absolute inset-0 h-[72vh] w-full object-cover object-[center_18%] sm:h-full sm:object-top"
      />
      {/* Degradê suave apenas da cintura para baixo para destacar o texto sem escurecer o rosto */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-night/65 to-night" />

      <div className="relative mx-auto flex min-h-[100dvh] max-w-md flex-col justify-end px-6 pb-8 pt-[48vh] text-center sm:pt-[44vh]">
        <p className="animate-rise text-xs font-bold uppercase tracking-[0.32em] text-gold drop-shadow">
          {tagline}
        </p>
        <h1
          className="animate-rise mt-2 text-4xl font-bold leading-tight tracking-tight sm:text-6xl"
          style={{ animationDelay: "80ms" }}
        >
          {name}
        </h1>
        <div
          className="animate-rise mx-auto mt-4 h-px w-24 bg-gold-gradient"
          style={{ animationDelay: "140ms" }}
        />
        <p
          className="animate-rise mx-auto mt-4 max-w-xs text-base leading-relaxed text-night-foreground/90"
          style={{ animationDelay: "200ms" }}
        >
          Para agendar conosco entre em contato e nos acompanhe em nossas plataformas digitais
        </p>

        <div
          className="animate-rise mt-6 flex w-full flex-col gap-3"
          style={{ animationDelay: "280ms" }}
        >
          {profile?.whatsapp ? (
            <Button asChild variant="whatsapp" size="xl" className="h-14 w-full text-base font-semibold shadow-lg">
              <a href={whatsappLink(profile.whatsapp, message)} target="_blank" rel="noreferrer">
                <MessageCircle className="size-5" />
                Agendar pelo WhatsApp
              </a>
            </Button>
          ) : (
            <Button variant="whatsapp" size="xl" className="h-14 w-full text-base font-semibold" disabled>
              <MessageCircle className="size-5" />
              WhatsApp em breve
            </Button>
          )}

          {socials.map(({ href, label, icon: Icon }) => (
            <Button key={label} asChild variant="stage" size="xl" className="h-13 w-full text-base">
              <a href={href} target="_blank" rel="noreferrer">
                <Icon className="size-5" />
                {label}
              </a>
            </Button>
          ))}
        </div>

        <div className="pt-8">
          <Link
            to="/agenda"
            className="inline-flex items-center gap-1.5 text-sm text-night-foreground/60 transition-colors hover:text-gold"
          >
            <Lock className="size-3.5" />
            Área da equipe
          </Link>
        </div>
      </div>
    </main>
  );
}
