// Derived from work described in portfolio-projects.ts and the home highlights.
const items = [
  ["Linux VPS", "SSH access, hardening, and production deployments"],
  ["Nginx + SSL", "Reverse proxy, certificates, and domain/DNS setup"],
  ["Release checks", "Pre- and post-deploy verification of production releases"],
  ["CI/CD", "Automated build and release pipelines (VRM portal)"],
  ["Webhook handlers", "Payment event processing (Scotiabank, IAVE)"],
  ["REST integrations", "External API coordination with PHP, Node.js, and Django"],
  ["Supabase / Firebase", "Auth and database-backed application logic"],
  ["PostgreSQL + Prisma", "Schema, migrations, and database-backed workflows"],
] as const;

export function InfrastructureTools() {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map(([name, text]) => (
        <li
          key={name}
          className="flex flex-col gap-1 py-2 sm:flex-row sm:gap-6"
        >
          <span className="font-mono text-sm sm:w-44 sm:shrink-0">{name}</span>
          <span className="text-sm text-muted-foreground">{text}</span>
        </li>
      ))}
    </ul>
  );
}
