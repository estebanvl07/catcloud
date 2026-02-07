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
} from "lucide-react";
import { useSession } from "next-auth/react";

export const useModules = () => {
  const { data: session } = useSession();

  return {
    navMain: [
      // {
      //   title: "Dashboard",
      //   url: "/dashboard",
      //   hidden: false,
      //   id: "app-dashboard",
      //   icon: LayoutDashboardIcon,
      // },
      {
        title: "Clientes",
        url: "/customers",
        hidden: false,
        id: "app-customers",
        icon: Users,
      },
      {
        title: "Usuarios",
        url: "/users",
        hidden: session?.user.role !== "ADMIN",
        id: "app-users",
        icon: UserCircle,
      },
      {
        title: "POS",
        url: `/pos`,
        hidden: false,
        id: "app-pos",
        icon: ShoppingCart,
      },
      {
        title: "Productos",
        url: "/products",
        hidden: false,
        id: "app-products",
        icon: Package,
      },
      {
        title: "Cuentas Abiertas",
        url: `/tabs`,
        hidden: false,
        id: "app-tabs",
        icon: HandPlatter,
      },
      {
        title: "Comandas",
        url: `/orders`,
        hidden: false,
        id: "app-orders",
        icon: ClipboardList,
      },
      {
        title: "Ventas",
        url: "/sales",
        hidden: false,
        id: "app-sales",
        icon: Receipt,
      },
      {
        title: "Categorías",
        url: "/categories",
        hidden: false,
        id: "app-categories",
        icon: Tags,
      },
      {
        title: "Inventario",
        url: "/inventory",
        hidden: session?.user.role !== "ADMIN",
        id: "app-inventory",
        icon: Warehouse,
      },

      // {
      //   title: "Análisis",
      //   url: "/analytics",
      //   id: "app-analytics",
      //   icon: BarChart3,
      // },
      // {
      //   title: "Configuración",
      //   url: "/settings",
      //   id: "app-settings",
      //   icon: SettingsIcon,
      // },
    ],
    navClouds: [
      {
        title: "Capture",
        icon: CameraIcon,
        isActive: true,
        url: "#",
        items: [
          {
            title: "Active Proposals",
            url: "#",
          },
          {
            title: "Archived",
            url: "#",
          },
        ],
      },
      {
        title: "Proposal",
        icon: FileTextIcon,
        url: "#",
        items: [
          {
            title: "Active Proposals",
            url: "#",
          },
          {
            title: "Archived",
            url: "#",
          },
        ],
      },
      {
        title: "Prompts",
        icon: FileCodeIcon,
        url: "#",
        items: [
          {
            title: "Active Proposals",
            url: "#",
          },
          {
            title: "Archived",
            url: "#",
          },
        ],
      },
    ],
    navSecondary: [
      {
        title: "Settings",
        url: "#",
        icon: SettingsIcon,
      },
      {
        title: "Get Help",
        url: "#",
        icon: HelpCircleIcon,
      },
      {
        title: "Search",
        url: "#",
        icon: SearchIcon,
      },
    ],
    documents: [
      {
        name: "Data Library",
        url: "#",
        icon: DatabaseIcon,
      },
      {
        name: "Reports",
        url: "#",
        icon: ClipboardListIcon,
      },
      {
        name: "Word Assistant",
        url: "#",
        icon: FileIcon,
      },
    ],
  };
};
