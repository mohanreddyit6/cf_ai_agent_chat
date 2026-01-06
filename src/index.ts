import { ChatAgent } from "./agent";

export { ChatAgent };

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);

    if (url.pathname === "/agent") {
      const id = env.CHAT_AGENT.idFromName("default");
      return env.CHAT_AGENT.get(id).fetch(request);
    }

    return new Response("AI Agent running");
  },
};

