import {
  LayoutDashboardIcon,
  CameraIcon,
  ClipboardListIcon,
  DatabaseIcon,
  FileCodeIcon,
  FileIcon,
  FileTextIcon,
  HelpCircleIcon,
  SearchIcon,
  SettingsIcon,
  ShoppingCart,
  ClipboardList,
  Receipt,
  Package,
  Tags,
  Warehouse,
  Users,
  BarChart3,
  HandPlatter,
  ShoppingBasket,
  ChefHat,
  UserCircle,
  Store,
  Layers,
  Settings,
} from "lucide-react";

export const useModules = () => {
  return {
    navMain: [
      {
        label: "Dashboard",
        href: "/admin",
        icon: Store,
      },
      { href: "/admin/products", label: "Productos", icon: Package },
      { href: "/admin/sections", label: "Secciones", icon: Layers },
      { href: "/admin/settings", label: "Configuración", icon: Settings },
    ],
    // navClouds: [
    //   {
    //     title: "Capture",
    //     icon: CameraIcon,
    //     isActive: true,
    //     url: "#",
    //     items: [
    //       {
    //         title: "Active Proposals",
    //         url: "#",
    //       },
    //       {
    //         title: "Archived",
    //         url: "#",
    //       },
    //     ],
    //   },
    //   {
    //     title: "Proposal",
    //     icon: FileTextIcon,
    //     url: "#",
    //     items: [
    //       {
    //         title: "Active Proposals",
    //         url: "#",
    //       },
    //       {
    //         title: "Archived",
    //         url: "#",
    //       },
    //     ],
    //   },
    //   {
    //     title: "Prompts",
    //     icon: FileCodeIcon,
    //     url: "#",
    //     items: [
    //       {
    //         title: "Active Proposals",
    //         url: "#",
    //       },
    //       {
    //         title: "Archived",
    //         url: "#",
    //       },
    //     ],
    //   },
    // ],
    // navSecondary: [
    //   {
    //     title: "Settings",
    //     url: "#",
    //     icon: SettingsIcon,
    //   },
    //   {
    //     title: "Get Help",
    //     url: "#",
    //     icon: HelpCircleIcon,
    //   },
    //   {
    //     title: "Search",
    //     url: "#",
    //     icon: SearchIcon,
    //   },
    // ],
    // documents: [
    //   {
    //     name: "Data Library",
    //     url: "#",
    //     icon: DatabaseIcon,
    //   },
    //   {
    //     name: "Reports",
    //     url: "#",
    //     icon: ClipboardListIcon,
    //   },
    //   {
    //     name: "Word Assistant",
    //     url: "#",
    //     icon: FileIcon,
    //   },
    // ],
  };
};
