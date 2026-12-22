import { useState } from "react";
import { Avatar, IconButton, LinearProgress, Tag } from "@moondesignsystem/react";
import {
  ChartIcon,
  DashboardIcon,
  FolderIcon,
  HelpIcon,
  MailIcon,
  MoonIcon,
  MoreIcon,
  SettingsIcon,
  UsersIcon,
} from "./icons";
import { currentUser } from "./data";

// Sidebar navigation, based on the MDS-Public-TW-Sidebar example
// (Figma: "Sidebar" and "Sidebar / Item" components).

const navigation = [
  { label: "Dashboard", icon: DashboardIcon },
  { label: "User management", icon: UsersIcon, count: "24" },
  { label: "Performance", icon: ChartIcon },
  { label: "Projects", icon: FolderIcon },
  { label: "Messages", icon: MailIcon, count: "3" },
];

const teams = [
  { label: "Design", initials: "DE" },
  { label: "Engineering", initials: "EN" },
  { label: "Marketing", initials: "MA" },
];

type NavItemProps = {
  label: string;
  icon: (props: { className?: string }) => React.ReactElement;
  count?: string;
  isActive?: boolean;
  onClick?: () => void;
};

const NavItem = ({ label, icon: Icon, count, isActive, onClick }: NavItemProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-current={isActive ? "page" : undefined}
    className={[
      "flex w-full items-center gap-space-12 rounded-8 px-space-12 py-space-8 text-left text-14 leading-24 transition-colors",
      isActive
        ? "bg-background-brand-alpha font-semibold text-text-brand"
        : "text-text-primary hover:bg-background-hover",
    ].join(" ")}
  >
    <Icon className={isActive ? "text-text-brand" : "text-text-secondary"} />
    <span className="flex-1">{label}</span>
    {count && (
      <Tag variant="soft">{count}</Tag>
    )}
  </button>
);

const Sidebar = () => {
  const [active, setActive] = useState("User management");

  return (
    <aside className="sticky top-0 flex h-screen min-h-[960px] w-[264px] shrink-0 flex-col gap-space-24 border-r border-border-primary bg-background-primary px-space-16 py-space-24">
      <div className="flex items-center gap-space-12 px-space-8">
        <span className="flex size-space-32 items-center justify-center rounded-8 bg-background-brand text-text-on-brand">
          <MoonIcon />
        </span>
        <span className="text-18 font-semibold leading-28 text-text-primary">Moon HQ</span>
      </div>

      <nav aria-label="Main" className="flex flex-col gap-space-4">
        {navigation.map((item) => (
          <NavItem
            key={item.label}
            {...item}
            isActive={active === item.label}
            onClick={() => setActive(item.label)}
          />
        ))}
      </nav>

      <div className="flex flex-col gap-space-4">
        <p className="px-space-12 text-12 leading-16 text-text-secondary">Your teams</p>
        {teams.map((team) => (
          <button
            key={team.label}
            type="button"
            className="flex items-center gap-space-12 rounded-8 px-space-12 py-space-4 text-left text-14 leading-24 text-text-primary hover:bg-background-hover"
          >
            <Avatar size="xs" variant="soft" className="rounded-full text-10">
              {team.initials}
            </Avatar>
            {team.label}
          </button>
        ))}
      </div>

      <div className="flex-1" />

      <div className="flex flex-col gap-space-8 rounded-12 bg-background-secondary p-space-16">
        <p className="text-14 font-semibold leading-24 text-text-primary">Seats used</p>
        <p className="text-12 leading-16 text-text-secondary">24 of 30 seats on your Team plan.</p>
        <LinearProgress value={80} />
      </div>

      <div className="flex flex-col gap-space-4">
        <NavItem label="Settings" icon={SettingsIcon} />
        <NavItem label="Help & support" icon={HelpIcon} />
      </div>

      <div className="flex items-center gap-space-12 border-t border-border-primary px-space-8 pt-space-16">
        <Avatar className="rounded-full">
          <img src={currentUser.avatar} alt="" className="size-full object-cover" />
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-14 font-semibold leading-20 text-text-primary">{currentUser.name}</p>
          <p className="truncate text-12 leading-16 text-text-secondary">{currentUser.email}</p>
        </div>
        <IconButton variant="ghost" size="sm" context="neutral" aria-label="Account options">
          <MoreIcon />
        </IconButton>
      </div>
    </aside>
  );
};

export default Sidebar;
