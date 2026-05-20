export type AiGenerationType =
  | "summary"
  | "headline"
  | "seo"
  | "tags"
  | "classification"
  | "entities"
  | "social_snippets"
  | "faq";

export interface AiPromptPolicy {
  generationType: AiGenerationType;
  requiresEditorialApproval: boolean;
  outputFormat: "text" | "json";
}

export const aiPolicies: AiPromptPolicy[] = [
  { generationType: "summary", requiresEditorialApproval: true, outputFormat: "text" },
  { generationType: "headline", requiresEditorialApproval: true, outputFormat: "json" },
  { generationType: "seo", requiresEditorialApproval: true, outputFormat: "json" },
  { generationType: "tags", requiresEditorialApproval: true, outputFormat: "json" },
  { generationType: "classification", requiresEditorialApproval: true, outputFormat: "json" },
  { generationType: "entities", requiresEditorialApproval: true, outputFormat: "json" },
  { generationType: "social_snippets", requiresEditorialApproval: true, outputFormat: "json" },
  { generationType: "faq", requiresEditorialApproval: true, outputFormat: "json" }
];

