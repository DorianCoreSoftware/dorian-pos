import { Text, TextInput } from '../../context/AppZoom';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

import {
  useRef,
  useState,
} from 'react';

import {
  AccountRecoveryModal,
} from '../../components/account-recovery/AccountRecoveryModal';

import {
  signInWithIdentifier,
} from '../../services/authService';

import {
  useBusiness,
} from '../../context/BusinessContext';

import {
  runtimeBranding,
} from '../../generated/runtimeClientBranding';

import {
  styles,
} from './Login.styles';

export const LoginScreen = () => {
  const {
    width,
    height,
  } = useWindowDimensions();

  const isCompact =
    width < 620 ||
    height < 720;

  const passwordInputRef =
    useRef<TextInput | null>(null);

  const [
    identifier,
    setIdentifier,
  ] = useState('');

  const [
    password,
    setPassword,
  ] = useState('');

  const [
    isPasswordVisible,
    setIsPasswordVisible,
  ] = useState(false);

  const [
    focusedField,
    setFocusedField,
  ] = useState<
    'identifier' | 'password' | null
  >(null);

  const [
    errorMessage,
    setErrorMessage,
  ] = useState<string | null>(null);

  const [
    isLoading,
    setIsLoading,
  ] = useState(false);

  const [
    showRecovery,
    setShowRecovery,
  ] = useState(false);

  const {
    business,
    theme,
  } = useBusiness();

  const logoUrl =
    business?.identity.logoUrl?.trim() ||
    null;

  const logoSource =
    logoUrl
      ? { uri: logoUrl }
      : runtimeBranding.headerLogoSource;

  const businessName =
    business?.identity.shortName?.trim() ||
    business?.identity.businessName?.trim() ||
    runtimeBranding.businessName ||
    'Dorian POS';

  const canSubmit =
    identifier.trim().length > 0 &&
    password.trim().length > 0 &&
    !isLoading;

  const handleLogin =
    async (): Promise<void> => {
      const cleanIdentifier =
        identifier.trim();

      setErrorMessage(null);

      if (
        !cleanIdentifier ||
        !password.trim()
      ) {
        setErrorMessage(
          'Ingresa tu usuario o correo y tu contraseña para continuar.',
        );

        return;
      }

      try {
        setIsLoading(true);

        await signInWithIdentifier(
          cleanIdentifier,
          password,
        );
      } catch (error) {
        console.error(
          'Error en Login:',
          error,
        );

        setErrorMessage(
          'No pudimos iniciar sesión. Revisa tu usuario, correo o contraseña.',
        );
      } finally {
        setIsLoading(false);
      }
    };

  return (
    <KeyboardAvoidingView
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
      style={[
        styles.container,
        {
          backgroundColor:
            theme.background,
        },
      ]}
    >
      <View
        pointerEvents="none"
        style={[
          styles.ambientGlow,
          {
            backgroundColor:
              theme.primary,
          },
        ]}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { minHeight: height },
          isCompact &&
          styles.scrollContentCompact,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.card,
            isCompact &&
            styles.cardCompact,
            {
              backgroundColor:
                theme.surface,

              borderColor:
                theme.border,

              shadowColor:
                theme.secondary,
            },
          ]}
        >
          <View
            style={[
              styles.brandArea,
              isCompact &&
              styles.brandAreaCompact,
            ]}
          >
            {logoSource ? (
              <Image
                source={logoSource}
                style={[
                  styles.logoImage,
                  isCompact &&
                  styles.logoImageCompact,
                ]}
                resizeMode="contain"
                accessibilityLabel={
                  `Logo de ${businessName}`
                }
              />
            ) : (
              <Text
                style={[
                  styles.fallbackBrand,
                  {
                    color:
                      theme.primary,
                  },
                ]}
              >
                {businessName}
              </Text>
            )}

            <Text
              style={[
                styles.title,
                {
                  color:
                    theme.text,
                },
              ]}
            >
              Bienvenido
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  color:
                    theme.textMuted,
                },
              ]}
            >
              Inicia sesión para continuar al punto de venta.
            </Text>
          </View>

          <View
            style={styles.form}
          >
            <View>
              <Text
                style={[
                  styles.label,
                  {
                    color:
                      theme.textMuted,
                  },
                ]}
              >
                Usuario o correo
              </Text>

              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor:
                      theme.surfaceAlt,

                    color:
                      theme.text,

                    borderColor:
                      focusedField === 'identifier'
                        ? theme.primary
                        : theme.border,
                  },
                ]}
                placeholder="ej. cajero1 o correo@dominio.com"
                placeholderTextColor={
                  theme.textMuted
                }
                value={identifier}
                onChangeText={value => {
                  setIdentifier(value);

                  if (errorMessage) {
                    setErrorMessage(null);
                  }
                }}
                onFocus={() => {
                  setFocusedField('identifier');
                }}
                onBlur={() => {
                  setFocusedField(null);
                }}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="username"
                textContentType="username"
                editable={!isLoading}
                returnKeyType="next"
                onSubmitEditing={() => {
                  passwordInputRef.current?.focus();
                }}
              />
            </View>

            <View>
              <Text
                style={[
                  styles.label,
                  {
                    color:
                      theme.textMuted,
                  },
                ]}
              >
                Contraseña
              </Text>

              <View
                style={[
                  styles.passwordField,
                  {
                    backgroundColor:
                      theme.surfaceAlt,

                    borderColor:
                      focusedField === 'password'
                        ? theme.primary
                        : theme.border,
                  },
                ]}
              >
                <TextInput
                  ref={passwordInputRef}
                  style={[
                    styles.passwordInput,
                    {
                      color:
                        theme.text,
                    },
                  ]}
                  placeholder="Ingresa tu contraseña"
                  placeholderTextColor={
                    theme.textMuted
                  }
                  value={password}
                  onChangeText={value => {
                    setPassword(value);

                    if (errorMessage) {
                      setErrorMessage(null);
                    }
                  }}
                  onFocus={() => {
                    setFocusedField('password');
                  }}
                  onBlur={() => {
                    setFocusedField(null);
                  }}
                  secureTextEntry={
                    !isPasswordVisible
                  }
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="password"
                  textContentType="password"
                  editable={!isLoading}
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    void handleLogin();
                  }}
                />

                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel={
                    isPasswordVisible
                      ? 'Ocultar contraseña'
                      : 'Mostrar contraseña'
                  }
                  disabled={isLoading}
                  onPress={() => {
                    setIsPasswordVisible(
                      current => !current,
                    );
                  }}
                  style={styles.eyeButton}
                  hitSlop={8}
                >
                  <View style={styles.eyeIconWrap}>
                    <Text
                      style={[
                        styles.eyeIcon,
                        {
                          color:
                            focusedField === 'password'
                              ? theme.primary
                              : theme.textMuted,
                        },
                      ]}
                    >
                      👁
                    </Text>

                    {!isPasswordVisible ? (
                      <View
                        style={[
                          styles.eyeSlash,
                          {
                            backgroundColor:
                              focusedField === 'password'
                                ? theme.primary
                                : theme.textMuted,
                          },
                        ]}
                      />
                    ) : null}
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View
              style={styles.recoveryRow}
            >
              <TouchableOpacity
                onPress={() => {
                  setShowRecovery(true);
                }}
                disabled={isLoading}
                style={styles.recoveryButton}
              >
                <Text
                  style={[
                    styles.recoveryText,
                    {
                      color:
                        theme.primary,
                    },
                  ]}
                >
                  ¿Olvidaste tu contraseña?
                </Text>
              </TouchableOpacity>
            </View>

            {errorMessage ? (
              <View
                style={[
                  styles.errorBox,
                  {
                    borderColor:
                      theme.danger,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.errorText,
                    {
                      color:
                        theme.danger,
                    },
                  ]}
                >
                  {errorMessage}
                </Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={[
                styles.button,
                {
                  backgroundColor:
                    theme.primary,
                },
                !canSubmit &&
                styles.buttonDisabled,
              ]}
              onPress={() => {
                void handleLogin();
              }}
              disabled={!canSubmit}
              activeOpacity={0.86}
            >
              {isLoading ? (
                <ActivityIndicator
                  color={
                    theme.onPrimary
                  }
                />
              ) : (
                <Text
                  style={[
                    styles.buttonText,
                    {
                      color:
                        theme.onPrimary,
                    },
                  ]}
                >
                  Entrar al POS
                </Text>
              )}
            </TouchableOpacity>
          </View>

          <View
            style={styles.footer}
          >
            <View
              style={[
                styles.statusDot,
                {
                  backgroundColor:
                    theme.primary,
                },
              ]}
            />

            <Text
              style={[
                styles.footerText,
                {
                  color:
                    theme.textMuted,
                },
              ]}
            >
              Acceso seguro · DorianCore POS
            </Text>
          </View>
        </View>
      </ScrollView>

      <AccountRecoveryModal
        visible={showRecovery}
        type="pos_password"
        initialIdentifier={identifier}
        onClose={() => {
          setShowRecovery(false);
        }}
      />
    </KeyboardAvoidingView>
  );
};
