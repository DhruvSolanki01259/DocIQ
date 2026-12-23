const WORKSPACE_STORAGE_KEY = "dociq_workspace_id";

export const getWorkspaceId = (): string => {
  let workspaceId = localStorage.getItem(WORKSPACE_STORAGE_KEY);

  if (!workspaceId) {
    workspaceId = crypto.randomUUID();

    localStorage.setItem(WORKSPACE_STORAGE_KEY, workspaceId);
  }

  return workspaceId;
};

// Initialize a fresh workspace when the application loads.
export const initializeWorkspace = async (): Promise<string> => {
  const previousWorkspaceId = localStorage.getItem(WORKSPACE_STORAGE_KEY);

  // Delete the previous workspace from the local storage
  if (previousWorkspaceId) clearWorkspaceId();

  // Generate a fresh workspace ID.
  const newWorkspaceId = crypto.randomUUID();

  localStorage.setItem(WORKSPACE_STORAGE_KEY, newWorkspaceId);

  return newWorkspaceId;
};

// Remove the current workspace ID.
export const clearWorkspaceId = (): void => {
  localStorage.removeItem(WORKSPACE_STORAGE_KEY);
};
