"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";

interface Invite {
  email: string;
  status: "pending" | "sent" | "accepted";
}

export default function InviteTeamPage() {
  const router = useRouter();
  const [emails, setEmails] = useState<string[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const [invites, setInvites] = useState<Invite[]>([
    { email: "mike@example.com", status: "pending" },
    { email: "lisa@example.com", status: "sent" },
    { email: "tom@example.com", status: "accepted" },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const addEmail = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newEmail.includes("@")) {
      e.preventDefault();
      if (!emails.includes(newEmail)) {
        setEmails([...emails, newEmail]);
      }
      setNewEmail("");
    }
  };

  const removeEmail = (emailToRemove: string) => {
    setEmails(emails.filter((e) => e !== emailToRemove));
  };

  const copyInviteLink = () => {
    navigator.clipboard.writeText("https://projecthub.com/invite/abc123xyz");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendInvitations = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newInvites = emails.map((email) => ({
      email,
      status: "sent" as const,
    }));
    setInvites([...invites, ...newInvites]);
    setEmails([]);
    setIsLoading(false);
  };

  const handleContinue = () => {
    localStorage.setItem("invites", JSON.stringify(invites));
    router.push("/team/roles");
  };

  const statusColors = {
    pending: "warning",
    sent: "info",
    accepted: "success",
  } as const;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <span className="bg-deep-navy text-white w-12 h-12 rounded-md flex items-center justify-center text-2xl border-4 border-shadow-blue">
            ✉️
          </span>
          <div>
            <h1 className="text-3xl font-black text-deep-navy dark:text-light-text">
              Invite Team Members
            </h1>
            <p className="text-royal-blue dark:text-sky-blue">
              Step 2 of 4 - Grow your team
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-shadow-blue rounded-full h-3 border-2 border-deep-navy">
          <div className="bg-deep-navy h-full rounded-full w-2/4 transition-all duration-500"></div>
        </div>
      </header>

      {/* Email Input Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Add Team Members</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Email Tags Input */}
            <div>
              <label className="block font-bold text-deep-navy dark:text-light-text mb-2">
                Email Addresses
              </label>
              <div className="bg-white dark:bg-dark-bg border-4 border-deep-navy rounded-md p-4 shadow-neubrutalist">
                {emails.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {emails.map((email) => (
                      <span
                        key={email}
                        className="bg-sky-blue text-deep-navy px-3 py-1 rounded-full font-bold text-sm flex items-center gap-2 border-2 border-deep-navy"
                      >
                        {email}
                        <button
                          onClick={() => removeEmail(email)}
                          className="hover:text-red-500 font-black"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                <input
                  type="email"
                  placeholder="Enter email and press Enter"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  onKeyDown={addEmail}
                  className="w-full px-3 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-md focus:border-deep-navy focus:outline-none bg-transparent dark:text-light-text"
                />
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Press Enter after each email address
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-4">
              <Button
                type="button"
                variant="secondary"
                className="flex-1 flex items-center justify-center gap-2"
              >
                📁 Import CSV
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={copyInviteLink}
                className="flex-1 flex items-center justify-center gap-2"
              >
                {copied ? "✓ Copied!" : "🔗 Copy Link"}
              </Button>
            </div>

            {/* Send Button */}
            <Button
              onClick={sendInvitations}
              variant="primary"
              fullWidth
              disabled={emails.length === 0 || isLoading}
            >
              {isLoading ? "Sending..." : `Send ${emails.length} Invitation${emails.length !== 1 ? "s" : ""}`}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pending Invites Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Invitation Status ({invites.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {invites.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-4xl">📭</span>
              <p className="text-royal-blue dark:text-sky-blue mt-2">
                No invitations sent yet
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {invites.map((invite, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-3 px-4 bg-white dark:bg-dark-bg border-2 border-deep-navy rounded-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-shadow-blue w-10 h-10 rounded-full flex items-center justify-center font-bold text-deep-navy border-2 border-deep-navy">
                      {invite.email.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-royal-blue dark:text-light-text font-semibold">
                      {invite.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusColors[invite.status]}>
                      {invite.status.charAt(0).toUpperCase() + invite.status.slice(1)}
                    </Badge>
                    {invite.status !== "accepted" && (
                      <Button variant="ghost" size="sm">
                        Resend
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button variant="secondary" onClick={() => router.back()}>
          ← Back
        </Button>
        <Button variant="ghost" onClick={handleContinue}>
          Skip for now
        </Button>
        <Button variant="primary" fullWidth onClick={handleContinue}>
          Continue to Assign Roles →
        </Button>
      </div>

      {/* Invite Link Card */}
      <Card className="mt-6 p-6">
        <div className="flex items-start gap-4">
          <span className="text-2xl">🔗</span>
          <div className="flex-1">
            <h3 className="font-black text-deep-navy dark:text-light-text">
              Share Invite Link
            </h3>
            <p className="text-royal-blue dark:text-sky-blue text-sm mt-1 mb-3">
              Anyone with this link can request to join your organization
            </p>
            <div className="flex gap-2">
              <code className="flex-1 bg-white dark:bg-dark-bg px-4 py-2 rounded-md border-2 border-deep-navy text-sm font-mono overflow-hidden text-ellipsis">
                https://projecthub.com/invite/abc123xyz
              </code>
              <Button variant="secondary" size="sm" onClick={copyInviteLink}>
                {copied ? "✓" : "Copy"}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
