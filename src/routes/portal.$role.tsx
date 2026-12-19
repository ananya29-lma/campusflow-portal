import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";

import { PortalShell } from "@/components/portal/shell";
import { getRole } from "@/lib/portal/roles";

export const Route = createFileRoute("/portal/$role")({
  beforeLoad: ({ params }) => {
    if (!getRole(params.role)) throw notFound();
  },
  component: RoleLayout,
});

function RoleLayout() {
  const { role } = Route.useParams();
  const config = getRole(role);
  if (!config) return <Outlet />;
  return (
    <PortalShell role={config}>
      <Outlet />
    </PortalShell>
  );
}
