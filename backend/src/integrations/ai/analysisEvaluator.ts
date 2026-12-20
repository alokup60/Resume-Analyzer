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

function tokenizeWords(input: string): string[] {
  return input
    .toLowerCase()
    .split(/[^a-z0-9.+#/-]+/)
    .filter((token) => token.length >= 2);
}

/**
 * Deterministic evidence evaluator implementing the AI integration contract.
 * Replace or augment internally with an external LLM client using env.AI_API_KEY
 * without modifying analyses.service.ts callers.
 */
export const analysisEvaluator = {
  evaluate(input: EvaluationInput): EvaluationOutput {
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
  },
};
