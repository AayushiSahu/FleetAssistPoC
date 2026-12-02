import React, { useState } from 'react';
import {
  Alert,
  Keyboard,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { FirebaseError } from 'firebase/app';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ValidationError } from 'yup';
import type { LoginScreenProps } from '../types/login';
import { forgotPasswordSchema, loginSchema } from '../validation/loginSchema';

const LoginScreen = ({ onLogin, onForgotPassword }: LoginScreenProps) => {
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getAuthErrorMessage = (error: unknown) => {
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'auth/invalid-credential':
        case 'auth/user-not-found':
        case 'auth/wrong-password':
          return 'The email or password is incorrect.';
        case 'auth/invalid-email':
          return 'Enter a valid email address.';
        case 'auth/user-disabled':
          return 'This account has been disabled. Contact your administrator.';
        case 'auth/too-many-requests':
          return 'Too many sign-in attempts. Try again later.';
        case 'auth/network-request-failed':
          return 'Could not reach Firebase. Check your internet connection.';
        case 'auth/operation-not-allowed':
          return 'Email/password sign-in is not enabled in Firebase.';
        default:
          return error.message;
      }
    }

    return error instanceof Error ? error.message : 'Unable to sign in.';
  };

  const handleLogin = async () => {
    Keyboard.dismiss();
    setLoginError('');
    setIsSubmitting(true);
    try {
      const credentials = await loginSchema.validate(
        { email, password },
        { abortEarly: false },
      );
      await onLogin(credentials.email, credentials.password, rememberMe);
    } catch (error) {
      setLoginError(
        error instanceof ValidationError
          ? error.errors.join('\n')
          : getAuthErrorMessage(error),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    setLoginError('');
    try {
      const { email: validatedEmail } = await forgotPasswordSchema.validate(
        { email },
        { abortEarly: false },
      );
      await onForgotPassword(validatedEmail);
      Alert.alert(
        'Reset email sent',
        'Check your inbox for instructions to reset your password.',
      );
    } catch (error) {
      setLoginError(
        error instanceof ValidationError
          ? error.errors.join('\n')
          : getAuthErrorMessage(error),
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.content}>
          <Image
            source={require('../assets/images/truck_image.png')}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="Fleet Assist truck"
          />
          <Text style={styles.title}>Fleet Assist</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Icon name="email" size={20} color="#273653" accessible={false} />
              <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                placeholderTextColor="#7b8495"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="emailAddress"
                accessibilityLabel="Email"
                returnKeyType="next"
              />
            </View>

            <View style={styles.inputContainer}>
              <Icon name="lock-outline" size={20} color="#273653" accessible={false} />
              <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                placeholderTextColor="#7b8495"
                secureTextEntry={!showPassword}
                textContentType="password"
                accessibilityLabel="Password"
                returnKeyType="done"
              />
              <Pressable
                onPress={() => setShowPassword(value => !value)}
                accessibilityRole="button"
                accessibilityLabel={
                  showPassword ? 'Hide password' : 'Show password'
                }
                hitSlop={10}>
                <Icon
                  name={showPassword ? 'visibility-off' : 'visibility'}
                  size={20}
                  color={showPassword ? '#2878ed' : '#53617a'}
                  accessible={false}
                />
              </Pressable>
            </View>

            <View style={styles.optionsRow}>
              <Pressable
                style={styles.rememberButton}
                onPress={() => setRememberMe(value => !value)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: rememberMe }}>
                <View
                  style={[
                    styles.checkbox,
                    rememberMe && styles.checkboxChecked,
                  ]}>
                  {rememberMe ? <Icon name="check" size={13} color="#ffffff" /> : null}
                </View>
                <Text style={styles.rememberText}>Remember me</Text>
              </Pressable>
              <Pressable
                onPress={handleForgotPassword}
                accessibilityRole="button">
                <Text style={styles.link}>Forgot Password?</Text>
              </Pressable>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.loginButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleLogin}
              disabled={isSubmitting}
              accessibilityRole="button">
              <Text style={styles.loginButtonText}>
                {isSubmitting ? 'Signing in...' : 'Login'}
              </Text>
            </Pressable>
            {loginError ? (
              <Text style={styles.loginError} accessibilityRole="alert">
                {loginError}
              </Text>
            ) : null}

            <View style={styles.separator}>
              <View style={styles.separatorLine} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.separatorLine} />
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.biometricsButton,
                pressed && styles.outlineButtonPressed,
              ]}
              accessibilityRole="button">
              <Icon name="fingerprint" size={20} color="#2878ed" style={styles.fingerprintIcon} accessible={false} />
              <Text style={styles.biometricsText}>Login with Biometrics</Text>
            </Pressable>
          </View>

          <View style={styles.signupRow}>
            <Text style={styles.signupText}>New here? </Text>
            <Pressable accessibilityRole="button">
              <Text style={styles.link}>Contact Admin</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex:1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  content: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 70,
    height: 70,
    marginBottom: 2,
        transform: [{ scaleX: -1 }],

  },
  title: {
    color: '#0a1f44',
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 2,
    color: '#647087',
    fontSize: 15,
    fontWeight: '500',
  },
  form: {
    width: '100%',
    marginTop: 18,
  },
  inputContainer: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d8deea',
    borderRadius: 9,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  input: {
    flex: 1,
    minHeight: 40,
    paddingHorizontal: 7,
    paddingVertical: 0,
    color: '#17233d',
    fontSize: 15,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 1,
    marginBottom: 13,
  },
  rememberButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#aab4c4',
    borderRadius: 3,
    marginRight: 6,
  },
  checkboxChecked: {
    borderColor: '#2878ed',
    backgroundColor: '#2878ed',
  },
  rememberText: {
    color: '#202b42',
    fontSize: 13,
  },
  link: {
    color: '#1768d6',
    fontSize: 13,
    fontWeight: '600',
  },
  loginButton: {
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2878ed',
    borderRadius: 9,
  },
  buttonPressed: {
    backgroundColor: '#1d63ca',
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  loginError: {
    marginTop: 8,
    color: '#c62828',
    fontSize: 12,
    textAlign: 'center',
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  separatorLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#d8deea',
  },
  orText: {
    marginHorizontal: 10,
    color: '#68748a',
    fontSize: 10,
  },
  biometricsButton: {
    height: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#cbd8ef',
    borderRadius: 9,
  },
  outlineButtonPressed: {
    backgroundColor: '#f3f7ff',
  },
  fingerprintIcon: {
    marginRight: 8,
  },
  biometricsText: {
    color: '#2878ed',
    fontSize: 15,
    fontWeight: 'bold',
  },
  signupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
  },
  signupText: {
    color: '#647087',
    fontSize: 15,
  },
});
