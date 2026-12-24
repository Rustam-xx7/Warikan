import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeSlideUp, PulseDot, RadarRing } from '../components/animated/MotionPrimitives';
import { ArrowRightIcon, HomeIcon, ShieldIcon, UserIcon, ZapIcon } from '../components/icons/Icons';
import { ClayCard } from '../components/ui/ClayCard';
import { TactileButton } from '../components/ui/TactileButton';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';

export function LoginSignUpScreen() {
  const { navigate, showToast } = useApp();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const [tab, setTab] = useState<'phone' | 'email'>('phone');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('4829');

  const handleAutofill = () => {
    setName('Alex Morgan');
    setPhone('98765 43210');
    setEmail('alex.m@nestmail.io');
    showToast('Demo profile autofilled!');
  };

  const handlePrimary = () => {
    if (tab === 'phone' && !otpSent) {
      setOtpSent(true);
      showToast('Verification OTP sent (4829)');
      return;
    }
    showToast('Welcome to WariKan!');
    navigate('CreateOrJoinRoom');
  };

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: colors.canvas }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 20) + 18,
          paddingBottom: Math.max(insets.bottom, 20) + 20,
          paddingHorizontal: spacing.margin,
        }}>
        {/* Glowing Logo */}
        <FadeSlideUp delay={0} style={styles.logoWrap}>
          <RadarRing size={86} color={colors.lime}>
            <View
              style={[
                styles.logoOrb,
                { backgroundColor: colors.limeSoftBg, borderColor: colors.limeBorder },
              ]}>
              <HomeIcon size={32} color={colors.lime} />
              <View style={[styles.logoDot, { borderColor: colors.canvas, backgroundColor: colors.lime }]} />
            </View>
          </RadarRing>

          <View
            style={[
              styles.kickerPill,
              { backgroundColor: colors.surfaceCard, borderColor: colors.border },
            ]}>
            <PulseDot size={6} color={colors.lime} />
            <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
              FINTECH SPLITTING MADE TACTILE
            </Text>
          </View>

          <Text style={[typography.h1, styles.center, { color: colors.textPrimary, marginTop: 10 }]}>
            Welcome to WariKan
          </Text>
          <Text style={[typography.body, styles.center, { color: colors.textSecondary, marginTop: 6, paddingHorizontal: 18 }]}>
            Log in or create your account using your {tab === 'phone' ? 'phone number' : 'email address'}
          </Text>
        </FadeSlideUp>

        {/* Segmented Auth Tabs */}
        <FadeSlideUp delay={100}>
          <View
            style={[
              styles.segmentWrap,
              { backgroundColor: colors.surfaceCard, borderColor: colors.border },
            ]}>
            {(['phone', 'email'] as const).map(item => {
              const active = tab === item;
              return (
                <Pressable
                  key={item}
                  onPress={() => {
                    setTab(item);
                    setOtpSent(false);
                  }}
                  style={[
                    styles.segmentBtn,
                    {
                      backgroundColor: active ? colors.surfaceCardHighest : 'transparent',
                      borderColor: active ? colors.borderActive : 'transparent',
                    },
                  ]}>
                  <Text
                    style={[
                      typography.labelLg,
                      {
                        color: active ? colors.textPrimary : colors.textSecondary,
                      },
                    ]}>
                    {item === 'phone' ? '📱  Phone Number' : '@  Email / Google'}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </FadeSlideUp>

        {/* Auth Form Card */}
        <FadeSlideUp delay={180} style={{ marginTop: 18 }}>
          <ClayCard padding={20} borderRadius={radius.xxl}>
            <View style={styles.fieldHead}>
              <Text style={[typography.labelSm, { color: colors.textSecondary }]}>YOUR FULL NAME</Text>
              <Pressable onPress={handleAutofill} style={styles.fillChip}>
                <ZapIcon size={12} color={colors.lime} />
                <Text style={[typography.labelSm, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
                  Fill: Alex Morgan
                </Text>
              </Pressable>
            </View>

            <View
              style={[
                styles.inputBox,
                { backgroundColor: colors.surfaceInput, borderColor: colors.borderStrong },
              ]}>
              <UserIcon size={17} color={colors.textMuted} />
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="e.g. Alex Rivera"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, { color: colors.textPrimary }]}
              />
            </View>

            {tab === 'phone' ? (
              <>
                <View style={[styles.fieldHead, { marginTop: 16 }]}>
                  <Text style={[typography.labelSm, { color: colors.textSecondary }]}>MOBILE NUMBER</Text>
                  <View style={styles.autoRow}>
                    <PulseDot size={5} color={colors.lime} />
                    <Text style={[typography.labelSm, { color: colors.mode === 'dark' ? colors.lime : '#3F5500' }]}>
                      Auto-detecting OTP
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.inputBox,
                    { backgroundColor: colors.surfaceInput, borderColor: colors.borderStrong },
                  ]}>
                  <View style={[styles.ccPill, { backgroundColor: colors.surfaceCardHigh }]}>
                    <Text style={[typography.labelMd, { color: colors.textPrimary }]}>🇮🇳 +91</Text>
                  </View>
                  <TextInput
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    maxLength={12}
                    placeholder="10-digit mobile"
                    placeholderTextColor={colors.textMuted}
                    style={[styles.input, { color: colors.textPrimary, fontSize: 16, fontWeight: '600' }]}
                  />
                </View>

                {otpSent ? (
                  <FadeSlideUp delay={0} style={{ marginTop: 16 }}>
                    <Text style={[typography.labelSm, { color: colors.textSecondary, marginBottom: 8 }]}>
                      ENTER 4-DIGIT OTP
                    </Text>
                    <View
                      style={[
                        styles.inputBox,
                        { backgroundColor: colors.surfaceInput, borderColor: colors.limeBorder },
                      ]}>
                      <TextInput
                        value={otp}
                        onChangeText={setOtp}
                        keyboardType="number-pad"
                        maxLength={4}
                        style={[
                          styles.input,
                          {
                            color: colors.textPrimary,
                            fontSize: 20,
                            fontWeight: '800',
                            letterSpacing: 12,
                            textAlign: 'center',
                          },
                        ]}
                      />
                    </View>
                  </FadeSlideUp>
                ) : null}
              </>
            ) : (
              <>
                <Text style={[typography.labelSm, { color: colors.textSecondary, marginTop: 16, marginBottom: 8 }]}>
                  EMAIL ADDRESS
                </Text>
                <View
                  style={[
                    styles.inputBox,
                    { backgroundColor: colors.surfaceInput, borderColor: colors.borderStrong },
                  ]}>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    placeholder="you@domain.com"
                    placeholderTextColor={colors.textMuted}
                    style={[styles.input, { color: colors.textPrimary }]}
                  />
                </View>
              </>
            )}

            <TactileButton
              label={tab === 'phone' ? (otpSent ? 'Verify & Continue' : 'Send Verification OTP') : 'Continue with Email'}
              pulse
              rightIcon={<ArrowRightIcon size={18} color={colors.onLime} />}
              onPress={handlePrimary}
              style={{ marginTop: 20 }}
            />
          </ClayCard>
        </FadeSlideUp>

        {/* Social divider */}
        <FadeSlideUp delay={260}>
          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: colors.borderStrong }]} />
            <Text style={[typography.labelSm, { color: colors.textMuted }]}>OR CONTINUE WITH</Text>
            <View style={[styles.dividerLine, { backgroundColor: colors.borderStrong }]} />
          </View>

          <View style={styles.socialRow}>
            <Pressable
              onPress={() => {
                showToast('Signed in with Google');
                navigate('CreateOrJoinRoom');
              }}
              style={[
                styles.socialBtn,
                { backgroundColor: colors.surfaceCard, borderColor: colors.borderStrong },
              ]}>
              <Text style={[typography.labelLg, { color: '#60A5FA', fontSize: 16 }]}>G</Text>
              <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Google</Text>
            </Pressable>

            <Pressable
              onPress={() => {
                showToast('Signed in with Apple');
                navigate('CreateOrJoinRoom');
              }}
              style={[
                styles.socialBtn,
                { backgroundColor: colors.surfaceCard, borderColor: colors.borderStrong },
              ]}>
              <Text style={[typography.labelLg, { color: colors.textPrimary, fontSize: 16 }]}></Text>
              <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Apple</Text>
            </Pressable>
          </View>

          {/* Security badge */}
          <View
            style={[
              styles.securityCard,
              { backgroundColor: colors.surfaceCard, borderColor: colors.border },
            ]}>
            <ShieldIcon size={18} color={colors.lime} />
            <Text style={[typography.labelMd, { color: colors.textSecondary, flex: 1, lineHeight: 18 }]}>
              We never share your contact or transaction details. 100% encrypted, zero ads, bank-grade peer ledger.
            </Text>
          </View>

          <Text style={[typography.labelSm, styles.center, { color: colors.textMuted, marginTop: 18, lineHeight: 18 }]}>
            By continuing, you agree to WariKan's{'\n'}
            <Text style={{ color: colors.textSecondary, textDecorationLine: 'underline' }}>Terms of Service</Text>
            {'  •  '}
            <Text style={{ color: colors.textSecondary, textDecorationLine: 'underline' }}>Privacy Policy</Text>
          </Text>
        </FadeSlideUp>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  logoWrap: { alignItems: 'center', marginBottom: 20 },
  logoOrb: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2.5,
  },
  kickerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    marginTop: 14,
  },
  center: { textAlign: 'center' },
  segmentWrap: {
    flexDirection: 'row',
    padding: 5,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: radius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  fillChip: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  autoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: 14,
    height: 54,
    gap: 10,
  },
  ccPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 20,
  },
  dividerLine: { flex: 1, height: 1 },
  socialRow: { flexDirection: 'row', gap: 12 },
  socialBtn: {
    flex: 1,
    height: 50,
    borderRadius: radius.full,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  securityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 18,
    padding: 14,
    borderRadius: radius.xl,
    borderWidth: 1,
  },
});
