import { WebView } from "react-native-webview";
import { mapHTML } from "./mapHTML";

export default function Map() {
  return (
    <WebView
      style={{ flex: 1 }}
      originWhitelist={["*"]}
      source={{ html: mapHTML }}
    />
  );
}


