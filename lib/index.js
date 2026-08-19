import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "调和级数";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "harmonic",
    description: "计算调和数 H(n) = 1 + 1/2 + ... + 1/n。",
    parameters: {"n":{"type":"number","required":true,"description":"n"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { let s = 0; for (let i = 1; i <= Math.max(1, a.n | 0); i++) s += 1 / i; return { output: Math.round(s * 1e6) / 1e6 }; })(args),
  }));
}

export { apply, inject, name };
