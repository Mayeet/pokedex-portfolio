import { useState } from "react";
import { Search } from "lucide-react";
import profile from "@/data/pokedexProfile.json";
import { RecordDetails, TypeBadge } from "./RecordDetails";

const projects = profile.projects;
const categories = ["All", ...new Set(projects.map(project => project.category))];

export default function ProjectsPanel() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const visible = projects.filter(project =>
    (category === "All" || project.category === category) &&
    [project.title, project.subtitle, ...project.tools].some(value => value.toLowerCase().includes(query))
  );

  return <>
    <div className="tm-heading"><h2>TM case</h2>
      <span className="count" role="status">{visible.length} of {projects.length} projects</span></div>
    <label className="project-search"><Search size={18} aria-hidden="true" /><input type="search" aria-label="Search projects"
      placeholder="Search titles, subtitles or tools" value={search} onChange={event => setSearch(event.target.value)} /></label>
    <div className="filters" role="group" aria-label="Project category">{categories.map(value =>
      <button key={value} aria-pressed={category === value} onClick={() => setCategory(value)}>{value}</button>)}</div>
    <div className="phase-stack">{visible.map(project => <article className="phase-card tm-card" key={project.tmNumber}>
      <div className="record-line"><b>{project.tmNumber}</b><TypeBadge type={project.type} /><small>{project.category}</small></div>
      <h3>{project.title}</h3><p className="meta">{project.subtitle}</p>
      <strong className="metric">{project.headlineMetric}</strong>
      <RecordDetails tools={project.tools} bullets={project.bullets} />
    </article>)}
    {!visible.length && <div className="phase-card"><p>No matching projects.</p><button className="clear" onClick={() => { setCategory("All"); setSearch(""); }}>Clear filters</button></div>}</div>
  </>;
}
