import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import profile from "@/data/pokedexProfile.json";

export const metadata: Metadata = {
  title: profile.pokedexEntry.name,
  description: profile.pokedexEntry.flavorText,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
