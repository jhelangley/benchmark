import {
  NativeTabsTriggerIcon,
  NativeTabsTriggerLabel,
} from "expo-router/build/native-tabs/common/elements.js";
import { NativeTabs } from "expo-router/build/native-tabs/NativeTabs.js";
import { NativeTabTrigger } from "expo-router/build/native-tabs/NativeTabTrigger.js";
import { useTheme } from "@/hooks/use-theme";

export default function TabLayout() {
    const t = useTheme()
  return (
    <NativeTabs
      tintColor={t.navTint}
      iconColor={{default: t.mutedText, selected: t.navTint }}
      backgroundColor={t.background}
    >
      <NativeTabTrigger name="index">
        <NativeTabsTriggerLabel>Explore</NativeTabsTriggerLabel>
        <NativeTabsTriggerIcon
          sf={{ default: "magnifyingglass", selected: "magnifyingglass" }}
          md="home"
        />
      </NativeTabTrigger>
      <NativeTabTrigger name="search">
        <NativeTabsTriggerLabel>Benchy</NativeTabsTriggerLabel>
        <NativeTabsTriggerIcon
          sf={{ default: "diamond", selected: "diamond.fill" }}
          md="info"
        />
      </NativeTabTrigger>
      <NativeTabTrigger name="profile">
        <NativeTabsTriggerLabel>Profile</NativeTabsTriggerLabel>
        <NativeTabsTriggerIcon
          sf={{ default: "person", selected: "person.fill" }}
          md="info"
        />
      </NativeTabTrigger>
    </NativeTabs>
  );
}
