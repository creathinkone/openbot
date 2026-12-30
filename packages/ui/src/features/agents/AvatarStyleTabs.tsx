import { SlidingTabs } from "@openbot/ui";
import { AVATAR_STYLES, type AvatarStyle } from "../../bloub-avatar";
import { useText } from "../../text";

export function AvatarStyleTabs(props: {
  value: AvatarStyle;
  onChange: (style: AvatarStyle) => void;
  disabled?: boolean | undefined;
}) {
  const { t } = useText();
  return (
    <SlidingTabs.Root
      value={props.value}
      disabled={props.disabled ?? false}
      onChange={(value) => {
        const style = AVATAR_STYLES.find((option) => option === value);
        if (style && style !== props.value) props.onChange(style);
      }}
    >
      <SlidingTabs.List class="avatar-style-tabs" aria-label={t("agentSettings.avatar.style")}>
        <SlidingTabs.Trigger value="plush">{t("agentSettings.avatar.stylePlush")}</SlidingTabs.Trigger>
        <SlidingTabs.Trigger value="flat">{t("agentSettings.avatar.styleFlat")}</SlidingTabs.Trigger>
        <SlidingTabs.Trigger value="glow">{t("agentSettings.avatar.styleGlow")}</SlidingTabs.Trigger>
      </SlidingTabs.List>
    </SlidingTabs.Root>
  );
}
