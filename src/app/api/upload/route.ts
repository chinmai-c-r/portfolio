import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import pdf from "pdf-parse";
import OpenAI from "openai";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  try {
    // Parse form data
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];

    if (!files.length) {
      return NextResponse.json({ error: "No files uploaded" }, { status: 400 });
    }

    const savedData = [];

    for (const file of files) {
      // Convert File to Buffer for pdf-parse
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Extract text using pdf-parse with default options
      const pdfData = await pdf(buffer);
      console.log(pdfData);

      const content = pdfData.text.trim();
      if (!content) continue;

      // Generate embeddings
      const embeddingResponse = await openai.embeddings.create({
        model: "text-embedding-ada-002",
        input: content,
      });

      const embedding = embeddingResponse.data[0].embedding;

      // Save to Supabase
      const { data: insertedData, error } = await supabase
        .from("resume")
        .insert([
          {
            content,
            embedding,
          },
        ])
        .select();

      if (error) throw error;
      savedData.push(insertedData);
    }

    return NextResponse.json({
      message: "Files processed successfully",
      data: savedData,
    });
  } catch (error) {
    console.error("Error processing files:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 }
    );
  }
}
