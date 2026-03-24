import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  // Register /exit as a command with description  
  pi.registerCommand("exit", {
    description: "Exit pi (alias for /quit)",
    handler: async (args, ctx) => {
      ctx.shutdown();
    }
  });

}