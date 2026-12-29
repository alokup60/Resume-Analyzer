import { useEffect, useState } from "react";
import { BookOpen, Compass, ExternalLink, PlayCircle } from "lucide-react";
import { Badge, Card } from "../../components/ui/index.ts";
import { apiRequest } from "../../services/api/apiClient.ts";

interface RoleResourceLink {
  type: "docs" | "youtube" | "roadmap";
  label: string;
  url: string;
}

interface TargetRoleItem {
  id: string;
  title: string;
  resources?: RoleResourceLink[];
}

export interface RoleResourcesCardProps {
  targetRole: string;
}

const RESOURCE_META = {
  docs: { icon: BookOpen, badge: "Docs", tone: "info" as const },
  youtube: { icon: PlayCircle, badge: "YouTube", tone: "warning" as const },
  roadmap: { icon: Compass, badge: "Roadmap", tone: "success" as const },
};

/**
 * Fetches and renders curated Docs, YouTube, and roadmap.sh links for the active target role.
 */
export function RoleResourcesCard({ targetRole }: RoleResourcesCardProps) {
  const [resources, setResources] = useState<RoleResourceLink[]>([]);

  useEffect(() => {
    let cancelled = false;
    apiRequest<{ roles: TargetRoleItem[] }>(
      `/target-roles?q=${encodeURIComponent(targetRole)}`,
    )
      .then((res) => {
        if (cancelled) return;
        const normalized = targetRole.trim().toLowerCase();
        const match =
          res.roles.find((r) => r.title.toLowerCase() === normalized) ??
          res.roles[0];
        setResources(match?.resources ?? []);
      })
      .catch(() => {
        // Non-blocking: roadmap works cleanly even without remote resource links
      });

    return () => {
      cancelled = true;
    };
  }, [targetRole]);

  if (resources.length === 0) return null;

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="type-section-title text-primary">
            Curated learning resources
          </h2>
          <p className="type-caption mt-0.5 text-secondary">
            Recommended documentation, YouTube channels, and roadmap for {targetRole}.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {resources.map((item) => {
          const meta = RESOURCE_META[item.type];
          const Icon = meta.icon;
          return (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-card ui-card-interactive ui-focus-ring flex flex-col justify-between gap-3 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge tone={meta.tone}>{meta.badge}</Badge>
                <ExternalLink className="size-3.5 text-muted" aria-hidden="true" />
              </div>
              <div className="flex items-center gap-2">
                <Icon className="size-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <span className="type-body-sm !font-semibold text-primary">{item.label}</span>
              </div>
            </a>
          );
        })}
      </div>
    </Card>
  );
}
