import { useEffect, useRef, useState } from "react";
import { Mail, Phone } from "lucide-react";
import profile from "@/data/pokedexProfile.json";

export function ContactLinks() {
  const links = profile.pokedexEntry.links;
  const [notice, setNotice] = useState("");
  const [clock, setClock] = useState({play:"00:00", local:"--:--:--"});
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const update = () => {
      const seconds = Math.floor(performance.now() / 1000);
      const pad = (n: number) => String(n).padStart(2, "0");
      setClock({play:pad(Math.floor(seconds / 60))+":"+pad(seconds % 60), local:new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false})});
    };
    const initial = setTimeout(update, 0);
    const interval = setInterval(update, 1000);
    return () => {clearTimeout(initial); clearInterval(interval); if(timeout.current) clearTimeout(timeout.current);};
  }, []);
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice("COPIED!");
    } catch { setNotice(value); }
    if(timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setNotice(""), 2000);
  }
  return <><div className="card-clocks"><span>PLAY TIME <b>{clock.play}</b></span><span>LOCAL <b>{clock.local}</b></span></div>
  <div className="trainer-links"><span className="copy-notice" role="status">{notice}</span>
    <button onClick={()=>copy(links.email.replace(/^mailto:/,""))} aria-label="Copy email address" title="Copy email address"><Mail/></button>
    <button onClick={()=>copy(links.phone)} aria-label="Copy phone number" title="Copy phone number"><Phone/></button>
    <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.5 2h-17C2.67 2 2 2.67 2 3.5v17c0 .83.67 1.5 1.5 1.5h17c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.2c0-1.4-.45-2.2-1.6-2.2-1.3 0-1.9.9-1.9 2.2V19h-3V9h2.9v1.4c.6-1 1.6-1.6 3-1.6 2.3 0 3.6 1.5 3.6 4.5V19Z"/></svg></a>
  </div></>;
}
