"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import profile from "@/data/pokedexProfile.json";

export default function ProfileSprite({ shiny }: { shiny: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const reduce = useReducedMotion();
  const entry = profile.pokedexEntry;
  return <div className="sprite-stage">
    <span className="stage-id">DEX / {entry.dexNumber}</span>
    {!loaded && <><div className="scope" aria-hidden="true"><div className="ball" /><i className="trainer" /></div>
      <span className="ready"><i /> Sprite Slot Ready</span></>}
    <Image src={shiny ? entry.sprites.shiny : entry.sprites.normal} alt={entry.name + " sprite"}
      width={156} height={156} unoptimized style={{ opacity: loaded ? 1 : 0 }}
      onLoad={event => setLoaded(event.currentTarget.naturalWidth > 0)} onError={() => setLoaded(false)} />
    {!reduce && <motion.i aria-hidden="true" className="flash" initial={{ opacity: 0.26 }} animate={{ opacity: 0 }} />}
  </div>;
}
