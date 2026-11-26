import profile from "@/data/pokedexProfile.json";

const labels = {
  analyticsAndTech: "Analytics & Technology",
  supplyChainAndProduct: "Supply Chain & Product",
  aiAndCloud: "AI & Cloud",
} as const;

export default function ProfileGroups({ resume = false }: { resume?: boolean }) {
  const Heading = resume ? "h2" : "h3";
  return <div className="profile-groups">
    <section><Heading>Organizations</Heading><ul className="group-items">
      {profile.organizations.map(org => <li key={org}>{org}</li>)}</ul></section>
    <section><Heading>{resume ? "Skills" : "Skills matrix"}</Heading><dl className="skill-groups">
      {(Object.keys(labels) as (keyof typeof labels)[]).map(key => <div key={key}>
        <dt>{labels[key]}</dt><dd>{profile.skills[key].join(" · ")}</dd>
      </div>)}</dl></section>
  </div>;
}
