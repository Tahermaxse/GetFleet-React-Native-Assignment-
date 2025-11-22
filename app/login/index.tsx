import { useState } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native"
import { useRouter } from "expo-router"
import { Mail, Lock, Check, Eye, EyeOff } from "lucide-react-native"
import Svg, { Defs, Pattern, Rect, Line } from 'react-native-svg';

import { validateSession } from "@/lib/api/getfleet"
import { GETFLEET_STAGING_TOKEN } from "@/lib/constants"
import { clearSessionToken, setSessionToken } from "@/lib/session"

export default function LoginCard() {
  const [userType, setUserType] = useState<"admin" | "driver">("admin")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [agreeToTerms, setAgreeToTerms] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSignIn = async () => {
  try {
    setLoading(true)
    setError("")
    
    const token = GETFLEET_STAGING_TOKEN
    await setSessionToken(token)
    await validateSession(token)
    
    router.push("/dashboard")
  } catch (err) {
    console.error("Session validation failed", err)
    setError("Unable to validate your session. Please try again.")
    await clearSessionToken()
  } finally {
    setLoading(false)
  }
}

  return (
    <ScrollView 
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.shadowCard} />
        <View style={styles.card}>
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
        <Svg height="100%" width="100%">
          <Defs>
            <Pattern
              id="grid"
              x="0"
              y="0"
              width="26"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              {/* Vertical line */}
              <Line
                x1="0"
                y1="0"
                x2="0"
                y2="30"
                stroke="rgba(99,91,255,0.08)"
                strokeWidth="1"
              />
              {/* Horizontal line */}
              <Line
                x1="0"
                y1="0"
                x2="26"
                y2="0"
                stroke="rgba(99,91,255,0.08)"
                strokeWidth="1"
              />
            </Pattern>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#grid)" />
        </Svg>
      </View>


          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Image 
                source={require("@/assets/images/logo.png")} 
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Sign in to GetFleet</Text>
              <Text style={styles.subtitle}>
                Access your fleet. Track in real time.{"\n"}
                Manage with precision.
              </Text>
            </View>
          </View>

          <View style={styles.userTypeContainer}>
            {(["admin", "driver"] as const).map((type) => (
              <TouchableOpacity
                key={type}
                onPress={() => setUserType(type)}
                style={[
                  styles.userTypeButton,
                  userType === type && styles.userTypeButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.userTypeText,
                    userType === type && styles.userTypeTextActive,
                  ]}
                >
                  {type === "admin" ? "Admin" : "Drivers"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.form}>
            {/* Email Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>
                Email <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.inputWrapper}>
                <Mail 
                  size={20} 
                  color="#CBD5E1" 
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter Your email"
                  placeholderTextColor="#94A3B8"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              <View style={styles.helperContainer}>
                <View style={styles.infoIcon}>
                  <Text style={styles.infoIconText}>i</Text>
                </View>
                <Text style={styles.helperText}>johndoe@gmail.com</Text>
              </View>
            </View>

            {/* Password Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrapper}>
                <Lock 
                  size={20} 
                  color="#CBD5E1" 
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, styles.passwordInput]}
                  placeholder="Enter Your password"
                  placeholderTextColor="#94A3B8"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={styles.eyeIcon}
                >
                  {showPassword ? (
                    <EyeOff size={20} color="#94A3B8" />
                  ) : (
                    <Eye size={20} color="#94A3B8" />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot Password */}
            <View style={styles.forgotPasswordContainer}>
              <TouchableOpacity>
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            {/* Terms Checkbox */}
            <TouchableOpacity
              onPress={() => setAgreeToTerms(!agreeToTerms)}
              style={styles.checkboxContainer}
            >
              <View
                style={[
                  styles.checkbox,
                  agreeToTerms && styles.checkboxActive,
                ]}
              >
                {agreeToTerms && <Check size={12} color="#222222" strokeWidth={3} />}
              </View>
              <Text style={styles.checkboxText}>
                I agree to the GetFleet Terms of Use and{"\n"}
                Privacy Policy
              </Text>
            </TouchableOpacity>

            {/* Error Message */}
            {error && (
              <Text style={styles.loginErrorText}>{error}</Text>
            )}

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSignIn}
              disabled={loading}
              style={[
                styles.submitButton,
                loading && styles.submitButtonDisabled,
              ]}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitButtonText}>Sign In</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#f7f8ff",
    paddingVertical: 70,
    paddingHorizontal: 16,
  },
  container: {
    width: "100%",
    maxWidth: 384,
    alignSelf: "center",
    position: "relative",
  },
  shadowCard: {
    position: "absolute",
    top: 16,
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: "#fff",
    borderRadius: 40,
    zIndex: -1,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(107, 114, 128, 0.3)",
    paddingHorizontal: 32,
    paddingVertical: 40,
    position: "relative",
  },
  gradientOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 112,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "rgba(99, 91, 255, 0.05)",
  },
  header: {
    alignItems: "center",
    gap: 16,
    zIndex: 1,
  },
  logoContainer: {
    width: 64,
    height: 64,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 56,
    height: 56,
  },
  titleContainer: {
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#0f172a",
    textAlign: "center",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 20,
  },
  userTypeContainer: {
    marginTop: 32,
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
    borderRadius: 16,
    padding: 4,
  },
  userTypeButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: "center",
  },
  userTypeButtonActive: {
    backgroundColor: "#635BFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userTypeText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64748b",
    textTransform: "capitalize",
  },
  userTypeTextActive: {
    color: "#fff",
  },
  form: {
    marginTop: 32,
    gap: 20,
  },
  fieldContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
  },
  required: {
    color: "#635BFF",
  },
  inputWrapper: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
  },
  inputIcon: {
    position: "absolute",
    left: 12,
    zIndex: 1,
  },
  input: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#f8fafc",
    paddingLeft: 40,
    paddingRight: 12,
    fontSize: 14,
    color: "#334155",
  },
  passwordInput: {
    paddingRight: 44,
  },
  eyeIcon: {
    position: "absolute",
    right: 12,
    padding: 4,
  },
  helperContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#cbd5e1",
    justifyContent: "center",
    alignItems: "center",
  },
  infoIconText: {
    fontSize: 10,
    color: "#fff",
    fontWeight: "600",
  },
  helperText: {
    fontSize: 12,
    color: "#94a3b8",
  },
  forgotPasswordContainer: {
    alignItems: "flex-end",
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#64748b",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#cbd5e1",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },
  checkboxActive: {
    borderColor: "#222222",
  },
  checkboxText: {
    flex: 1,
    fontSize: 14,
    color: "#475569",
    lineHeight: 20,
  },
  loginErrorText: {
    fontSize: 14,
    color: "#ef4444",
    textAlign: "center",
  },
  submitButton: {
    marginTop: 8,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#635BFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#635BFF",
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.35,
    shadowRadius: 30,
    elevation: 8,
  },
  submitButtonDisabled: {
    backgroundColor: "#7f77ff",
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
})