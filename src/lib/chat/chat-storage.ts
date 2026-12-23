import type { ChatMessage } from "@/data/chat";

const CHAT_STORAGE_PREFIX = "dociq_chat_";

const getChatStorageKey = (workspaceId: string) => {
  return `${CHAT_STORAGE_PREFIX}${workspaceId}`;
};

export const getChatMessages = (workspaceId: string): ChatMessage[] => {
  if (typeof window === "undefined") return [];

  try {
    const storedMessages = localStorage.getItem(getChatStorageKey(workspaceId));

    return storedMessages ? JSON.parse(storedMessages) : [];
  } catch (error) {
    console.error("[CHAT STORAGE ERROR]:", error);
    return [];
  }
};

export const saveChatMessages = (
  workspaceId: string,
  messages: ChatMessage[],
): void => {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(
      getChatStorageKey(workspaceId),
      JSON.stringify(messages),
    );
  } catch (error) {
    console.error("[CHAT STORAGE ERROR]:", error);
    throw new Error("Unable to save chat history.");
  }
};

export const clearChatMessages = (workspaceId: string): void => {
  if (typeof window === "undefined") return;

  localStorage.removeItem(getChatStorageKey(workspaceId));
};

export const clearAllChatMessages = (): void => {
  if (typeof window === "undefined") return;

  Object.keys(localStorage)
    .filter((key) => key.startsWith(CHAT_STORAGE_PREFIX))
    .forEach((key) => localStorage.removeItem(key));
};
