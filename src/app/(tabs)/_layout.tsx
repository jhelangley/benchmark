import {
  NativeTabsTriggerIcon,
  NativeTabsTriggerLabel,
} from "expo-router/build/native-tabs/common/elements.js";
import { NativeTabs } from "expo-router/build/native-tabs/NativeTabs.js";
import { NativeTabTrigger } from "expo-router/build/native-tabs/NativeTabTrigger.js";

export default function TabLayout() {
  return (
    <NativeTabs
      tintColor="#006400"
      indicatorColor="rgba(255, 211, 61, 0.2)"
      rippleColor="rgba(255, 211, 61, 0.3)"
    >
      <NativeTabTrigger name="index">
        <NativeTabsTriggerLabel>Home</NativeTabsTriggerLabel>
        <NativeTabsTriggerIcon
          sf={{ default: "house", selected: "house.fill" }}
          md="home"
        />
      </NativeTabTrigger>
      <NativeTabTrigger name="search">
        <NativeTabsTriggerLabel>Search</NativeTabsTriggerLabel>
        <NativeTabsTriggerIcon
          sf={{ default: "magnifyingglass", selected: "magnifyingglass" }}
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
