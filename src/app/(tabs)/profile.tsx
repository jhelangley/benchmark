import { ScrollView, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Screenheader from "@/components/screen-header";
import ProfileAvatar from "@/components/Profile/profile-avatar";
import MenuButton from "@/components/Profile/menu-button";
import SectionHeading from "@/components/Profile/section-heading";
import FaqSection from "@/components/Profile/faq-section";
import RedeemCoins from "@/components/Profile/redeem-coins";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/auth-context";

const AvatarImage = require("../../../assets/images/profile_photo.jpg");

export default function ProfileScreen() {
  const t = useTheme();
  const {signOut} = useAuth()
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
      {/* Content inside a ScrollView becomes scrollable */}
      <ScrollView contentContainerStyle={styles.content}>
      <Screenheader title="Benchmark" />
        <View style={styles.avatar}>
          <ProfileAvatar source={AvatarImage} />
        </View>

        <View style={styles.group}>
          <MenuButton
            label="Places Saved"
            icon="star"
            onPress={() => console.log("Places Saved")}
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
            onPress={() => console.log("Edit Details")}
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
  avatar: {
    alignItems: "center",
    marginVertical: 8,
  },
  group: {
    gap: 12,
  },
});
