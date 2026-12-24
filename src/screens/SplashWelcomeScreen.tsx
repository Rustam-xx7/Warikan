import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AmbientFloat, FadeSlideUp, PulseDot } from '../components/animated/MotionPrimitives';
import { ArrowRightIcon, CheckIcon, HomeIcon, ShieldIcon, ZapIcon } from '../components/icons/Icons';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { ClayCard } from '../components/ui/ClayCard';
import { TactileButton } from '../components/ui/TactileButton';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing, typography } from '../theme/tokens';

export function SplashWelcomeScreen() {
  const { navigate } = useApp();
  const { colors, shadows } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 16) + 8,
          paddingBottom: Math.max(insets.bottom, 20) + 16,
          paddingHorizontal: spacing.margin,
        }}>
        {/* Top brand bar */}
        <FadeSlideUp delay={0} style={styles.topBar}>
          <View
            style={[
              styles.brandPill,
              shadows.card,
              { backgroundColor: colors.surfaceCard, borderColor: colors.border },
            ]}>
            <View style={[styles.brandCircle, { backgroundColor: colors.lime }]}>
              <HomeIcon size={16} color={colors.onLime} />
            </View>
            <Text style={[typography.subtitle, { color: colors.textPrimary, fontWeight: '800' }]}>
              WariKan
            </Text>
            <PulseDot size={6} color={colors.lime} />
          </View>
          <Badge label="V2.4 LIVE" tone="mint" leftDot />
        </FadeSlideUp>

        {/* Hero animated showcase */}
        <FadeSlideUp delay={100} style={styles.stageWrap}>
          <View
            style={[
              styles.stageBox,
              {
                backgroundColor: colors.surfaceCard,
                borderColor: colors.border,
              },
            ]}>
            {/* Ambient radial glow */}
            <View
              pointerEvents="none"
              style={[styles.stageGlow, { backgroundColor: colors.limeGlow }]}
            />

            {/* Floating top-left pill */}
            <AmbientFloat amplitude={5} duration={2600} style={styles.floatTopLeft}>
              <View
                style={[
                  styles.floatingPill,
                  shadows.card,
                  { backgroundColor: colors.surfaceHero, borderColor: colors.borderStrong },
                ]}>
                <Text style={[typography.labelMd, { color: '#FFFFFF' }]}>Wi-Fi ₹1,199</Text>
                <View style={[styles.miniDot, { backgroundColor: colors.mint }]} />
              </View>
            </AmbientFloat>

            {/* Floating top-right pill */}
            <AmbientFloat amplitude={6} duration={3100} delay={300} style={styles.floatTopRight}>
              <View
                style={[
                  styles.floatingPill,
                  shadows.card,
                  { backgroundColor: colors.surfaceHero, borderColor: colors.coralBorder },
                ]}>
                <Text style={[typography.labelMd, { color: colors.coral }]}>Blinkit ₹840</Text>
                <View style={[styles.miniDot, { backgroundColor: colors.coral }]} />
              </View>
            </AmbientFloat>

            {/* Tilted hero monthly ledger card */}
            <AmbientFloat amplitude={4} duration={3600} delay={150}>
              <ClayCard
                variant="hero"
                padding={18}
                borderRadius={radius.xl}
                style={styles.ledgerCard}>
                <View style={styles.ledgerTop}>
                  <View style={[styles.rupeeOrb, { backgroundColor: colors.lime }]}>
                    <Text style={{ color: colors.onLime, fontSize: 16, fontWeight: '800' }}>₹</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                      Apt 402 · Green Glen
                    </Text>
                    <Text style={[typography.subtitle, { color: colors.textOnHero, fontWeight: '800' }]}>
                      Monthly Ledger
                    </Text>
                  </View>
                  <View style={[styles.verifiedRing, { borderColor: colors.lime }]}>
                    <CheckIcon size={12} color={colors.lime} />
                  </View>
                </View>

                <View
                  style={[
                    styles.ledgerInner,
                    { backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.08)' },
                  ]}>
                  <View>
                    <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                      You are owed
                    </Text>
                    <Text style={[typography.currencyMd, { color: colors.lime, marginTop: 2 }]}>
                      +₹3,450
                    </Text>
                  </View>
                  <View style={styles.miniAvatars}>
                    <Avatar initials="R" color="#60A5FA" size={26} />
                    <Avatar initials="A" color="#F472B6" size={26} style={{ marginLeft: -8 }} />
                    <Avatar initials="K" color="#BEF226" size={26} style={{ marginLeft: -8 }} />
                  </View>
                </View>

                <View style={styles.ledgerFooter}>
                  <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                    Autocut Algorithm
                  </Text>
                  <Badge label="0 Dues" tone="mint" leftDot />
                </View>
              </ClayCard>
            </AmbientFloat>

            {/* Floating bottom pill */}
            <AmbientFloat amplitude={5} duration={2900} delay={500} style={styles.floatBottom}>
              <View
                style={[
                  styles.floatingPill,
                  shadows.card,
                  { backgroundColor: colors.surfaceHero, borderColor: colors.borderStrong },
                ]}>
                <View style={[styles.miniDot, { backgroundColor: colors.lime }]} />
                <Text style={[typography.labelMd, { color: '#FFFFFF' }]}>Rent: Settled</Text>
                <Text style={[typography.labelSm, { color: colors.textOnHeroSecondary }]}>
                  +4 flatmates
                </Text>
              </View>
            </AmbientFloat>
          </View>
        </FadeSlideUp>

        {/* Copy */}
        <FadeSlideUp delay={200} style={styles.copyBlock}>
          <Text style={[typography.hero, styles.centerText, { color: colors.textPrimary, fontSize: 34, lineHeight: 40 }]}>
            Shared Living,{'\n'}
            <Text style={{ color: colors.mode === 'dark' ? colors.lime : '#4E6700' }}>
              Zero Awkward Math.
            </Text>
          </Text>
          <Text style={[typography.bodyLg, styles.centerText, { color: colors.textSecondary, marginTop: 12 }]}>
            Split rent, grocery hauls, and household bills effortlessly with your flatmates. Settle instantly via UPI.
          </Text>
        </FadeSlideUp>

        {/* Feature pills */}
        <FadeSlideUp delay={280} style={styles.chipsRow}>
          <View style={[styles.featureChip, { backgroundColor: colors.surfaceCard, borderColor: colors.border }]}>
            <ZapIcon size={13} color={colors.lime} />
            <Text style={[typography.labelMd, { color: colors.textPrimary }]}>1-Tap UPI Settle</Text>
          </View>
          <View style={[styles.featureChip, { backgroundColor: colors.surfaceCard, borderColor: colors.border }]}>
            <Text style={[typography.labelMd, { color: colors.mint }]}>⚖</Text>
            <Text style={[typography.labelMd, { color: colors.textPrimary }]}>Debt Minimizer</Text>
          </View>
          <View style={[styles.featureChip, { backgroundColor: colors.surfaceCard, borderColor: colors.border }]}>
            <Text style={[typography.labelMd, { color: colors.lime }]}>🔔</Text>
            <Text style={[typography.labelMd, { color: colors.textPrimary }]}>Gentle Pings</Text>
          </View>
        </FadeSlideUp>

        {/* Info banner */}
        <FadeSlideUp delay={340}>
          <View
            style={[
              styles.infoBanner,
              { backgroundColor: colors.limeSoftBg, borderColor: colors.limeBorder },
            ]}>
            <Text style={[typography.labelMd, styles.centerText, { color: colors.textPrimary, lineHeight: 18 }]}>
              ⚡ Instant 1-tap UPI settlement via GPay, PhonePe & Paytm directly between flatmates.
            </Text>
          </View>
        </FadeSlideUp>

        {/* Primary CTA */}
        <FadeSlideUp delay={400} style={{ marginTop: 22 }}>
          <TactileButton
            label="Get Started"
            pulse
            rightIcon={<ArrowRightIcon size={18} color={colors.onLime} />}
            onPress={() => navigate('LoginSignUp')}
          />

          <View style={styles.loginRow}>
            <Text style={[typography.body, { color: colors.textSecondary }]}>
              Already have an account?{' '}
            </Text>
            <Pressable onPress={() => navigate('LoginSignUp')}>
              <Text style={[typography.labelLg, { color: colors.textPrimary }]}>Log In</Text>
            </Pressable>
          </View>

          <View
            style={[
              styles.trustPill,
              { backgroundColor: colors.surfaceCard, borderColor: colors.border },
            ]}>
            <ShieldIcon size={14} color={colors.mint} />
            <Text style={[typography.labelSm, { color: colors.textSecondary }]}>
              Trusted by <Text style={{ color: colors.textPrimary }}>10,000+</Text> flatmates across India
            </Text>
          </View>
        </FadeSlideUp>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  brandPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 7,
    paddingLeft: 8,
    paddingRight: 14,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  brandCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageWrap: { marginBottom: 22 },
  stageBox: {
    borderRadius: 30,
    borderWidth: 1,
    paddingVertical: 46,
    paddingHorizontal: 18,
    overflow: 'hidden',
    position: 'relative',
  },
  stageGlow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    top: 30,
    alignSelf: 'center',
    opacity: 0.35,
  },
  floatTopLeft: {
    position: 'absolute',
    top: 14,
    left: 14,
    zIndex: 4,
  },
  floatTopRight: {
    position: 'absolute',
    top: 26,
    right: 12,
    zIndex: 4,
  },
  floatBottom: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    zIndex: 4,
  },
  floatingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  miniDot: { width: 6, height: 6, borderRadius: 3 },
  ledgerCard: {
    transform: [{ rotate: '-2.5deg' }],
    marginVertical: 10,
  },
  ledgerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  rupeeOrb: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedRing: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ledgerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    marginBottom: 12,
  },
  miniAvatars: { flexDirection: 'row', alignItems: 'center' },
  ledgerFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  copyBlock: { alignItems: 'center', paddingHorizontal: 4 },
  centerText: { textAlign: 'center' },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 18,
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  infoBanner: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  trustPill: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
  },
});
