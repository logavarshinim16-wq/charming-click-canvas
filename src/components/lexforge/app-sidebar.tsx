import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, ScanSearch, Library, GitCompareArrows, Grid3x3, Boxes, FlaskConical, FileText, Settings, Scale } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Feature Analyzer", url: "/analyzer", icon: ScanSearch },
  { title: "Legal Frameworks", url: "/frameworks", icon: Library },
  { title: "Conflict Detection", url: "/conflicts", icon: GitCompareArrows },
  { title: "Conflict Matrix", url: "/matrix", icon: Grid3x3 },
  { title: "Solution Generator", url: "/solutions", icon: Boxes },
  { title: "Regulatory Simulator", url: "/simulator", icon: FlaskConical },
  { title: "Compliance Reports", url: "/reports", icon: FileText },
  { title: "Settings", url: "/settings", icon: Settings },
] as const;

export function AppSidebar() {
  const { state, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed";
  const path = useRouterState({ select: (r) => r.location.pathname });
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-1 py-2">
          <div className="bg-gradient-primary grid h-8 w-8 shrink-0 place-items-center rounded-lg text-primary-foreground"><Scale className="h-4 w-4" /></div>
          {!collapsed && <span className="font-display text-lg font-semibold">Lex<span className="text-gradient">Forge</span></span>}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((it) => (
                <SidebarMenuItem key={it.url}>
                  <SidebarMenuButton asChild isActive={path === it.url} tooltip={it.title}>
                    <Link to={it.url} onClick={() => setOpenMobile(false)}>
                      <it.icon className="h-4 w-4" />
                      <span>{it.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
