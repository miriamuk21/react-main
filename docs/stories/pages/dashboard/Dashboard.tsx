import Performance from "./Performance";
import Sidebar from "./Sidebar";
import UserManagement from "./UserManagement";
import "./dashboard.css";

// User management dashboard — high-fidelity version of the wireframe in the
// "Moon Design Output" Figma file (frame "User management dashboard").
// Built from @moondesignsystem/react components and Moon tokens (Tailwind
// utilities generated from docs/.storybook/moon-core.css).

type DashboardProps = {
  datePickerOpen?: boolean;
};

const Dashboard = ({ datePickerOpen }: DashboardProps) => (
  <div className="flex min-h-screen bg-background-secondary font-default text-text-primary">
    <Sidebar />
    <main className="flex min-w-0 flex-1 flex-col gap-space-16 p-space-32">
      <UserManagement />
      <Performance datePickerOpen={datePickerOpen} />
    </main>
  </div>
);

export default Dashboard;
