import ExpandableSection from "@/components/Profile/expandable-section";
import { useTheme } from "@/hooks/use-theme";
import { StyleSheet, Text } from "react-native";

const available = [{ id: "a1", text: "10% off your order at [Partner name]" }];
const locked = [{ id: "l1", text: "Free coffee at [Partner name]" }];

export default function RedeemCoins() {
  const t = useTheme();

  return (
    <ExpandableSection title="Redeem My Coins">
      <Text style={[styles.heading, { color: t.text }]}>
        Available Rewards:
      </Text>
      {available.map((reward) => (
        <Text key={reward.id} style={[styles.item, { color: t.text }]}>
          {reward.text}
        </Text>
      ))}

      <Text style={[styles.heading, styles.gap, { color: t.text }]}>
        Locked Rewards:
      </Text>
      {locked.map((reward) => (
        <Text key={reward.id} style={[styles.item, { color: t.mutedText }]}>
          {reward.text}
        </Text>
      ))}
    </ExpandableSection>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 16, fontWeight: "600" },
  gap: { marginTop: 8 },
  item: { fontSize: 15, paddingLeft: 24 },
});
