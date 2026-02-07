import { LucideIcon } from "lucide-react";

export type NavItemProps = {
  title: string;
  url: string;
  id?: string;
  hidden?: boolean;
  icon?: LucideIcon;
};
