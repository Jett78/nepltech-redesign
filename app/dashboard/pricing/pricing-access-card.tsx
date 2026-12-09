"use client";
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { pricingAccessService } from "@/services/pricing-access-service";
import toast from "react-hot-toast";
import { Eye, EyeOff, Loader } from "lucide-react";

const PricingAccessCard = () => {
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordSet, setPasswordSet] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const access = await pricingAccessService.fetchPricingAccess();
        setUsername(access.username ?? "");
        setPasswordSet(!!access.passwordSet);
        if (access.password) {
          setPassword(access.password);
        }
      } catch {
        // card still works for first-time setup
      }
    };
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      toast.error("Username is required");
      return;
    }
    if (!passwordSet && !password) {
      toast.error("Password is required");
      return;
    }
    setLoading(true);
    try {
      const access = await pricingAccessService.updatePricingAccess({
        username: username.trim(),
        password: password || undefined,
      });
      setPasswordSet(!!access.passwordSet);
      if (access.password) {
        setPassword(access.password);
      }
      toast.success("Pricing page access saved");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save access"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white rounded-md border border-zinc-200 p-6 mb-6">
      <h3 className="text-sm font-semibold text-zinc-800">
        Pricing Page Access
      </h3>
      <p className="text-sm text-zinc-500 mt-1 mb-5">
        The public /authpricing page asks visitors for this username and
        password. After logging in, they can view the page for 24 hours
        before being asked again. Change it here anytime.
      </p>
      <form
        onSubmit={handleSave}
        className="grid md:grid-cols-[1fr_1fr_auto] gap-4 items-end"
      >
        <div className="space-y-3">
          <Label>Username</Label>
          <Input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. nepaltech"
            className="bg-white"
            autoComplete="off"
          />
        </div>
        <div className="space-y-3">
          <Label>Password</Label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Set a password"
              className="bg-white pr-10"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? (
            <div className="flex gap-2">
              <Loader className="animate-spin h-4 w-4" />
              Saving
            </div>
          ) : (
            "Save Access"
          )}
        </Button>
      </form>
      <p className="text-xs text-zinc-400 mt-3">
        Status:{" "}
        {passwordSet
          ? "Password is set — it's shown in the field above, use the eye icon to view it. Saving with the field emptied keeps the current password."
          : "No password set yet."}
      </p>
    </section>
  );
};

export default PricingAccessCard;
