import FaqSection from "@/components/Profile/faq-section";
import MenuButton from "@/components/Profile/menu-button";
import ProfileAvatar from "@/components/Profile/profile-avatar";
import RedeemCoins from "@/components/Profile/redeem-coins";
import SectionHeading from "@/components/Profile/section-heading";
import Screenheader from "@/components/screen-header";
import { useAuth } from "@/context/auth-context";
import { useTheme } from "@/hooks/use-theme";
import { useProfile } from "@/context/profile-context";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// const AvatarImage = require("../../../assets/images/profile_photo.jpg");

export default function ProfileScreen() {
  const t = useTheme();
  const router = useRouter();
  const { signOut } = useAuth();
  const { name, avatarUri } = useProfile();
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
      {/* Content inside a ScrollView becomes scrollable */}
      <ScrollView contentContainerStyle={styles.content}>
        <Screenheader title="Benchmark" />
        <View style={styles.avatarWrap}>
          <ProfileAvatar source={avatarUri ? { uri: avatarUri } : undefined} />
          <Text style={[styles.name, { color: t.text }]}>{name}</Text>
        </View>

        <View style={styles.group}>
          <MenuButton
            label="Places Saved"
            icon="star"
            onPress={() => router.push("/saved")}
            iconColor={t.star}
          />
          <MenuButton
            label="Places Visited"
            icon="location"
            onPress={() => console.log("Places I have been to")}
            iconColor={t.pin}
          />
          <RedeemCoins />
          <FaqSection />
        </View>
        <SectionHeading title="My Profile Settings" />
        <View style={styles.group}>
          <MenuButton
            label="Help and Support"
            onPress={() => console.log("HELP")}
          />
          <MenuButton
            label="Edit My Profile"
            onPress={() => router.push("/settings")}
          />
          <MenuButton label="Sign out" onPress={signOut} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  avatarWrap: {
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
  },
  group: {
    gap: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: "600",
  },
});
