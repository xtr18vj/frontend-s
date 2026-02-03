"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";

interface Member {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: "Admin" | "Member" | "Viewer";
  color: string;
}

export default function AssignRolesPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [members, setMembers] = useState<Member[]>([
    { id: "1", name: "John Doe", email: "john@example.com", initials: "JD", role: "Admin", color: "bg-sky-blue" },
    { id: "2", name: "Sarah Johnson", email: "sarah@example.com", initials: "SJ", role: "Member", color: "bg-shadow-blue" },
    { id: "3", name: "Tom Wilson", email: "tom@example.com", initials: "TW", role: "Member", color: "bg-pie-working" },
    { id: "4", name: "Lisa Chen", email: "lisa@example.com", initials: "LC", role: "Viewer", color: "bg-pie-todo" },
  ]);

  const roleOptions = [
    { value: "Admin", label: "Admin" },
    { value: "Member", label: "Member" },
    { value: "Viewer", label: "Viewer" },
  ];

  const roleInfo = [
    { role: "Admin", color: "bg-red-500", description: "Full access - Manage organization, team, and all projects", permissions: ["Manage billing", "Delete organization", "Manage all members", "Access all projects"] },
    { role: "Member", color: "bg-sky-blue", description: "Standard access - Create and manage assigned projects", permissions: ["Create projects", "Manage tasks", "Invite collaborators", "View team list"] },
    { role: "Viewer", color: "bg-gray-400", description: "Read-only access - View projects and reports", permissions: ["View projects", "View tasks", "Download reports", "Comment on tasks"] },
  ];

  const updateRole = (id: string, newRole: "Admin" | "Member" | "Viewer") => {
    setMembers(members.map((m) => (m.id === id ? { ...m, role: newRole } : m)));
  };

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    localStorage.setItem("members", JSON.stringify(members));
    setIsLoading(false);
    router.push("/team");
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "Admin": return "danger";
      case "Member": return "info";
      case "Viewer": return "default";
      default: return "default";
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <span className="bg-deep-navy text-white w-12 h-12 rounded-md flex items-center justify-center text-2xl border-4 border-shadow-blue">
            🛡️
          </span>
          <div>
            <h1 className="text-3xl font-black text-deep-navy dark:text-light-text">
              Assign Roles
            </h1>
            <p className="text-royal-blue dark:text-sky-blue">
              Step 3 of 4 - Define permissions
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-shadow-blue rounded-full h-3 border-2 border-deep-navy">
          <div className="bg-deep-navy h-full rounded-full w-3/4 transition-all duration-500"></div>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Members List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Team Members ({members.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="bg-white dark:bg-dark-bg border-4 border-deep-navy rounded-md p-4 shadow-neubrutalist hover:shadow-neubrutalist-hover hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-4">
                        <Avatar initials={member.initials} color={member.color} />
                        <div>
                          <p className="font-bold text-deep-navy dark:text-light-text">
                            {member.name}
                          </p>
                          <p className="text-sm text-royal-blue dark:text-sky-blue">
                            {member.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={getRoleBadgeVariant(member.role)}>
                          {member.role}
                        </Badge>
                        <Select
                          options={roleOptions}
                          value={member.role}
                          onChange={(e) =>
                            updateRole(member.id, e.target.value as "Admin" | "Member" | "Viewer")
                          }
                          className="w-32"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-4 mt-6">
            <Button variant="secondary" onClick={() => router.back()}>
              ← Back
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handleSave}
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save Roles & View Team →"}
            </Button>
          </div>
        </div>

        {/* Role Info Sidebar */}
        <div className="space-y-4">
          <Card className="p-6">
            <h3 className="font-black text-deep-navy dark:text-light-text mb-4 flex items-center gap-2">
              <span>📋</span> Role Guide
            </h3>
            <div className="space-y-4">
              {roleInfo.map((info) => (
                <div
                  key={info.role}
                  className="border-2 border-deep-navy rounded-md p-4 bg-white dark:bg-dark-bg"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`${info.color} w-3 h-3 rounded-full`}></span>
                    <span className="font-black text-deep-navy dark:text-light-text">
                      {info.role}
                    </span>
                  </div>
                  <p className="text-sm text-royal-blue dark:text-sky-blue mb-3">
                    {info.description}
                  </p>
                  <ul className="space-y-1">
                    {info.permissions.map((perm, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-2"
                      >
                        <span className="text-green-500">✓</span>
                        {perm}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Stats */}
          <Card className="p-6">
            <h3 className="font-black text-deep-navy dark:text-light-text mb-4">
              Role Distribution
            </h3>
            <div className="space-y-3">
              {["Admin", "Member", "Viewer"].map((role) => {
                const count = members.filter((m) => m.role === role).length;
                const percentage = (count / members.length) * 100;
                return (
                  <div key={role}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-bold text-deep-navy dark:text-light-text">
                        {role}
                      </span>
                      <span className="text-royal-blue dark:text-sky-blue">
                        {count} member{count !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          role === "Admin"
                            ? "bg-red-500"
                            : role === "Member"
                            ? "bg-sky-blue"
                            : "bg-gray-400"
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
