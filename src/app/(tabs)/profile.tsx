import { ScrollView, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Screenheader from "@/components/screen-header";
import ProfileAvatar from "@/components/profile-avatar";
import MenuButton from "@/components/menu-button";
import SectionHeading from "@/components/section-heading";
import { useTheme } from "@/hooks/use-theme";

const AvatarImage = require("../../../assets/images/profile_photo.jpg");

export default function ProfileScreen() {
  const t = useTheme();
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.background }]}>
      <Screenheader title="Benchmark" />
      {/* Content inside a ScrollView becomes scrollable */}
      <ScrollView contentContainerStyle={styles.content}>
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
          <MenuButton label="Redeem my coins" onPress={() => console.log("My coins")} />
          <MenuButton label="FAQ" onPress={() => console.log("FAQ")} />
        </View>
        <SectionHeading title="My Profile Settings" />
        <View style={styles.group}>
          <MenuButton
            label="Help and Support"
            onPress={() => console.log("HELP")}
          />
          <MenuButton
            label="Edit my personal details"
            onPress={() => console.log("Edit Details")}
          />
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
