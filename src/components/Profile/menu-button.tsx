import { Component, ComponentProps } from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons"; // icon library for react
import { useTheme } from "@/hooks/use-theme"
import * as Haptics from "expo-haptics"

type IconName = ComponentProps<typeof Ionicons>["name"]

type Props = {
    label: string,
    onLongPress?: () => void;
    onPress?: () => void, // The screen that renders the button passes a function to run on each press.
    icon?: IconName,
    iconColor?: string // ? means optional
}

export default function MenuButton({label, onLongPress, onPress, icon, iconColor }: Props) {
    const t = useTheme()
    return(
        <Pressable
            onLongPress={onLongPress ? () => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
                onLongPress()
              } : undefined
            }
            onPress={onPress}
              
            accessibilityRole="button"
            accessibilityLabel= {label}
            /* Pressable lets you give style a function, and it calls that
            function with the button's current state.
            {pressed} pull out one piece of the button state, a true/false that is true 
            only while a finger is held down on the button */
            style={({ pressed }) => [styles.button, 
                { backgroundColor: t.fill, borderColor: t.border}, 
                pressed && styles.pressed]}
            >
            <Text style={[styles.label, { color: t.text }]}>{label}</Text>
            {icon && <Ionicons name={icon} size={20} color={iconColor ?? t.text}/> }
        </Pressable>
    )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  pressed: {
    opacity: 0.6,
  },
  label: {
    fontSize: 16,
  },
});