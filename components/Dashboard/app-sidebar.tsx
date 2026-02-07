"use client";

import { useEffect } from "react";

import { NavMain } from "@/components/Dashboard/nav-main";
import { NavSecondary } from "@/components/Dashboard/nav-secondary";
import { NavUser } from "@/components/Dashboard/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import clsx from "clsx";
import { useModules } from "./modules";
import { useTheme } from "@/app/_context/ThemeContext";
import { Store } from "lucide-react";
import { useSession } from "next-auth/react";
import { Link } from "next-view-transitions";
import { useProducts } from "@/app/(dashboard)/products/_hooks/useProducts";
import { usePathname, useRouter } from "next/navigation";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  useProducts();

  const pathname = usePathname();
  const router = useRouter();

  const { theme } = useTheme();
  const data = useModules();

  useEffect(() => {
    // TODO: mejorar esto
    const currentModule = data.navMain.find((item) =>
      item.url.includes(pathname)
    );

    if (currentModule?.hidden) {
      router.back();
    }
  }, [pathname]);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href="/dashboard">
                <div className="flex items-center space-x-2">
                  <Store className="h-6 w-6 text-primary" />
                  <span className="font-bold text-lg">BPOX</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
