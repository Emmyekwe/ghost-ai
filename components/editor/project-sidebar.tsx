import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <div
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-sidebar text-sidebar-foreground shadow-lg transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex h-14 items-center justify-between border-b border-sidebar-border px-4">
        <h2 className="font-semibold">Projects</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-8 w-8 text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-auto p-4">
        <Tabs defaultValue="my-projects" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-sidebar-accent">
            <TabsTrigger value="my-projects" className="data-[state=active]:bg-sidebar data-[state=active]:text-sidebar-foreground">
              My Projects
            </TabsTrigger>
            <TabsTrigger value="shared" className="data-[state=active]:bg-sidebar data-[state=active]:text-sidebar-foreground">
              Shared
            </TabsTrigger>
          </TabsList>
          <TabsContent value="my-projects" className="mt-4">
            <div className="flex h-32 flex-col items-center justify-center rounded-md border border-dashed border-sidebar-border text-center text-sm text-sidebar-accent-foreground">
              <p>No projects yet.</p>
              <p className="text-xs text-muted-foreground">Create one to get started.</p>
            </div>
          </TabsContent>
          <TabsContent value="shared" className="mt-4">
            <div className="flex h-32 flex-col items-center justify-center rounded-md border border-dashed border-sidebar-border text-center text-sm text-sidebar-accent-foreground">
              <p>No shared projects.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div className="border-t border-sidebar-border p-4">
        <Button className="w-full bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>
    </div>
  );
}
