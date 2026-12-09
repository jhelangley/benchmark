import { useEffect, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { useCountdown } from "@/hooks/use-countdown";
import { useTheme } from "@/hooks/use-theme";

const DEFAULT_MINUTES = 20
const pad = (n: number) => String(n).padStart(2, "0")

const minutesToPickerDate = (mins: number) => new Date(2000, 0, 1, 0, mins)
const pickerDateToMinutes = (date: Date) => date.getHours() * 60 + date.getMinutes()

function CountdownPicker({ minutes, onChange }: { minutes: number; onChange: (mins: number) => void }) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const id = setTimeout(() => setMounted(true), 0)
        return () => clearTimeout(id)
    }, [])

    const value = new Date(minutesToPickerDate(minutes).getTime() + (mounted ? 0 : 1))

    return (
        <DateTimePicker
            mode="countdown"
            display="spinner"
            value={value}
            minuteInterval={1}
            onChange={(_, date) => {
                if (!date) return
                onChange(pickerDateToMinutes(date))
            }}
        />
    )
}

export default function Focus() {
    const t = useTheme()
    const router = useRouter()

    const [minutes, setMinutes] = useState(DEFAULT_MINUTES)
    const [done, setDone] = useState(false)
    
    const { remaining, running, start, stop } = useCountdown(() => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
        setDone(true)
    }) 

    const button = (label: string, onPress: () => void, disabled = false) => (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => [
                styles.button, 
                { backgroundColor: t.button},
                (pressed || disabled) && { opacity: 0.5}    
            ]}
        >
            <Text
                style={{ color: t.text, fontWeight: "600", fontSize: 16}}
            >{label}</Text>
        </Pressable>
    )

    if (done) {
        return (
            <View style={[styles.screen, { backgroundColor: t.background}]}>
                <Text style={[styles.title, { color: t.text}]}>Nice Work!</Text>
                <Text style={{ color: t.mutedText, fontSize: 16}}>You spent {minutes} minutes outside</Text>
                {button("Done", () => router.back())}
            </View>
        )
    }

    if (running) {
        return (
            <View style={[styles.screen, { backgroundColor: t.background}]}>
                <Text style={[styles.title, { color: t.mutedText}]}>Enjoy your break</Text>
                <Text 
                    style={[styles.countdown, { color: t.text}]}
                >{pad(Math.floor(remaining / 60))}:{pad(remaining % 60)}</Text>
                {button("Stop", stop)}
            </View>
        )
    }

     return (
    <View style={[styles.screen, { backgroundColor: t.background }]}>
      <Text style={[styles.title, { color: t.text }]}>Start your timer</Text>

      {Platform.OS === "ios" ? (
        <CountdownPicker minutes={minutes} onChange={setMinutes} />
      ) : (
        
        // Android has no countdown picker, so a simple stepper
        <View style={styles.stepper}>
          <Pressable onPress={() => setMinutes((m) => Math.max(5, m - 5))}>
            <Text style={[styles.stepButton, { color: t.text }]}>−</Text>
          </Pressable>
          <Text style={[styles.title, { color: t.text }]}>{minutes} min</Text>
          <Pressable onPress={() => setMinutes((m) => Math.min(180, m + 5))}>
            <Text style={[styles.stepButton, { color: t.text }]}>+</Text>
          </Pressable>
        </View>
      )}

      {button("Start", () => start(minutes * 60), minutes === 0)}
    </View>
  );
    

}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 32 },
  title: { fontSize: 22, fontWeight: "600" },
  countdown: { fontSize: 72, fontWeight: "200", fontVariant: ["tabular-nums"] },
  stepper: { flexDirection: "row", alignItems: "center", gap: 24 },
  stepButton: { fontSize: 36, paddingHorizontal: 16 },
  button: { borderRadius: 20, paddingVertical: 15, paddingHorizontal: 48, alignItems: "center" },
});