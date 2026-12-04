import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/use-theme";
import Screenheader from "@/components/screen-header";
import AuthForm from "@/components/Auth/auth-form";

export default function SignIn() {
    const t = useTheme()
    return (
        <SafeAreaView style={{flex: 1, backgroundColor: t.background}}>
            <Screenheader title="BenchMark" />
            <AuthForm mode="sign-up" />
        </SafeAreaView>
    )
}