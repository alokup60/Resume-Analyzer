import { z } from "zod";
import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/AppError.js";
import type { RoleSkillRequirement } from "../../modules/target-roles/targetRoles.types.js";

export type SkillCategory =
  "Matched" | "Partially Matched" | "Missing Evidence" | "Unclear Evidence";

export type ProficiencyLevel = "Beginner" | "Intermediate" | "Advanced" | "Insufficient Evidence";

export interface EvaluatedSkillItem {
  name: string;
  category: SkillCategory;
  proficiency: ProficiencyLevel;
  note: string;
}

export interface EvaluationInput {
  resumeText: string;
  fileName: string;
  targetRole: string;
  roleSkills: readonly RoleSkillRequirement[];
  jobDescription: string;
}

export interface EvaluationOutput {
  score: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  skills: EvaluatedSkillItem[];
}

const evaluationOutputSchema = z.object({
  score: z.number().min(0).max(100),
  summary: z.string().min(1),
  strengths: z.array(z.string().min(1)).max(5),
  improvements: z.array(z.string().min(1)).max(5),
  skills: z.array(
    z.object({
      name: z.string().min(1),
      category: z.enum(["Matched", "Partially Matched", "Missing Evidence", "Unclear Evidence"]),
      proficiency: z.enum(["Beginner", "Intermediate", "Advanced", "Insufficient Evidence"]),
      note: z.string().min(1),
    }),
  ),
});

function tokenizeWords(input: string): string[] {
  return input
    .toLowerCase()
    .split(/[^a-z0-9.+#/-]+/)
    .filter((token) => token.length >= 2);
}

function evaluateDeterministic(input: EvaluationInput): EvaluationOutput {
  const corpus = `${input.resumeText}\n${input.fileName}`.toLowerCase();
  const hasExtractedBody = input.resumeText.trim().length >= 30;

  const baselineSkills: readonly RoleSkillRequirement[] =
    input.roleSkills.length > 0
      ? input.roleSkills
      : tokenizeWords(input.jobDescription)
          .slice(0, 6)
          .map((word) => ({
            name: word.toUpperCase(),
            priority: "core" as const,
            keywords: [word],
          }));

  const evaluatedSkills: EvaluatedSkillItem[] = [];
  let matchedCount = 0;
  let partialCount = 0;

  for (const skill of baselineSkills) {
    const hits = skill.keywords.filter((kw) => corpus.includes(kw.toLowerCase())).length;

    if (!hasExtractedBody && hits === 0) {
      evaluatedSkills.push({
        name: skill.name,
        category: "Unclear Evidence",
        proficiency: "Insufficient Evidence",
        note: "Limited parsed text was available; upload text-selectable PDF/DOCX content for deeper verification.",
      });
      continue;
    }

    if (hits >= 2) {
      matchedCount += 1;
      evaluatedSkills.push({
        name: skill.name,
        category: "Matched",
        proficiency: hits >= 3 ? "Advanced" : "Intermediate",
        note: `Resume text includes multiple indicators aligned with ${skill.name}.`,
      });
    } else if (hits === 1) {
      partialCount += 1;
      evaluatedSkills.push({
        name: skill.name,
        category: "Partially Matched",
        proficiency: hasExtractedBody ? "Intermediate" : "Insufficient Evidence",
        note: `Some evidence mentions ${skill.name}; adding measurable outcomes will clarify depth.`,
      });
    } else {
      evaluatedSkills.push({
        name: skill.name,
        category: "Missing Evidence",
        proficiency: "Insufficient Evidence",
        note: `No supporting evidence for ${skill.name} was found in the resume text (this does not prove lack of experience).`,
      });
    }
  }

  const total = Math.max(1, baselineSkills.length);
  const rawScore = Math.round(((matchedCount + partialCount * 0.5) / total) * 100);
  const score = hasExtractedBody ? Math.max(25, Math.min(96, rawScore)) : 55;

  const strengths = evaluatedSkills
    .filter((s) => s.category === "Matched" || s.category === "Partially Matched")
    .slice(0, 3)
    .map((s) => `${s.name} (${s.category})`);

  const improvements = evaluatedSkills
    .filter((s) => s.category === "Missing Evidence" || s.category === "Unclear Evidence")
    .slice(0, 3)
    .map((s) => `Add project evidence showing ${s.name}`);

  return {
    score,
    summary: `Estimated alignment for ${input.targetRole}: ${matchedCount} matched and ${partialCount} partially matched skill areas out of ${baselineSkills.length} role expectations. Estimates are career guidance only, not an official ATS score.`,
    strengths:
      strengths.length > 0
        ? strengths
        : [`Uploaded resume targeting ${input.targetRole} baseline review`],
    improvements:
      improvements.length > 0 ? improvements : ["Quantify impact metrics across recent projects"],
    skills: evaluatedSkills,
  };
}

async function evaluateWithGemini(input: EvaluationInput): Promise<EvaluationOutput> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(env.AI_MODEL)}:generateContent`;
  const roleSkillsList = input.roleSkills.map((s) => s.name).join(", ") || "General role skills";

  const prompt = [
    "You are a factual resume skill-gap evaluator.",
    "Return strict JSON matching: { score: number(0-100), summary: string, strengths: string[], improvements: string[], skills: [{ name, category, proficiency, note }] }.",
    'Allowed category values: "Matched" | "Partially Matched" | "Missing Evidence" | "Unclear Evidence".',
    'Allowed proficiency values: "Beginner" | "Intermediate" | "Advanced" | "Insufficient Evidence".',
    "Rules: Never invent quotes. Missing Evidence means the resume did not show evidence, not that the candidate lacks the skill. Explicitly frame score as an estimate, not an official ATS score.",
    `Target Role: ${input.targetRole}`,
    `Expected Role Skills: ${roleSkillsList}`,
    `Resume Filename: ${input.fileName}`,
    `Job Description: ${input.jobDescription || "(not provided)"}`,
    `Resume Content: ${input.resumeText || "(minimal extracted text provided)"}`,
  ].join("\n");

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": env.AI_API_KEY ?? "",
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      }),
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new AppError("AI evaluation request timed out or failed to connect.", 502);
  }

  if (!response.ok) {
    throw new AppError(
      `AI evaluation provider returned status ${response.status}. Verify AI_API_KEY or retry.`,
      502,
    );
  }

  const payload = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new AppError("AI evaluation provider returned an empty response.", 502);
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    throw new AppError("AI evaluation provider returned malformed JSON.", 502);
  }

  const validated = evaluationOutputSchema.safeParse(parsedJson);
  if (!validated.success) {
    throw new AppError("AI evaluation response failed schema validation.", 502);
  }

  return {
    ...validated.data,
    score: Math.round(validated.data.score),
  };
}

/**
 * Isolates AI evaluation behind one interface: uses Google Gemini when AI_API_KEY is configured,
 * and falls back to deterministic local evaluation in offline dev/test environments.
 */
export const analysisEvaluator = {
  async evaluate(input: EvaluationInput): Promise<EvaluationOutput> {
    if (env.AI_API_KEY) {
      return evaluateWithGemini(input);
    }
    return evaluateDeterministic(input);
  },
};
