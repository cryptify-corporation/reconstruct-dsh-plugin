# Reconstruct for DeepSeek Harness

`@cryptify-corp/reconstruct-dsh` adds [Reconstruct](https://reconstruct.dev) to [DeepSeek Harness](https://www.npmjs.com/package/@deepseek-ai/dsh): the hosted Reconstruct MCP server and agent
skills that find a product, get it as ready code, put it into your project and compare your own pages with the reference.

Tested with DeepSeek Harness `0.2.2-rc.5`.

## Install

```sh
dsh plugin --profile web add github:cryptify-corporation/reconstruct-dsh-plugin
```

Run the same command again to update.

## Connect your Reconstruct account

Harness connects with a personal access token. Create a token with the **MCP** scope in Reconstruct
([Personal access token](https://reconstruct.dev/docs/connect-ai-agents/#personal-access-token)) and set it in the shell that starts Harness:

```sh
export CR_RECONSTRUCT_MCP_TOKEN=rct_...
```

```powershell
$env:CR_RECONSTRUCT_MCP_TOKEN = "rct_..."
```

The token is read from the environment when Harness connects; it is not stored in the plugin. A token of the `api` scope belongs to the Developer API and is refused by MCP.

## Start

```sh
dsh web --host 127.0.0.1 --port 0
```

Open a workspace and ask, for example: "Use Reconstruct to find products". If you added
Reconstruct to this profile manually before, disable that connection so only one entry uses the `reconstruct` namespace.

## What you can do

- Find interface examples and compare how several products solve the same task.
- Find a published product and get its code: the whole product, one page, one section, its components or its design tokens.
- Put the result into an existing project.
- Turn a generated project into your own site: texts, links, pictures, brand colors and sections.
- Restore original assets you have the rights to with Reconstruct CLI, on your computer.
- Map design tokens, export web designs to Figma or Penpot, and get fonts and images that are available for download.
- Compare your code with the reference and get a list of the differences.

The agent skills are the same in every plugin: [Reconstruct AI skills](https://github.com/cryptify-corporation/reconstruct-ai-skills).

## License

Part of Reconstruct, a product owned by Cryptify. Copyright (c) 2026 Cryptify. All rights reserved. Provided under a proprietary license for personal or internal business use with
Reconstruct; see `LICENSE`.
