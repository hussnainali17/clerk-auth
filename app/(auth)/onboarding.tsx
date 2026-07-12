import { View, Text, Image, Pressable, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { images } from "@/constants/images";

export default function Onboarding() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push("/(home)");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        {/* Header with logo and app name */}
        <View style={styles.header}>
          <Image
            source={images.mascotLogo}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appName}>muolingo</Text>
        </View>

        {/* Main headline */}
        <View style={styles.headlineContainer}>
          <Text style={styles.headlineMain}>Your AI language</Text>
          <Text style={styles.headlineHighlight}>teacher.</Text>
        </View>

        {/* Subheadline */}
        <Text style={styles.subheadline}>
          Real conversations, personalized lessons, anytime, anywhere.
        </Text>

        {/* Mascot illustration with speech bubbles */}
        <View style={styles.mascotSection}>
          {/* Speech bubbles container */}
          <View style={styles.bubblesContainer}>
            {/* Hello bubble - left */}
            <View style={styles.bubbleLeft}>
              <Text style={styles.bubbleTextNormal}>Hello!</Text>
            </View>

            {/* iHola bubble - right */}
            <View style={styles.bubbleRight}>
              <Text style={[styles.bubbleTextNormal, styles.bubbleTextItalic]}>
                iHola!
              </Text>
            </View>
          </View>

          {/* Mascot image */}
          <Image
            source={images.mascotWelcome}
            style={styles.mascotImage}
            resizeMode="contain"
          />

          {/* Chinese bubble - bottom right */}
          <View style={styles.bubbleBottomRight}>
            <Text style={styles.bubbleTextChinese}>你好!</Text>
          </View>
        </View>

        {/* Get Started Button */}
        <Pressable
          onPress={handleGetStarted}
          style={styles.getStartedButton}
        >
          <Text style={styles.getStartedText}>Get Started</Text>
          <Text style={styles.getStartedArrow}>›</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  contentContainer: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 48,
  },
  logo: {
    width: 48,
    height: 48,
  },
  appName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#001328",
  },
  headlineContainer: {
    marginBottom: 24,
  },
  headlineMain: {
    fontSize: 24,
    fontWeight: "600",
    color: "#001328",
    marginBottom: 8,
  },
  headlineHighlight: {
    fontSize: 24,
    fontWeight: "600",
    color: "#6c4ef5",
  },
  subheadline: {
    fontSize: 14,
    fontWeight: "400",
    color: "#6b7280",
    lineHeight: 22,
    marginBottom: 64,
  },
  mascotSection: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  bubblesContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  bubbleLeft: {
    backgroundColor: "#f0f4ff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    width: 96,
  },
  bubbleRight: {
    backgroundColor: "#f0f4ff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    width: 96,
  },
  bubbleTextNormal: {
    fontSize: 14,
    fontWeight: "600",
    color: "#001328",
  },
  bubbleTextItalic: {
    color: "#4d88ff",
    fontStyle: "italic",
  },
  bubbleTextChinese: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ff4d4f",
  },
  mascotImage: {
    width: 192,
    height: 192,
  },
  bubbleBottomRight: {
    backgroundColor: "#fff5f5",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 24,
    alignSelf: "flex-end",
    marginRight: 32,
  },
  getStartedButton: {
    backgroundColor: "#6c4ef5",
    borderRadius: 999,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  getStartedText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
  getStartedArrow: {
    color: "#ffffff",
    fontSize: 20,
  },
});
