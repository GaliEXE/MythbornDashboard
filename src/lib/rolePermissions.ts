/**
 * This Section is designated to map the Discord role IDs to site permissions.
 * This IDs come directly from your Discord server's roles.
 */

export type RoleName = "Owner" | "Dev" | "Admin" | "Mod" | "Tester";

export type TabName =
  | "Bugs"
  | "Updates"
  | "Player Logs"
  | "Server Logs"
  | "Chat Logs"
  | "Server Analytics";

// 🔹 Which tabs each role can access
export const roleAccess: Record<RoleName, TabName[]> = {
  Owner: [
    "Bugs",
    "Updates",
    "Player Logs",
    "Server Logs",
    "Chat Logs",
    "Server Analytics",
  ],
  Dev: ["Bugs", "Updates", "Server Logs"],
  Admin: ["Player Logs", "Server Logs", "Chat Logs"],
  Mod: ["Chat Logs", "Player Logs"],
  Tester: ["Bugs", "Updates", "Server Logs"],
};

// 🔹 Map Discord Role IDs → Role Names
// (replace the example IDs below with your actual Discord role IDs)
export const rolePermissions: Record<string, RoleName> = {
  "1430984999456215372": "Owner",  
  "1430985067294883941": "Dev",
  "1430985169166270494": "Admin",
  "1430985284560097392": "Mod",
  "1430985519722139792": "Tester",
};

// 🔹 Utility to compute which tabs a user should see based on their roles
export function getAccessibleTabs(userRoles: RoleName[]): TabName[] {
  const tabs = new Set<TabName>();
  console.log("getting things" + userRoles);

  for (const role of userRoles) {
    const allowedTabs = roleAccess[role];
    if (allowedTabs) {
      allowedTabs.forEach((tab) => tabs.add(tab));
    }
  }

  return Array.from(tabs);
}