"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

export default function CreateOrganizationPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    industry: "",
    teamSize: "11-50",
    website: "",
    description: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const industries = [
    { value: "", label: "Select Industry" },
    { value: "technology", label: "Technology" },
    { value: "healthcare", label: "Healthcare" },
    { value: "finance", label: "Finance" },
    { value: "education", label: "Education" },
    { value: "retail", label: "Retail" },
    { value: "manufacturing", label: "Manufacturing" },
    { value: "other", label: "Other" },
  ];

  const teamSizes = ["1-10", "11-50", "51-200", "201-500", "500+"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Store in localStorage for demo
    localStorage.setItem("organization", JSON.stringify(formData));
    
    setIsLoading(false);
    router.push("/team/invite");
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <span className="bg-deep-navy text-white w-12 h-12 rounded-md flex items-center justify-center text-2xl border-4 border-shadow-blue">
            🏢
          </span>
          <div>
            <h1 className="text-3xl font-black text-deep-navy dark:text-light-text">
              Create Organization
            </h1>
            <p className="text-royal-blue dark:text-sky-blue">
              Step 1 of 4 - Set up your workspace
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-shadow-blue rounded-full h-3 border-2 border-deep-navy">
          <div className="bg-deep-navy h-full rounded-full w-1/4 transition-all duration-500"></div>
        </div>
      </header>

      {/* Form Card */}
      <Card>
        <CardHeader>
          <CardTitle>Organization Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Organization Name */}
            <Input
              label="Organization Name *"
              placeholder="e.g., Acme Corporation"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            {/* Industry */}
            <Select
              label="Industry"
              options={industries}
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
            />

            {/* Team Size */}
            <div>
              <label className="block font-bold text-deep-navy dark:text-light-text mb-2">
                Team Size
              </label>
              <div className="grid grid-cols-5 gap-3">
                {teamSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setFormData({ ...formData, teamSize: size })}
                    className={`px-4 py-3 border-4 border-deep-navy rounded-md font-bold transition-all duration-200 shadow-neubrutalist hover:shadow-neubrutalist-hover ${
                      formData.teamSize === size
                        ? "bg-sky-blue text-deep-navy"
                        : "bg-white dark:bg-dark-bg text-deep-navy dark:text-light-text hover:bg-sky-blue/50"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Website */}
            <Input
              label="Website (Optional)"
              placeholder="https://yourcompany.com"
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            />

            {/* Description */}
            <div>
              <label className="block font-bold text-deep-navy dark:text-light-text mb-2">
                Description (Optional)
              </label>
              <textarea
                placeholder="Tell us about your organization..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border-4 border-deep-navy rounded-md shadow-neubrutalist focus:shadow-neubrutalist-hover focus:outline-none transition-all duration-200 bg-white dark:bg-dark-bg dark:text-light-text resize-none"
              />
            </div>

            {/* Logo Upload */}
            <div>
              <label className="block font-bold text-deep-navy dark:text-light-text mb-2">
                Organization Logo
              </label>
              <div className="border-4 border-dashed border-deep-navy rounded-md p-8 text-center bg-white dark:bg-dark-bg hover:bg-blue-50 dark:hover:bg-deep-navy/20 transition-colors cursor-pointer">
                <div className="text-4xl mb-2">📤</div>
                <p className="text-royal-blue dark:text-sky-blue font-semibold">
                  Drop your logo here or click to upload
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  PNG, JPG up to 5MB
                </p>
                <input type="file" className="hidden" accept="image/*" />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => router.back()}
              >
                ← Back
              </Button>
              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={!formData.name || isLoading}
              >
                {isLoading ? "Creating..." : "Create Organization →"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="mt-6 p-6">
        <div className="flex items-start gap-4">
          <span className="text-2xl">💡</span>
          <div>
            <h3 className="font-black text-deep-navy dark:text-light-text">
              Pro Tip
            </h3>
            <p className="text-royal-blue dark:text-sky-blue text-sm mt-1">
              You can always update these details later in your organization settings.
              Focus on getting your team onboarded first!
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
