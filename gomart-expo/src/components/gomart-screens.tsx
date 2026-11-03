import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Share,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { AssistantTurn } from './app-state';

export type Tab = 'discover' | 'assistant' | 'explore' | 'bag';

const purple = '#8B5CF6';
const ink = '#1B1B1D';
const muted = '#77777B';

const productImage = require('../../assets/sunglasses-card.png');
const alternateProductImage = require('../../assets/sunglasses-black-card.png');
const detailProductImage = require('../../assets/sunglasses-detail-main.png');
const alternateDetailProductImage = require('../../assets/sunglasses-black-detail.png');
const profileImage = require('../../assets/profile-avatar.png');
const echoImage = require('../../assets/echo-avatar.png');
const heroImage = require('../../assets/sunglasses-card.png');

const product = {
  name: 'Premium Sunglasses',
  price: 249,
  compareAt: 350,
  rating: '4.6',
  reviews: '342',
};

export function RouteFrame({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {children}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Header({ onBag, title = 'Discover' }: { onBag?: () => void; title?: string }) {
  return (
    <View style={styles.header}>
      <View style={styles.profileBlock}>
        <Image source={profileImage} style={styles.avatar} />
        <View>
          <Text style={styles.greeting}>Good Morning,</Text>
          <Text style={styles.profileName}>Jhonathon Troot</Text>
        </View>
      </View>
      {onBag ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open shopping bag"
          onPress={onBag}
          style={styles.headerIcon}
        >
          <Ionicons name="bag-outline" size={22} color={ink} />
        </Pressable>
      ) : (
        <Text style={styles.headerTitle}>{title}</Text>
      )}
    </View>
  );
}

export function DiscoverScreen({
  onAsk,
  onOpenBag,
}: {
  onAsk: (value: string) => void;
  onOpenBag: () => void;
}) {
  const [askValue, setAskValue] = useState('');

  const submitQuestion = () => {
    if (!askValue.trim()) return;
    onAsk(askValue);
    setAskValue('');
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
      <Header onBag={onOpenBag} />
      <View style={styles.divider} />
      <View style={styles.discoverIntro}>
        <Text style={styles.displayTitle}>Need anything?</Text>
        <Text style={styles.introCopy}>
          Our smart AI assistant helps you find exactly what{`\n`}you need—faster and easier than ever.
        </Text>
      </View>
      <AskBar value={askValue} onChangeText={setAskValue} onSubmit={submitQuestion} />
      <QuickChips onSelect={setAskValue} />
    </ScrollView>
  );
}

function AskBar({
  value,
  onChangeText,
  onSubmit,
}: {
  value: string;
  onChangeText: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <View style={styles.askBar}>
      <View style={styles.askLeading}>
        <Ionicons name="sparkles-outline" size={22} color="#5D5D61" />
        <TextInput
          accessibilityLabel="Ask the AI shopping assistant"
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          placeholder="Ask Anything..."
          placeholderTextColor="#77777B"
          returnKeyType="send"
          style={styles.askInput}
        />
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Send question to Echo"
        accessibilityState={{ disabled: !value.trim() }}
        disabled={!value.trim()}
        onPress={onSubmit}
        style={[styles.voiceButton, !value.trim() && styles.sendButtonDisabled]}
      >
        <Ionicons name="arrow-up" size={22} color="#FFF" />
      </Pressable>
    </View>
  );
}

function QuickChips({ onSelect }: { onSelect: (value: string) => void }) {
  const chips = [
    ['gift-outline', "Best mother's day gift"],
    ['bulb-outline', 'Independent Day'],
    ['basketball-outline', 'Sports'],
  ] as const;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRail}>
      {chips.map(([icon, label]) => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Ask about ${label}`}
          key={label}
          onPress={() => onSelect(label)}
          style={styles.quickChip}
        >
          <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={16} color="#4A4A4D" />
          <Text style={styles.quickChipText}>{label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

function ProductCard({ width, height = width * 0.84, alternate = false }: { width: number; height?: number; alternate?: boolean }) {
  useEffect(() => {
    if (Platform.OS === 'web') return;
    const source = Image.resolveAssetSource(alternate ? alternateDetailProductImage : detailProductImage);
    if (source?.uri) Image.prefetch(source.uri).catch(() => false);
  }, [alternate]);

  return (
    <Link href={{ pathname: '/product/[id]', params: { id: '1', variant: alternate ? 'black' : 'premium' } }} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Open ${alternate ? 'Classic Black Sunglasses' : 'Premium Sunglasses'} product details`}
        style={({ pressed }) => [styles.productCardPressable, { width, height }, pressed && styles.pressed]}
      >
        <View style={[styles.productCard, { width, height }]}>
          <Link.AppleZoom>
            <Image
              source={alternate ? alternateProductImage : productImage}
              style={StyleSheet.flatten([styles.productImage, { width, height }])}
              resizeMode="cover"
            />
          </Link.AppleZoom>
          <View style={styles.cardShade} />
          <View style={styles.discountPill}><Text style={styles.discountText}>{alternate ? '30%' : '40%'}</Text></View>
          <View style={styles.productCardCopy}>
            <Text style={styles.cardProductName}>{alternate ? 'Classic Black Sunglasses' : 'Premium Sunglasses'}</Text>
            <View style={styles.cardPriceRow}>
              <Text style={styles.cardPrice}>{alternate ? '$34.99' : '$29.99'}</Text>
              <Text style={styles.cardCompare}>{alternate ? '$49.99' : '$199'}</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}

function ProductSkeletonRail({ width }: { width: number }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chatProductRail}>
      {[0, 1].map((item) => <ProductSkeleton key={item} width={width * 0.48} height={width * 0.46} />)}
    </ScrollView>
  );
}

function ProductSkeleton({ width, height }: { width: number; height: number }) {
  const [opacity] = useState(() => new Animated.Value(0.42));
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduceMotion(enabled);
    }).catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const animation = Animated.loop(Animated.sequence([
      Animated.timing(opacity, { toValue: 0.78, duration: 520, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 0.42, duration: 520, useNativeDriver: true }),
    ]));
    animation.start();
    return () => animation.stop();
  }, [opacity, reduceMotion]);

  return (
    <View style={[styles.productSkeleton, { width, height }]}>
      <Animated.View style={[styles.skeletonDiscount, { opacity }]} />
      <Animated.View style={[styles.skeletonTitle, { opacity }]} />
      <Animated.View style={[styles.skeletonPrice, { opacity }]} />
    </View>
  );
}

export function AssistantScreen({
  width,
  query,
  turns,
  setQuery,
  onSend,
  onStop,
  isGenerating,
  isFocused,
  keyboardVisible,
  onBack,
  onOpenBag,
}: {
  width: number;
  query: string;
  turns: AssistantTurn[];
  setQuery: (value: string) => void;
  onSend: (value: string) => void;
  onStop: () => void;
  isGenerating: boolean;
  isFocused: boolean;
  keyboardVisible: boolean;
  onBack: () => void;
  onOpenBag: () => void;
}) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const nearBottom = useRef(true);
  const scrollStateKey = turns.map((turn) => `${turn.id}:${turn.status}:${turn.products}:${turn.followup ? 'followup' : 'none'}`).join('|');

  useEffect(() => {
    if (!nearBottom.current) return;
    const frame = requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
    return () => cancelAnimationFrame(frame);
  }, [scrollStateKey]);

  return (
    <View style={styles.flex}>
      <View style={styles.chatHeaderWrap}>
        <View style={styles.chatHeader}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack} style={styles.chatBackButton}>
            <Ionicons name="arrow-back" size={21} color={ink} />
          </Pressable>
          <Text style={styles.chatHeaderTitle}>AI Assistant</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Open shopping bag" onPress={onOpenBag} style={styles.headerIcon}>
            <Ionicons name="bag-outline" size={21} color={ink} />
          </Pressable>
        </View>
        <View style={styles.divider} />
      </View>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
        onScroll={(event) => {
          const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
          nearBottom.current = contentSize.height - contentOffset.y - layoutMeasurement.height < 88;
        }}
      >
        {turns.length === 0 && (
          <View style={styles.chatMessageRow}>
            <Image source={echoImage} style={styles.echoAvatar} />
            <View style={[styles.assistantBubble, { maxWidth: width > 400 ? '77%' : '84%' }]}>
              <Text style={styles.bubbleText}>{"Hi! I'm Echo, your shopping assistant. How can I help you today?"}</Text>
            </View>
          </View>
        )}
        {turns.map((turn) => (
          <View key={turn.id}>
            <View style={styles.userBubbleWrap}><Text style={styles.userBubbleText}>{turn.prompt}</Text></View>
            {turn.status === 'thinking' ? (
              <ThinkingBubble active={isFocused} />
            ) : (
              <ChatMessageIn>
                <Image source={echoImage} style={styles.echoAvatar} />
                <View style={[styles.assistantBubble, { maxWidth: width > 400 ? '77%' : '84%' }]}>
                  <Text style={styles.bubbleText}>{turn.response}{turn.status === 'stopped' ? `${turn.response ? ' ' : ''}Response stopped.` : ''}</Text>
                </View>
              </ChatMessageIn>
            )}
            {turn.products === 'loading' && <ProductSkeletonRail width={width} />}
            {turn.products === 'ready' && (
              <ChatProductIn>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chatProductRail}>
                  <ProductCard width={width * 0.48} height={width * 0.46} />
                  <ProductCard width={width * 0.48} height={width * 0.46} alternate />
                </ScrollView>
              </ChatProductIn>
            )}
            {turn.status === 'followup-thinking' && <ThinkingBubble active={isFocused} />}
            {turn.followup && (
              <ChatMessageIn>
                <Image source={echoImage} style={styles.echoAvatar} />
                <View style={[styles.assistantBubble, { maxWidth: width > 400 ? '77%' : '84%' }]}>
                  <Text style={styles.bubbleText}>{turn.followup}</Text>
                </View>
              </ChatMessageIn>
            )}
          </View>
        ))}
      </ScrollView>
      <View style={[styles.chatComposerWrap, { bottom: keyboardVisible ? 10 : 12 }]}>
        <View style={styles.chatComposer}>
          <Pressable accessibilityRole="button" accessibilityLabel="Add a photo" onPress={() => Alert.alert('Add a photo', 'Photo search will be available soon.')} style={styles.composerIcon}><Ionicons name="camera-outline" size={22} color="#56565A" /></Pressable>
          <TextInput
            accessibilityLabel="Message Echo"
            value={query}
            onChangeText={setQuery}
            placeholder="Ask Anything..."
            placeholderTextColor="#929297"
            style={styles.composerInput}
            onSubmitEditing={() => onSend(query)}
            returnKeyType="send"
          />
          <Pressable accessibilityRole="button" accessibilityLabel={isGenerating ? 'Stop response' : 'Send message'} onPress={isGenerating ? onStop : () => onSend(query)} style={styles.sendButton}>
            <Ionicons name={isGenerating ? 'stop' : 'arrow-up'} size={19} color="#FFF" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function ChatMessageIn({ children }: { children: ReactNode }) {
  const [opacity] = useState(() => new Animated.Value(0));
  const [translateY] = useState(() => new Animated.Value(8));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 220, useNativeDriver: true }),
    ]).start();
  }, [opacity, translateY]);

  return <Animated.View style={[styles.chatMessageRow, { opacity, transform: [{ translateY }] }]}>{children}</Animated.View>;
}

function ChatProductIn({ children }: { children: ReactNode }) {
  const [opacity] = useState(() => new Animated.Value(0));
  const [translateX] = useState(() => new Animated.Value(18));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 280, useNativeDriver: true }),
      Animated.spring(translateX, { toValue: 0, tension: 70, friction: 9, useNativeDriver: true }),
    ]).start();
  }, [opacity, translateX]);

  return <Animated.View style={{ opacity, transform: [{ translateX }] }}>{children}</Animated.View>;
}

function ThinkingBubble({ active }: { active: boolean }) {
  const [dots] = useState(() => [new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)]);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduceMotion(enabled);
    }).catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (!active || reduceMotion) return;
    const loops = dots.map((dot, index) => {
      const loop = Animated.loop(Animated.sequence([
        Animated.delay(index * 120),
        Animated.timing(dot, { toValue: 1, duration: 320, useNativeDriver: true }),
        Animated.timing(dot, { toValue: 0, duration: 320, useNativeDriver: true }),
      ]));
      loop.start();
      return loop;
    });
    return () => loops.forEach((loop) => loop.stop());
  }, [active, dots, reduceMotion]);

  return (
    <View style={styles.chatMessageRow}>
      <Image source={echoImage} style={styles.echoAvatar} />
      <View style={[styles.assistantBubble, styles.thinkingBubble]} accessibilityLiveRegion="polite">
        <Text style={styles.thinkingLabel}>Echo is thinking</Text>
        <View style={styles.thinkingDots}>
          {dots.map((dot, index) => (
            <Animated.View key={index} style={[styles.thinkingDot, {
              opacity: reduceMotion ? 1 : dot.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }),
              transform: [{ scale: reduceMotion ? 1 : dot.interpolate({ inputRange: [0, 1], outputRange: [0.82, 1.15] }) }],
            }]} />
          ))}
        </View>
      </View>
    </View>
  );
}

export function DetailScreen({
  quantity,
  total,
  productVariant,
  onBack,
  onAdd,
  onBuy,
  onQuantityChange,
}: {
  quantity: number;
  total: number;
  productVariant: 'premium' | 'black';
  onBack: () => void;
  onAdd: () => void;
  onBuy: () => void;
  onQuantityChange: (value: number) => void;
}) {
  const isClassicBlack = productVariant === 'black';
  const [favorite, setFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState(isClassicBlack ? alternateDetailProductImage : detailProductImage);
  const [added, setAdded] = useState(false);
  const thumbnails = isClassicBlack
    ? [alternateDetailProductImage, alternateProductImage, detailProductImage]
    : [detailProductImage, productImage, alternateProductImage];
  const detailName = isClassicBlack ? 'Classic Black Sunglasses' : product.name;
  const detailPrice = isClassicBlack ? 34.99 : product.price;
  const compareAt = isClassicBlack ? 49.99 : product.compareAt;
  const productImageAction = (source: number) => setSelectedImage(source);

  return (
    <View style={styles.flex}>
      <ScrollView contentContainerStyle={styles.detailScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.detailHeader}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack} style={styles.roundIcon}><Ionicons name="arrow-back" size={21} color={ink} /></Pressable>
          <Text style={styles.detailTitle}>Product Details</Text>
          <View style={styles.detailActions}>
            <Pressable accessibilityRole="button" accessibilityLabel={favorite ? 'Remove product from favorites' : 'Favorite product'} onPress={() => setFavorite((current) => !current)} style={styles.roundIcon}><Ionicons name={favorite ? 'heart' : 'heart-outline'} size={20} color={favorite ? purple : ink} /></Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Share product" onPress={() => Share.share({ message: `Check out ${detailName} on GOMART.` })} style={styles.roundIcon}><Ionicons name="share-outline" size={20} color={ink} /></Pressable>
          </View>
        </View>
        <View style={styles.detailHero}>
          <Link.AppleZoomTarget>
            <Image source={selectedImage} style={styles.detailImage} resizeMode="cover" />
          </Link.AppleZoomTarget>
          <View style={styles.detailDots} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {thumbnails.map((source, index) => <View key={index} style={[styles.dot, selectedImage === source && styles.activeDot]} />)}
          </View>
          <View style={styles.thumbRail}>
            {thumbnails.map((source, index) => (
              <Pressable key={index} accessibilityRole="button" accessibilityLabel={`Show product image ${index + 1}`} onPress={() => productImageAction(source)} style={[styles.thumb, selectedImage === source && styles.thumbSelected]}>
                <Image source={source} style={styles.thumbImage} resizeMode="cover" />
              </Pressable>
            ))}
          </View>
        </View>
        <View style={styles.detailBody}>
          <View style={styles.productInfoRow}>
            <View style={styles.productInfoMain}>
              <Text style={styles.detailProductName}>{detailName}</Text>
              <View style={styles.ratingRow}><Text style={styles.star}>★</Text><Text style={styles.rating}>{product.rating} ({product.reviews})</Text></View>
              <View style={styles.priceAndAddRow}>
                <View style={styles.detailPriceRow}><Text style={styles.currency}>$</Text><Text style={styles.detailPrice}>{detailPrice.toFixed(2)}</Text><Text style={styles.detailCompare}>${compareAt.toFixed(2)}</Text></View>
                <Pressable accessibilityRole="button" accessibilityLabel={`Add ${detailName} to cart`} onPress={() => { onAdd(); setAdded(true); }} style={styles.addCartButton}><Text style={styles.addCartText}>{added ? 'Added' : 'Add to Cart'}</Text></Pressable>
              </View>
            </View>
            <View style={styles.quantityControl}>
              <Pressable accessibilityRole="button" accessibilityLabel="Increase quantity" onPress={() => onQuantityChange(quantity + 1)} style={[styles.quantityButton, styles.quantityButtonActive]}><Ionicons name="add" size={19} color="#FFF" /></Pressable>
              <Text style={styles.quantityText}>{String(quantity).padStart(2, '0')}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel="Decrease quantity" onPress={() => onQuantityChange(Math.max(1, quantity - 1))} style={styles.quantityButton}><Ionicons name="remove" size={19} color="#7A7A7E" /></Pressable>
            </View>
          </View>
          <View style={styles.detailRule} />
          <Text style={styles.detailSectionTitle}>About</Text>
          <Text style={styles.detailCopy}>Premium sunglasses combine high-end materials, stylish design, and advanced lens technology to deliver superior eye protection and comfort.</Text>
          <Text style={styles.detailSectionTitle}>Key Features</Text>
          <View style={styles.featureGrid}><Feature label="UV Protection (UV400+)" /><Feature label="Optical Clarity" /><Feature label="Lightweight Frame" /><Feature label="Polarized Lenses" /></View>
        </View>
      </ScrollView>
      <Pressable accessibilityRole="button" accessibilityLabel="Buy now" onPress={onBuy} style={styles.buyBar}><Text style={styles.buyNow}>Buy Now</Text><Text style={styles.buyTotal}><Text style={styles.buyCurrency}>$</Text>{total.toFixed(2)}</Text><View style={styles.buyArrow}><Ionicons name="arrow-forward" size={21} color="#FFF" /></View></Pressable>
    </View>
  );
}

function Feature({ label }: { label: string }) {
  return <View style={styles.feature}><Ionicons name="checkmark-circle-outline" size={17} color="#B9B9BC" /><Text style={styles.featureText}>{label}</Text></View>;
}

export function ExploreScreen({ width }: { width: number }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMore, setShowMore] = useState(false);
  const categories = ['All', 'Tech', 'Fashion', 'Beauty'];
  const hasResult = (!searchQuery.trim() || 'premium sunglasses'.includes(searchQuery.trim().toLowerCase())) && (activeCategory === 'All' || activeCategory === 'Fashion');

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.exploreHeader}><Text style={styles.exploreTitle}>Explore</Text><Pressable accessibilityRole="button" accessibilityLabel={searchOpen ? 'Close search' : 'Search products'} onPress={() => setSearchOpen((current) => !current)} style={styles.headerIcon}><Ionicons name={searchOpen ? 'close' : 'search-outline'} size={22} color={ink} /></Pressable></View>
      {searchOpen && <View style={styles.exploreSearch}><Ionicons name="search-outline" size={18} color={muted} /><TextInput value={searchQuery} onChangeText={setSearchQuery} placeholder="Search products" placeholderTextColor="#929297" style={styles.exploreSearchInput} autoFocus /></View>}
      <View style={styles.exploreHeroFrame}>
        <Image source={heroImage} style={styles.exploreHero} resizeMode="cover" />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroEyebrow}>24 products</Text>
          <Text style={styles.heroTitle}>Top Picks on Reddit</Text>
          <Text style={styles.heroSubtitle}>Most loved products by Reddit community</Text>
        </View>
      </View>
      <View style={styles.categoryRow}>{categories.map((item) => <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: activeCategory === item }} onPress={() => setActiveCategory(item)} style={[styles.categoryPill, activeCategory === item && styles.categoryActive]}><Text style={[styles.categoryText, activeCategory === item && styles.categoryActiveText]}>{item}</Text></Pressable>)}</View>
      <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Trending now</Text><Pressable accessibilityRole="button" accessibilityLabel={showMore ? 'Show fewer products' : 'See more products'} onPress={() => setShowMore((current) => !current)}><Text style={styles.seeMore}>{showMore ? 'See less' : 'See more'}</Text></Pressable></View>
      {hasResult ? (
        <>
          <ProductCard width={width - 48} />
          {showMore && (
            <View style={{ marginTop: 14 }}>
              <ProductCard width={width - 48} alternate />
            </View>
          )}
        </>
      ) : (
        <View style={styles.noResults}>
          <Text style={styles.noResultsTitle}>No products found</Text>
          <Text style={styles.noResultsCopy}>Try another category or search term.</Text>
        </View>
      )}
      <View style={styles.bottomSpace} />
    </ScrollView>
  );
}

export function BagScreen({ count, total, onBack, onCountChange }: { count: number; total: number; onBack: () => void; onCountChange: (quantity: number) => void }) {
  const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null);

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.bagHeader}><Pressable accessibilityLabel="Go back" onPress={onBack} style={styles.roundIcon}><Ionicons name="arrow-back" size={21} color={ink} /></Pressable><Text style={styles.detailTitle}>Your Bag</Text><View style={styles.roundIcon}><Text style={styles.bagCount}>{count}</Text></View></View>
      {count === 0 ? <View style={styles.emptyBag}><Ionicons name="bag-handle-outline" size={42} color="#B9B9BC" /><Text style={styles.emptyBagTitle}>Your bag is waiting</Text><Text style={styles.emptyBagCopy}>Add a product to see it here.</Text></View> : <>
        <View style={styles.bagItem}><Image source={productImage} style={styles.bagImage} resizeMode="cover" /><View style={styles.bagItemCopy}><Text style={styles.bagItemName}>{product.name}</Text><Text style={styles.bagItemMeta}>Blue / UV400 lens</Text><Text style={styles.bagItemPrice}>${product.price.toFixed(2)}</Text></View><View style={styles.bagQty}><Pressable accessibilityRole="button" accessibilityLabel="Increase bag quantity" onPress={() => onCountChange(count + 1)}><Ionicons name="add" size={17} color={ink} /></Pressable><Text style={styles.bagQtyText}>{String(count).padStart(2, '0')}</Text><Pressable accessibilityRole="button" accessibilityLabel="Decrease bag quantity" onPress={() => onCountChange(count - 1)}><Ionicons name="remove" size={17} color={muted} /></Pressable></View></View>
        <View style={styles.summary}><Text style={styles.summaryTitle}>Order summary</Text><View style={styles.summaryLine}><Text style={styles.summaryLabel}>Subtotal</Text><Text style={styles.summaryValue}>${total.toFixed(2)}</Text></View><View style={styles.summaryLine}><Text style={styles.summaryLabel}>Shipping</Text><Text style={styles.summaryValue}>Free</Text></View><View style={styles.summaryRule} /><View style={styles.summaryLine}><Text style={styles.summaryTotalLabel}>Total</Text><Text style={styles.summaryTotal}>${total.toFixed(2)}</Text></View></View>
        <Pressable accessibilityRole="button" accessibilityLabel="Checkout" onPress={() => setCheckoutMessage('Payment is unavailable right now. Your bag is saved.')} style={styles.checkoutButton}><Text style={styles.checkoutText}>Checkout</Text><Ionicons name="arrow-forward" size={20} color="#FFF" /></Pressable>
        {checkoutMessage && <Text style={styles.checkoutMessage}>{checkoutMessage}</Text>}
      </>}
      <View style={styles.bottomSpace} />
    </ScrollView>
  );
}

export function BottomNav({ active, count, bottomInset = 0, onChange }: { active: Tab; count: number; bottomInset?: number; onChange: (next: Tab) => void }) {
  const items: [Tab, keyof typeof Ionicons.glyphMap, string][] = [
    ['discover', 'search', 'Discover'],
    ['assistant', 'compass-outline', 'Assistant'],
    ['explore', 'planet-outline', 'Explore'],
    ['bag', 'bag-handle-outline', 'Bag'],
  ];
  return (
    <View style={[styles.bottomNav, { bottom: Math.max(10, bottomInset + 6) }]}>
      {items.map(([key, icon, label]) => {
        const selected = active === key;
        return <Pressable key={key} accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{ selected }} onPress={() => onChange(key)} style={[styles.navItem, selected && styles.navItemActive]}>
          <Ionicons name={icon} size={22} color={selected ? ink : '#FFF'} />
          {key === 'bag' && count > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{count}</Text></View>}
        </Pressable>;
      })}
    </View>
  );
}

export const styles = StyleSheet.create({
  flex: { flex: 1 },
  loading: { flex: 1, backgroundColor: '#FBFBFA' },
  safe: { flex: 1, backgroundColor: '#FBFBFA' },
  scrollContent: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 120 },
  header: { minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  profileBlock: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  greeting: { color: '#909093', fontFamily: 'Inter', fontSize: 12, lineHeight: 16 },
  profileName: { color: ink, fontFamily: 'InterSemiBold', fontSize: 15, lineHeight: 20 },
  headerIcon: { width: 46, height: 46, borderRadius: 23, borderWidth: 1, borderColor: '#E7E7E5', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF' },
  headerTitle: { fontFamily: 'InterSemiBold', fontSize: 18, color: ink },
  divider: { height: 1, backgroundColor: '#E5E5E3', marginTop: 11, marginBottom: 25 },
  discoverIntro: { alignItems: 'center', marginTop: 171, marginBottom: 41 },
  displayTitle: { fontFamily: 'InterSemiBold', fontSize: 34, lineHeight: 40, color: ink, letterSpacing: -1.1 },
  introCopy: { marginTop: 12, textAlign: 'center', color: '#4D4D50', fontFamily: 'Inter', fontSize: 15, lineHeight: 23 },
  askBar: { height: 68, backgroundColor: '#FFF', borderRadius: 34, paddingLeft: 20, paddingRight: 7, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 18, shadowOffset: { width: 0, height: 9 }, elevation: 3 },
  askLeading: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 12 },
  askInput: { flex: 1, minWidth: 0, height: 54, fontFamily: 'InterMedium', fontSize: 15, color: '#333337', paddingVertical: 0 },
  voiceButton: { width: 54, height: 54, borderRadius: 27, backgroundColor: purple, alignItems: 'center', justifyContent: 'center' },
  sendButtonDisabled: { opacity: 0.55 },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  chipRail: { paddingTop: 16, paddingBottom: 29, gap: 6 },
  quickChip: { backgroundColor: '#F0F0EF', minHeight: 40, borderRadius: 20, paddingHorizontal: 9, flexDirection: 'row', alignItems: 'center', gap: 5 },
  quickChipText: { fontFamily: 'InterMedium', fontSize: 11.5, color: '#3E3E41' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  sectionTitle: { fontFamily: 'InterSemiBold', fontSize: 20, color: ink, letterSpacing: -0.4 },
  seeMore: { fontFamily: 'InterSemiBold', fontSize: 13, color: purple },
  productRail: { gap: 12, paddingBottom: 28 },
  productCardPressable: { flexShrink: 0 },
  productCard: { borderRadius: 22, overflow: 'hidden', backgroundColor: '#A8B5B7', position: 'relative' },
  productImage: {},
  cardShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.09)' },
  discountPill: { position: 'absolute', top: 14, left: 14, backgroundColor: '#FFF', borderRadius: 18, paddingHorizontal: 12, paddingVertical: 8 },
  discountText: { color: ink, fontFamily: 'InterSemiBold', fontSize: 13 },
  productCardCopy: { position: 'absolute', left: 14, right: 14, bottom: 12 },
  cardProductName: { color: '#FFF', fontFamily: 'InterSemiBold', fontSize: 15 },
  cardPriceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 7 },
  cardPrice: { color: '#FFF', fontFamily: 'InterSemiBold', fontSize: 16 },
  cardCompare: { color: 'rgba(255,255,255,0.7)', fontFamily: 'Inter', fontSize: 12, textDecorationLine: 'line-through' },
  cardRating: { marginLeft: 'auto', color: '#FFC33D', fontFamily: 'InterSemiBold', fontSize: 12 },
  bottomSpace: { height: 30 },
  bottomNav: { position: 'absolute', left: 24, right: 24, bottom: 10, height: 64, backgroundColor: '#202022', borderRadius: 32, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingHorizontal: 5, shadowColor: '#000', shadowOpacity: 0.24, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
  navItem: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  navItemActive: { backgroundColor: '#FFF' },
  badge: { position: 'absolute', right: 1, top: 1, backgroundColor: purple, minWidth: 17, height: 17, borderRadius: 9, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#202022' },
  badgeText: { color: '#FFF', fontFamily: 'InterBold', fontSize: 9 },
  chatContent: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 180 },
  chatHeaderWrap: { paddingHorizontal: 16, paddingTop: 4, backgroundColor: '#FBFBFA' },
  chatHeader: { height: 54, flexDirection: 'row', alignItems: 'center', gap: 12 },
  chatBackButton: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  chatHeaderTitle: { flex: 1, fontFamily: 'InterSemiBold', fontSize: 17, color: ink },
  chatMessageRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, marginBottom: 18 },
  thinkingBubble: { backgroundColor: '#F1F1F0', minWidth: 150, flexDirection: 'row', alignItems: 'center', gap: 10 },
  thinkingLabel: { color: '#68686C', fontFamily: 'InterMedium', fontSize: 12 },
  thinkingDots: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  thinkingDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: purple },
  echoAvatar: { width: 34, height: 34, borderRadius: 17, marginTop: 3 },
  assistantBubble: { maxWidth: '88%', backgroundColor: '#FFF', borderRadius: 15, borderTopLeftRadius: 5, paddingHorizontal: 15, paddingVertical: 13 },
  bubbleText: { color: ink, fontFamily: 'Inter', fontSize: 13.5, lineHeight: 20 },
  userBubbleWrap: { alignSelf: 'flex-end', backgroundColor: purple, borderRadius: 15, borderTopRightRadius: 5, paddingHorizontal: 12, paddingVertical: 13, marginBottom: 18, maxWidth: '82%' },
  userBubbleText: { color: '#FFF', fontFamily: 'InterMedium', fontSize: 12.5, lineHeight: 20 },
  chatProductRail: { gap: 10, paddingLeft: 46, paddingBottom: 22 },
  productSkeleton: { borderRadius: 22, overflow: 'hidden', backgroundColor: '#ECECEB', position: 'relative' },
  skeletonDiscount: { position: 'absolute', left: 12, top: 12, width: 42, height: 24, borderRadius: 12, backgroundColor: '#FFF' },
  skeletonTitle: { position: 'absolute', left: 13, bottom: 39, width: '66%', height: 13, borderRadius: 7, backgroundColor: '#D9D9D8' },
  skeletonPrice: { position: 'absolute', left: 13, bottom: 17, width: '43%', height: 12, borderRadius: 6, backgroundColor: '#D9D9D8' },
  chatEmptyHint: { alignItems: 'center', marginTop: 130 },
  chatEmptyText: { color: '#9A9A9E', fontFamily: 'Inter', fontSize: 14 },
  chatComposerWrap: { position: 'absolute', left: 24, right: 24, bottom: 12 },
  chatComposer: { minHeight: 62, borderRadius: 31, backgroundColor: '#FFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, shadowColor: '#000', shadowOpacity: 0.09, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 4 },
  composerIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  composerInput: { flex: 1, fontFamily: 'Inter', color: ink, fontSize: 14, paddingHorizontal: 4 },
  sendButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: purple, alignItems: 'center', justifyContent: 'center' },
  detailScroll: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 142 },
  detailHeader: { height: 62, flexDirection: 'row', alignItems: 'center', gap: 14 },
  detailTitle: { fontFamily: 'InterSemiBold', color: ink, fontSize: 19, flex: 1 },
  detailActions: { flexDirection: 'row', gap: 8 },
  roundIcon: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: '#E6E6E4', backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  detailHero: { height: 276, borderRadius: 25, overflow: 'hidden', position: 'relative', marginTop: 12, backgroundColor: '#CED8D8' },
  detailImage: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  detailDots: { position: 'absolute', left: 14, bottom: 14, height: 20, borderRadius: 11, backgroundColor: '#FFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 7, gap: 7 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#CACACE' },
  activeDot: { backgroundColor: purple },
  thumbRail: { position: 'absolute', right: 9, top: 100, gap: 7 },
  thumb: { width: 47, height: 57, borderRadius: 13, borderWidth: 1, borderColor: '#FFF' },
  thumbSelected: { borderWidth: 2, borderColor: purple },
  thumbImage: { width: '100%', height: '100%', borderRadius: 11 },
  thumbTint: { opacity: 0.78 },
  thumbWarm: { opacity: 0.58 },
  detailBody: { paddingTop: 22 },
  productInfoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  productInfoMain: { flex: 1, minWidth: 0 },
  detailProductName: { fontFamily: 'InterSemiBold', fontSize: 27, color: ink, letterSpacing: -0.8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 9, gap: 6 },
  star: { color: '#FFA51B', fontSize: 22 },
  rating: { fontFamily: 'InterMedium', color: '#3A3A3D', fontSize: 15 },
  priceAndAddRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 24 },
  detailPriceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 2 },
  currency: { color: purple, fontFamily: 'InterSemiBold', fontSize: 24 },
  detailPrice: { color: ink, fontFamily: 'InterSemiBold', fontSize: 29, letterSpacing: -0.8 },
  detailCompare: { color: '#6E6E72', fontFamily: 'Inter', fontSize: 14, textDecorationLine: 'line-through', marginLeft: 10 },
  quantityControl: { width: 60, borderRadius: 30, backgroundColor: '#FFF', alignItems: 'center', paddingVertical: 8, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 13, shadowOffset: { width: 0, height: 5 }, elevation: 2 },
  quantityButton: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#ECECEA' },
  quantityButtonActive: { backgroundColor: purple, borderColor: purple },
  quantityText: { fontFamily: 'InterSemiBold', color: ink, fontSize: 16, marginVertical: 6 },
  addCartButton: { flexShrink: 0, borderWidth: 1, borderColor: '#E7E7E4', borderRadius: 22, paddingHorizontal: 13, paddingVertical: 11 },
  addCartText: { fontFamily: 'InterMedium', color: ink, fontSize: 13 },
  detailRule: { height: 1, backgroundColor: '#E8E8E6', marginTop: 26, marginBottom: 22 },
  detailSectionTitle: { fontFamily: 'InterSemiBold', color: ink, fontSize: 16, marginBottom: 8, marginTop: 3 },
  detailCopy: { color: '#5E5E62', fontFamily: 'Inter', fontSize: 14, lineHeight: 21, marginBottom: 20 },
  featureGrid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12, columnGap: 10 },
  feature: { width: '47%', flexDirection: 'row', alignItems: 'center', gap: 6 },
  featureText: { color: '#B1B1B4', fontFamily: 'Inter', fontSize: 12 },
  buyBar: { position: 'absolute', left: 24, right: 24, bottom: 10, height: 68, borderRadius: 34, backgroundColor: '#202022', flexDirection: 'row', alignItems: 'center', paddingLeft: 24, paddingRight: 8, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 7 },
  buyNow: { color: '#FFF', fontFamily: 'InterSemiBold', fontSize: 15 },
  buyTotal: { color: '#FFF', fontFamily: 'InterSemiBold', fontSize: 15, marginLeft: 'auto', marginRight: 15 },
  buyCurrency: { color: purple },
  buyArrow: { width: 52, height: 52, borderRadius: 26, backgroundColor: purple, alignItems: 'center', justifyContent: 'center' },
  exploreHeader: { minHeight: 62, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  exploreSearch: { height: 50, borderRadius: 25, backgroundColor: '#FFF', flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 16, marginBottom: 14 },
  exploreSearchInput: { flex: 1, minWidth: 0, fontFamily: 'Inter', color: ink, fontSize: 14 },
  exploreTitle: { fontFamily: 'InterSemiBold', color: ink, fontSize: 30, letterSpacing: -0.8 },
  exploreHeroFrame: { height: 196, width: '100%', borderRadius: 23, overflow: 'hidden', position: 'relative', backgroundColor: '#9DA7A8' },
  exploreHero: { height: '100%', width: '100%' },
  heroOverlay: { position: 'absolute', left: 18, right: 18, bottom: 12 },
  heroEyebrow: { alignSelf: 'flex-start', color: ink, backgroundColor: '#FFF', borderRadius: 18, paddingHorizontal: 12, paddingVertical: 7, fontFamily: 'InterSemiBold', fontSize: 12 },
  heroTitle: { color: '#FFF', fontFamily: 'InterSemiBold', fontSize: 21, marginTop: 27 },
  heroSubtitle: { color: 'rgba(255,255,255,0.8)', fontFamily: 'Inter', fontSize: 12, marginTop: 3 },
  categoryRow: { flexDirection: 'row', gap: 8, marginVertical: 18 },
  categoryPill: { backgroundColor: '#F0F0EF', borderRadius: 19, paddingHorizontal: 16, paddingVertical: 10 },
  categoryActive: { backgroundColor: purple },
  categoryText: { color: '#4E4E52', fontFamily: 'InterMedium', fontSize: 13 },
  categoryActiveText: { color: '#FFF' },
  noResults: { minHeight: 180, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F3F3F2', borderRadius: 22 },
  noResultsTitle: { fontFamily: 'InterSemiBold', color: ink, fontSize: 16 },
  noResultsCopy: { fontFamily: 'Inter', color: muted, fontSize: 13, marginTop: 7 },
  bagHeader: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 14 },
  bagCount: { fontFamily: 'InterSemiBold', fontSize: 14, color: ink },
  emptyBag: { alignItems: 'center', paddingTop: 185 },
  emptyBagTitle: { fontFamily: 'InterSemiBold', color: ink, fontSize: 19, marginTop: 20 },
  emptyBagCopy: { fontFamily: 'Inter', color: muted, fontSize: 14, marginTop: 8 },
  bagItem: { backgroundColor: '#FFF', borderRadius: 22, padding: 12, flexDirection: 'row', alignItems: 'center', marginTop: 18 },
  bagImage: { width: 100, height: 100, borderRadius: 15 },
  bagItemCopy: { flex: 1, paddingHorizontal: 13 },
  bagItemName: { fontFamily: 'InterSemiBold', color: ink, fontSize: 15 },
  bagItemMeta: { fontFamily: 'Inter', color: muted, fontSize: 12, marginTop: 7 },
  bagItemPrice: { fontFamily: 'InterSemiBold', color: purple, fontSize: 16, marginTop: 12 },
  bagQty: { width: 40, minHeight: 78, borderRadius: 20, backgroundColor: '#F2F2F1', alignItems: 'center', justifyContent: 'space-evenly' },
  bagQtyText: { fontFamily: 'InterSemiBold', color: ink, fontSize: 13 },
  summary: { backgroundColor: '#FFF', borderRadius: 22, padding: 20, marginTop: 18 },
  summaryTitle: { fontFamily: 'InterSemiBold', color: ink, fontSize: 16, marginBottom: 18 },
  summaryLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13 },
  summaryLabel: { fontFamily: 'Inter', color: muted, fontSize: 14 },
  summaryValue: { fontFamily: 'InterMedium', color: ink, fontSize: 14 },
  summaryRule: { height: 1, backgroundColor: '#ECECEA', marginVertical: 6 },
  summaryTotalLabel: { fontFamily: 'InterSemiBold', color: ink, fontSize: 16 },
  summaryTotal: { fontFamily: 'InterSemiBold', color: purple, fontSize: 19 },
  checkoutButton: { height: 60, marginTop: 18, borderRadius: 30, backgroundColor: '#202022', paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  checkoutText: { fontFamily: 'InterSemiBold', color: '#FFF', fontSize: 15 },
  checkoutMessage: { color: muted, fontFamily: 'Inter', fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 12 },
});
