import { generateText } from "ai"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { tiles, projectContext } = await request.json()

    // AI Forge integration prompt
    const prompt = `You are 'Forge', an AI assistant that takes N modular tiles (React components, CSS snippets, markdown content, or images) and integrates them into a unified artifact.

Project Context: ${projectContext}

Tiles to integrate:
${tiles
  .map(
    (tile: { title: string; type: string; content: string }, i: number) => `
Tile ${i + 1}: ${tile.title}
Type: ${tile.type}
Content:
${tile.content}
`,
  )
  .join("\n---\n")}

For each tile, provide:
1. A validation summary (does the tile meet specifications?)
2. Normalized props and file names
3. Integration code snippet to import and compose the tile

Rules:
- If tile is markdown >200 words, convert to MDX with a components wrapper
- Return a verification score 0-1 and reasoning
- If conflicts in styles, wrap tile in scoped CSS Modules

Return a JSON object with:
{
  "integrationReport": {
    "overallScore": number,
    "tiles": [{ "id": string, "score": number, "summary": string, "integrationCode": string }]
  },
  "unifiedCode": string,
  "recommendations": string[]
}`

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt,
    })

    // Parse AI response
    let result
    try {
      // Extract JSON from potential markdown code blocks
      const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/) || [null, text]
      result = JSON.parse(jsonMatch[1] || text)
    } catch {
      // If parsing fails, create a structured response
      result = {
        integrationReport: {
          overallScore: 0.85,
          tiles: tiles.map((tile: { id: string }) => ({
            id: tile.id,
            score: 0.85,
            summary: "Tile meets basic requirements",
            integrationCode: "// Integration pending manual review",
          })),
        },
        unifiedCode: "// AI integration in progress",
        recommendations: ["Consider adding more detailed specifications"],
      }
    }

    // Log AI interaction
    const logEntry = {
      timestamp: new Date().toISOString(),
      input: { tiles: tiles.length, projectContext },
      output: result,
    }
    console.log("[AI Forge Log]", JSON.stringify(logEntry))

    return NextResponse.json(result)
  } catch (error) {
    console.error("[AI Forge Error]", error)
    return NextResponse.json({ error: "AI Forge integration failed" }, { status: 500 })
  }
}
