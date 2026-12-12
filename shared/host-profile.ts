import type { Profile } from "./set";

// Paseo trims agent prompts and exposes options under both names on its config API.
// Normalize only for host comparisons and application. Saved packs retain the exact source text and keys.
export function hostProfile(source: Profile): Profile {
  const { systemPrompt, options, featureValues, ...profile } = source;
  const prompt = systemPrompt?.trim();
  const values = { ...featureValues, ...options };
  if (source.provider === "codex" && Object.hasOwn(values, "fast_mode")) {
    const fast = values.fast_mode;
    if (typeof fast === "boolean" || fast === null) {
      delete values.fast_mode;
      if (!Object.hasOwn(values, "service_tier"))
        values.service_tier = fast === null ? null : fast ? "fast" : "default";
    }
  }
  return {
    ...profile,
    ...(prompt ? { systemPrompt: prompt } : {}),
    ...(Object.keys(values).length ? { options: values, featureValues: values } : {}),
  };
}
