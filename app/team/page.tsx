"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";

interface Member {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: "Admin" | "Member" | "Viewer";
  status: "Active" | "Pending" | "Inactive";
  color: string;
  joinedAt: string;
}

export default function TeamListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [members, setMembers] = useState<Member[]>([
    { id: "1", name: "John Doe", email: "john@example.com", initials: "JD", role: "Admin", status: "Active", color: "bg-sky-blue", joinedAt: "Jan 15, 2026" },
    { id: "2", name: "Sarah Johnson", email: "sarah@example.com", initials: "SJ", role: "Member", status: "Active", color: "bg-shadow-blue", joinedAt: "Jan 20, 2026" },
    { id: "3", name: "Tom Wilson", email: "tom@example.com", initials: "TW", role: "Member", status: "Active", color: "bg-pie-working", joinedAt: "Jan 22, 2026" },
    { id: "4", name: "Lisa Chen", email: "lisa@example.com", initials: "LC", role: "Viewer", status: "Active", color: "bg-pie-todo", joinedAt: "Jan 25, 2026" },
    { id: "5", name: "Mike Brown", email: "mike@example.com", initials: "MB", role: "Member", status: "Pending", color: "bg-gray-300", joinedAt: "Pending" },
    { id: "6", name: "Emma Davis", email: "emma@example.com", initials: "ED", role: "Viewer", status: "Inactive", color: "bg-gray-400", joinedAt: "Jan 10, 2026" },
  ]);

  const roleOptions = [
    { value: "all", label: "All Roles" },
    { value: "Admin", label: "Admin" },
    { value: "Member", label: "Member" },
    { value: "Viewer", label: "Viewer" },
  ];

  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "Active", label: "Active" },
    { value: "Pending", label: "Pending" },
    { value: "Inactive", label: "Inactive" },
  ];

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || member.role === roleFilter;
    const matchesStatus = statusFilter === "all" || member.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "Admin": return "danger";
      case "Member": return "info";
      case "Viewer": return "default";
      default: return "default";
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Active": return "success";
      case "Pending": return "warning";
      case "Inactive": return "default";
      default: return "default";
    }
  };

  const deleteMember = (id: string) => {
    if (confirm("Are you sure you want to remove this member?")) {
      setMembers(members.filter((m) => m.id !== id));
    }
  };

  const resendInvite = (email: string) => {
    alert(`Invitation resent to ${email}`);
  };

  // Stats
  const activeCount = members.filter((m) => m.status === "Active").length;
  const pendingCount = members.filter((m) => m.status === "Pending").length;
  const adminCount = members.filter((m) => m.role === "Admin").length;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
          <div className="flex items-center gap-4">
            <span className="bg-deep-navy text-white w-12 h-12 rounded-md flex items-center justify-center text-2xl border-4 border-shadow-blue">
              👥
            </span>
            <div>
              <h1 className="text-3xl font-black text-deep-navy dark:text-light-text">
                Team List
              </h1>
              <p className="text-royal-blue dark:text-sky-blue">
                Manage your organization&apos;s team
              </p>
            </div>
          </div>
          <Link href="/team/invite">
            <Button variant="primary" className="flex items-center gap-2">
              <span>+</span> Invite Members
            </Button>
          </Link>
        </div>

        {/* Progress Bar */}
        <div className="bg-shadow-blue rounded-full h-3 border-2 border-deep-navy">
          <div className="bg-green-600 h-full rounded-full w-full transition-all duration-500"></div>
        </div>
        <p className="text-green-600 font-bold text-sm mt-2">
          ✅ Setup Complete - Your team is ready!
        </p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Members", value: members.length, icon: "👥", color: "bg-deep-navy" },
          { label: "Active", value: activeCount, icon: "✅", color: "bg-green-600" },
          { label: "Pending", value: pendingCount, icon: "⏳", color: "bg-yellow-500" },
          { label: "Admins", value: adminCount, icon: "👑", color: "bg-red-500" },
        ].map((stat, idx) => (
          <Card key={idx} className="p-4">
            <div className="flex items-center gap-3">
              <span
                className={`${stat.color} text-white w-10 h-10 rounded-md flex items-center justify-center text-lg`}
              >
                {stat.icon}
              </span>
              <div>
                <p className="text-2xl font-black text-deep-navy dark:text-light-text">
                  {stat.value}
                </p>
                <p className="text-sm text-royal-blue dark:text-sky-blue">
                  {stat.label}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="mb-6 p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[250px]">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
              <Input
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12"
              />
            </div>
          </div>
          <Select
            options={roleOptions}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="w-40"
          />
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-40"
          />
        </div>
      </Card>

      {/* Team Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {filteredMembers.map((member) => (
          <Card
            key={member.id}
            className={`p-5 hover:shadow-neubrutalist-hover hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all ${
              member.status === "Pending" || member.status === "Inactive"
                ? "opacity-75"
                : ""
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <Avatar
                initials={member.initials}
                color={member.color}
                size="lg"
              />
              <Badge variant={getStatusBadgeVariant(member.status)}>
                {member.status}
              </Badge>
            </div>

            <h4 className="font-black text-deep-navy dark:text-light-text text-lg">
              {member.name}
            </h4>
            <p className="text-sm text-royal-blue dark:text-sky-blue mb-2">
              {member.email}
            </p>

            <div className="flex items-center gap-2 mb-4">
              <Badge variant={getRoleBadgeVariant(member.role)}>
                {member.role}
              </Badge>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Joined: {member.joinedAt}
              </span>
            </div>

            <div className="flex gap-2 pt-4 border-t-2 border-gray-200 dark:border-gray-600">
              {member.status === "Pending" ? (
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  onClick={() => resendInvite(member.email)}
                >
                  Resend Invite
                </Button>
              ) : (
                <Link href={`/team/roles`} className="flex-1">
                  <Button variant="secondary" size="sm" fullWidth>
                    Edit Role
                  </Button>
                </Link>
              )}
              <Button
                variant="danger"
                size="sm"
                onClick={() => deleteMember(member.id)}
              >
                🗑️
              </Button>
            </div>
          </Card>
        ))}

        {/* Add New Card */}
        <Link href="/team/invite">
          <Card className="p-5 h-full min-h-[250px] flex flex-col items-center justify-center text-center cursor-pointer hover:bg-blue-100 dark:hover:bg-deep-navy/30 transition-colors border-dashed">
            <div className="bg-deep-navy text-white w-14 h-14 rounded-md flex items-center justify-center text-2xl mb-3 border-2 border-shadow-blue">
              +
            </div>
            <p className="font-black text-deep-navy dark:text-light-text">
              Add Team Member
            </p>
            <p className="text-sm text-royal-blue dark:text-sky-blue">
              Invite new colleagues
            </p>
          </Card>
        </Link>
      </div>

      {/* Empty State */}
      {filteredMembers.length === 0 && (
        <Card className="p-12 text-center">
          <span className="text-6xl mb-4 block">🔍</span>
          <h3 className="text-xl font-black text-deep-navy dark:text-light-text mb-2">
            No members found
          </h3>
          <p className="text-royal-blue dark:text-sky-blue mb-4">
            Try adjusting your search or filters
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              setSearchTerm("");
              setRoleFilter("all");
              setStatusFilter("all");
            }}
          >
            Clear Filters
          </Button>
        </Card>
      )}

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="font-black text-deep-navy dark:text-light-text mb-4 flex items-center gap-2">
          <span>⚡</span> Quick Actions
        </h3>
        <div className="flex flex-wrap gap-4">
          <Link href="/team/invite">
            <Button variant="primary">✉️ Invite More Members</Button>
          </Link>
          <Link href="/team/roles">
            <Button variant="secondary">🛡️ Manage Roles</Button>
          </Link>
          <Button variant="secondary">📊 Export Team List</Button>
          <Button variant="secondary">⚙️ Team Settings</Button>
        </div>
      </Card>
    </div>
  );
}
