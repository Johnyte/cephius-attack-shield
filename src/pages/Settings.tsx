import { Settings as SettingsIcon, Building2, Users, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

const SettingsPage = () => {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your organization and account</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 space-y-6">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-foreground">Organization</h2>
        </div>
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Organization Name</Label>
            <Input defaultValue="Acme Corp" className="bg-muted/50 border-border h-9 text-sm" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Primary Domain</Label>
            <Input defaultValue="acmecorp.com" className="bg-muted/50 border-border h-9 text-sm font-mono" />
          </div>
        </div>

        <Separator className="bg-border" />

        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-foreground">Team Members</h2>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 rounded-md bg-muted/30">
            <div>
              <p className="text-sm font-medium text-foreground">admin@acmecorp.com</p>
              <p className="text-[10px] text-muted-foreground">Owner</p>
            </div>
            <span className="text-xs text-primary font-medium">You</span>
          </div>
        </div>
        <Button size="sm" variant="outline" className="border-border text-muted-foreground hover:text-foreground">
          Invite Member
        </Button>

        <Separator className="bg-border" />

        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-foreground">Scan Configuration</h2>
        </div>
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Scan Frequency</Label>
          <select className="w-full h-9 rounded-md bg-muted/50 border border-border px-3 text-sm text-foreground">
            <option>Every 24 hours</option>
            <option>Every 12 hours</option>
            <option>Every 6 hours</option>
            <option>Weekly</option>
          </select>
        </div>

        <div className="flex justify-end">
          <Button size="sm">Save Changes</Button>
        </div>
      </motion.div>
    </div>
  );
};

export default SettingsPage;
