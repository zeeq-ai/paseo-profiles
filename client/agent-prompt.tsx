import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export function AgentPrompt({
  prompt,
  theme,
  initiallyExpanded = false,
}: {
  prompt?: string;
  theme: { colors: { foreground: string; foregroundMuted: string } };
  initiallyExpanded?: boolean;
}) {
  const [expanded, setExpanded] = useState(initiallyExpanded);
  if (prompt === undefined) return null;
  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={() => setExpanded((value) => !value)}
        style={{ paddingVertical: 8 }}
      >
        <Text style={{ color: theme.colors.foreground, fontWeight: "600" }}>
          {expanded ? "▾" : "▸"} Agent system prompt
        </Text>
      </Pressable>
      {expanded ? (
        <Text selectable style={{ color: theme.colors.foregroundMuted }}>
          {prompt || "(empty string)"}
        </Text>
      ) : null}
    </View>
  );
}
