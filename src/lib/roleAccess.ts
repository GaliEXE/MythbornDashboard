export type RoleName = "Owner" | "Dev" | "Admin" | "Mod" | "Tester"
export type TabName = 
| "Bugs"
| "Updates"
| "Player Logs"
| "Server Logs"
| "Chat Logs"
| "Server Analytics";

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

export function getAccessibleTabs(userRoles: RoleName[]): TabName[] {
    const tabs = new Set<TabName>();

    for (const role of userRoles) {
        const allowedTabs = roleAccess[role];
        if(allowedTabs) {
            allowedTabs.forEach((tab) => tabs.add(tab));
        }
    }

    return Array.from(tabs);
}