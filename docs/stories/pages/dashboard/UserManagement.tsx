import { useMemo, useState } from "react";
import { Avatar, Button, IconButton, Input, Select, Table, Tag } from "@moondesignsystem/react";
import type { Contexts } from "@moondesignsystem/react";
import { ChevronDownIcon, EditIcon, MoreIcon, SearchIcon, UsersIcon } from "./icons";
import { currentUser, members as initialMembers, roles, workspaceStats } from "./data";
import type { Member, Role, Status } from "./data";

const statusContext: Record<Status, Contexts> = {
  Active: "positive",
  Invited: "caution",
  Inactive: "neutral",
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

const MemberAvatar = ({ member }: { member: Member }) => (
  <Avatar variant="soft" className="shrink-0 rounded-full">
    {member.avatar ? <img src={member.avatar} alt="" className="size-full object-cover" /> : initials(member.name)}
  </Avatar>
);

const ProfilePanel = () => (
  <aside
    aria-label="Your profile"
    className="flex w-[272px] shrink-0 flex-col gap-space-20 rounded-12 bg-background-secondary p-space-20"
  >
    <div className="flex items-center gap-space-12">
      <Avatar size="xl" className="shrink-0 rounded-full">
        <img src={currentUser.avatar} alt="" className="size-full object-cover" />
      </Avatar>
      <div className="min-w-0 flex-1">
        <p className="truncate text-16 font-semibold leading-24 text-text-primary">{currentUser.name}</p>
        <p className="text-12 leading-16 text-text-secondary">{currentUser.title}</p>
        <a href="#profile" className="text-14 font-semibold leading-24 text-text-link underline">
          View profile
        </a>
      </div>
      <IconButton variant="outline" size="sm" context="neutral" aria-label="Edit profile">
        <EditIcon />
      </IconButton>
    </div>
    <hr className="border-border-primary" />
    <dl className="flex flex-col gap-space-20">
      {workspaceStats.map((stat) => (
        <div key={stat.label} className="flex justify-between text-14 leading-24">
          <dt className="text-text-secondary">{stat.label}</dt>
          <dd className="font-semibold text-text-primary">{stat.value}</dd>
        </div>
      ))}
    </dl>
  </aside>
);

const UserManagement = () => {
  const [query, setQuery] = useState("");
  const [members, setMembers] = useState(initialMembers);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? members.filter((m) => `${m.name} ${m.email} ${m.role}`.toLowerCase().includes(q)) : members;
  }, [members, query]);

  const setRole = (id: string, role: Role) =>
    setMembers((list) => list.map((m) => (m.id === id ? { ...m, role } : m)));

  return (
    <section
      aria-labelledby="user-management-title"
      className="flex flex-col gap-space-24 rounded-16 border border-border-primary bg-background-primary p-space-24"
    >
      <header className="flex items-center gap-space-12">
        <div className="flex-1">
          <h2 id="user-management-title" className="text-24 font-semibold leading-32 text-text-primary">
            User management
          </h2>
          <p className="text-14 leading-24 text-text-secondary">
            Manage team members, roles and access to your workspace.
          </p>
        </div>
        <label className="relative w-[280px]">
          <span className="sr-only">Search members</span>
          <SearchIcon className="pointer-events-none absolute left-space-12 top-1/2 -translate-y-1/2 text-text-secondary" />
          <Input
            variant="outline"
            placeholder="Search members…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="ps-space-40"
          />
        </label>
        <Button className="shrink-0">
          <UsersIcon />
          Invite member
        </Button>
      </header>

      <div className="flex gap-space-24">
        <ProfilePanel />

        <div className="dashboard-table -mt-space-4 min-w-0 flex-1">
          <Table size="lg">
            <Table.Head>
              <Table.Row>
                <Table.HeadCell>Member</Table.HeadCell>
                <Table.HeadCell className="w-[184px]">Role</Table.HeadCell>
                <Table.HeadCell className="w-[112px]">Status</Table.HeadCell>
                <Table.HeadCell className="w-[128px]">Last active</Table.HeadCell>
                <Table.HeadCell className="w-[56px]">
                  <span className="sr-only">Actions</span>
                </Table.HeadCell>
              </Table.Row>
            </Table.Head>
            <Table.Body>
              {visible.map((member, i) => (
                <Table.Row key={member.id} className={i % 2 === 0 ? "is-striped" : undefined}>
                  <Table.Cell>
                    <div className="flex items-center gap-space-12">
                      <MemberAvatar member={member} />
                      <div className="min-w-0">
                        <p className="truncate text-14 font-semibold leading-20 text-text-primary">{member.name}</p>
                        <p className="truncate text-12 leading-16 text-text-secondary">{member.email}</p>
                      </div>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="dashboard-select">
                      <Select
                        size="sm"
                        variant="outline"
                        aria-label={`Role for ${member.name}`}
                        value={member.role}
                        onChange={(e) => setRole(member.id, e.target.value as Role)}
                      >
                        {roles.map((role) => (
                          <Select.Option key={role} value={role}>
                            {role}
                          </Select.Option>
                        ))}
                      </Select>
                      <ChevronDownIcon />
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <Tag variant="soft" context={statusContext[member.status]}>
                      {member.status}
                    </Tag>
                  </Table.Cell>
                  <Table.Cell className="text-14 text-text-secondary">{member.lastActive}</Table.Cell>
                  <Table.Cell>
                    <IconButton variant="ghost" context="neutral" aria-label={`More actions for ${member.name}`}>
                      <MoreIcon />
                    </IconButton>
                  </Table.Cell>
                </Table.Row>
              ))}
              {visible.length === 0 && (
                <Table.Row>
                  <Table.Cell colSpan={5} className="text-center text-text-secondary">
                    No members match “{query}”.
                  </Table.Cell>
                </Table.Row>
              )}
            </Table.Body>
          </Table>
        </div>
      </div>
    </section>
  );
};

export default UserManagement;
