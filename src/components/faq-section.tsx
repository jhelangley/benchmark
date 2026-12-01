import { Pressable, Text, StyleSheet } from "react-native";
import ExpandableSection from "@/components/expandable-section";
import { useTheme } from "@/hooks/use-theme";

const faqs = [
  { id: "how-delete", question: "How do I delete my account?" },
  { id: "how-redeem", question: "How do I redeem my coins?" },
  { id: "feedback", question: "I have feedback for Benchmark" },
  { id: "delete-account", question: "I want to delete my account" },
];

export default function FaqSection() {
    const t = useTheme()

    return (
        <ExpandableSection title="FAQ">
            {faqs.map((faq) => (
                <Pressable   
                    key={faq.id}
                    accessibilityRole="link"
                    onPress={() => console.log(faq.question)}
                    style={styles.row}> 
                    <Text style={[styles.link, {color: t.text}]}>{faq.question}</Text>                       
                </Pressable>
            ))}
        </ExpandableSection>
    )
}

const styles = StyleSheet.create({
  row: { minHeight: 44, justifyContent: "center" },
  link: { fontSize: 15, textDecorationLine: "underline" },
});