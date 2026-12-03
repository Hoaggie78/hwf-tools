# Hoagie Work Force tools helper for Claude and ChatGPT

A free AI helper that walks you through setting up Hoagie Work Force tools one step at a time, fixes errors, and helps with the job itself. Use whichever AI you already have.

## Claude (claude.ai, any plan that has Skills)

1. Download **[hoagie-tools-claude-skill.zip](../dist/hoagie-tools-claude-skill.zip)** (click it, then the **Download raw file** button).
2. In Claude, open **Settings → Capabilities**, find **Skills**, click **Upload skill**, and pick the zip.
3. Start a chat and say: *"Which free tool could save me time?."*

Claude uses the skill on its own whenever you mention Hoagie Work Force tools.

## ChatGPT (a custom GPT you make in 2 minutes)

You need a ChatGPT plan that can create GPTs.

1. Go to **[chatgpt.com/gpts/editor](https://chatgpt.com/gpts/editor)** and click **Configure**.
2. Fill in:
   - **Name:** Hoagie Work Force tools helper
   - **Description:** Tells you which free small-business tool fits the chore eating your time, and walks you through setting it up.
   - **Instructions:** open **[instructions.md](chatgpt/instructions.md)**, click **Copy raw file**, and paste.
   - **Conversation starters:**
     - Which free tool could save me time?
     - I spend an hour a day on…
     - Help me set up a Hoagie Work Force tool
     - What's the AI Starter Kit?
   - **Knowledge:** upload this repo's [README.md](../README.md) (download it first).
   - **Capabilities:** none needed. Leave web search and image generation off.
3. Click **Create**. Choose **Only me** or **Anyone with the link**.

## What the helper will and won't do

- It walks you through each step and waits for you.
- It reads error messages and tells you the fix.
- It never asks for passwords or access tokens. If you paste one, it tells you to replace it.
- It doesn't give legal or tax advice.
