// Example data for the User management dashboard page.
// Avatar images live in docs/stories/assets/dashboard. They are imported as
// modules so Vite rewrites their URLs for any base path (Storybook, or the
// standalone app in apps/dashboard published to GitHub Pages).

import amara from "../../assets/dashboard/avatar-amara.jpg";
import daniel from "../../assets/dashboard/avatar-daniel.jpg";
import helen from "../../assets/dashboard/avatar-helen.jpg";
import jordan from "../../assets/dashboard/avatar-jordan.jpg";
import mei from "../../assets/dashboard/avatar-mei.jpg";

export type Role = "Admin" | "Editor" | "Viewer";
export type Status = "Active" | "Invited" | "Inactive";

export type Member = {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  lastActive: string;
  avatar: string;
};

export const currentUser = {
  name: "Helen Brooks",
  email: "helen@moonhq.io",
  title: "Workspace owner",
  avatar: helen,
};

export const members: Member[] = [
  { id: "1", name: "Amara Lewis", email: "amara@moonhq.io", role: "Admin", status: "Active", lastActive: "2 min ago", avatar: amara },
  { id: "2", name: "Daniel Carter", email: "daniel@moonhq.io", role: "Editor", status: "Active", lastActive: "1 hour ago", avatar: daniel },
  { id: "3", name: "Mei Tanaka", email: "mei@moonhq.io", role: "Viewer", status: "Invited", lastActive: "Yesterday", avatar: mei },
  { id: "4", name: "Jordan Okafor", email: "jordan@moonhq.io", role: "Editor", status: "Inactive", lastActive: "3 days ago", avatar: jordan },
];

export const roles: Role[] = ["Admin", "Editor", "Viewer"];

export const workspaceStats = [
  { label: "Members", value: "24" },
  { label: "Admins", value: "3" },
  { label: "Pending invites", value: "2" },
  { label: "Seats available", value: "6" },
];

export type Range = "Day" | "Week" | "Month" | "Year";
export const ranges: Range[] = ["Day", "Week", "Month", "Year"];

type Series = {
  labels: string[];
  revenue: { current: number[]; previous: number[]; total: string; delta: string; positive: boolean };
  orders: { current: number[]; previous: number[]; total: string; delta: string; positive: boolean };
};

export const performance: Record<Range, Series> = {
  Day: {
    labels: ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"],
    revenue: { current: [12, 28, 36, 31, 44, 52, 40], previous: [10, 22, 30, 34, 38, 41, 36], total: "€6,920", delta: "+8.2%", positive: true },
    orders: { current: [14, 30, 42, 38, 51, 60, 44], previous: [18, 26, 40, 41, 47, 52, 49], total: "182", delta: "+4.0%", positive: true },
  },
  Week: {
    labels: ["Mar 13", "Mar 14", "Mar 15", "Mar 16", "Mar 17", "Mar 18", "Mar 19"],
    revenue: { current: [42, 55, 48, 62, 58, 71, 66], previous: [38, 40, 45, 43, 50, 47, 52], total: "€48,210", delta: "+12.4%", positive: true },
    orders: { current: [120, 164, 148, 190, 172, 210, 180], previous: [140, 150, 160, 170, 185, 190, 200], total: "1,284", delta: "-3.1%", positive: false },
  },
  Month: {
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
    revenue: { current: [180, 210, 195, 240, 260, 255, 290], previous: [170, 190, 200, 205, 230, 240, 250], total: "€196,400", delta: "+9.7%", positive: true },
    orders: { current: [820, 900, 870, 960, 1010, 990, 1080], previous: [800, 860, 900, 930, 980, 1000, 1040], total: "5,630", delta: "+2.3%", positive: true },
  },
  Year: {
    labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    revenue: { current: [1.2, 1.5, 1.9, 2.4, 2.2, 2.9, 3.4], previous: [1.0, 1.3, 1.6, 2.0, 2.3, 2.5, 2.8], total: "€2.31M", delta: "+21.0%", positive: true },
    orders: { current: [22, 28, 35, 41, 39, 47, 52], previous: [20, 25, 31, 37, 40, 43, 46], total: "61,200", delta: "+13.0%", positive: true },
  },
};

export const teamHealth = [
  { label: "KPI target", value: 64, caption: "Target achieved this week" },
  { label: "Team capacity", value: 72, caption: "18 of 25 hours allocated" },
  { label: "Satisfaction", value: 89, caption: "Customers are very satisfied" },
];
