"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { initializeWorkspace } from "@/lib/workspace/workspace";

interface WorkspaceContextType {
  workspaceId: string | null;
  isWorkspaceReady: boolean;
}

const WorkspaceContext = createContext<WorkspaceContextType>({
  workspaceId: null,
  isWorkspaceReady: false,
});

export const WorkspaceProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [isWorkspaceReady, setIsWorkspaceReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const setupWorkspace = async () => {
      try {
        const id = await initializeWorkspace();

        if (isMounted) {
          setWorkspaceId(id);
          setIsWorkspaceReady(true);
        }
      } catch (error) {
        console.error("[WORKSPACE INITIALIZATION ERROR]:", error);
      }
    };

    setupWorkspace();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <WorkspaceContext.Provider value={{ workspaceId, isWorkspaceReady }}>
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => useContext(WorkspaceContext);
