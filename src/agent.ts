import { DurableObject } from "cloudflare:workers";

export class ChatAgent extends DurableObject {
  state: DurableObjectState;
  env: Env;

  constructor(state: DurableObjectState, env: Env) {
    super(state, env);
    this.state = state;
    this.env = env;
  }

  async fetch(request: Request): Promise<Response> {
    try {
      if (request.method !== "POST") {
        return new Response("Method Not Allowed", { status: 405 });
      }

      const body = await request.json().catch(() => null);
      if (!body || !body.message) {
        return new Response("Invalid JSON body", { status: 400 });
      }

      const message = body.message;

      const history =
        (await this.state.storage.get<any[]>("messages")) ?? [];

      history.push({ role: "user", content: message });

      const aiResult = await this.env.AI.run(
        "@cf/meta/llama-3.1-8b-instruct",
        { messages: history }
      );

      const reply =
        typeof aiResult === "string"
          ? aiResult
          : aiResult?.response ?? "No response";

      history.push({ role: "assistant", content: reply });

      await this.state.storage.put("messages", history);

      return new Response(JSON.stringify({ reply }), {
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      return new Response(
        JSON.stringify({
          error: "Agent runtime error",
          details: err?.message || String(err),
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  }
}

