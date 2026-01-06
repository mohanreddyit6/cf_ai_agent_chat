# cf_ai_agent_chat
An AI-powered chat application using Cloudflare Agent

An AI-powered chat agent built on Cloudflare Workers using Workers AI and Durable Objects.  
This project demonstrates how to implement a production-ready AI agent with memory, workflow coordination, and user interaction using Cloudflare’s recommended architecture.

## Project Overview

This application exposes a simple chat API where user messages are processed by an AI agent.  
The agent maintains conversational memory across requests and uses a Large Language Model (LLM) for responses.

The solution is fully deployed on Cloudflare Workers and is compatible with the Free tier.

## Architecture

- Cloudflare Workers  
  Handles HTTP routing and request forwarding.

- Durable Objects (SQLite-backed)  
  Implements the AI agent and stores conversation history persistently.

- Cloudflare Workers AI  
  Provides LLM inference using the supported model  
  `@cf/meta/llama-3.1-8b-instruct`.

## How It Works

1. A user sends a message to the `/agent` endpoint.
2. The Worker routes the request to a Durable Object (`ChatAgent`).
3. The Durable Object loads previous conversation history from storage.
4. The message and history are sent to Workers AI.
5. The AI response is stored back into Durable Object storage.
6. The response is returned to the user.

Each Durable Object instance represents a long-lived AI agent with memory.


## API Usage

### Endpoint
POST /agent

### Example Requests

```bash
curl -X POST https://cf-ai-agent-chat.mohanreddy-it6.workers.dev/agent \
  -H "Content-Type: application/json" \
  -d '{"message":"My name is Mohan"}'

curl -X POST https://cf-ai-agent-chat.mohanreddy-it6.workers.dev/agent \
  -H "Content-Type: application/json" \
  -d '{"message":"What is my name?"}'

### Example Response

{
  "reply": "Your name is Mohan."
}

### Development Notes

Cloudflare documents an Agents abstraction; however, this feature is not yet available in the stable Workers runtime.
To ensure full deployability and correctness, this project follows Cloudflare’s production-recommended pattern:
•	Durable Objects for memory and coordination
•	Workers AI for LLM inference
Agent functionality is validated post-deployment, as Durable Object behavior is fully supported in deployed Workers.

### Deployment

```bash
   npx wrangler deploy

### Technologies Used
•	Cloudflare Workers
•	Cloudflare Workers AI
•	Durable Objects (SQLite-backed)
•	TypeScript
