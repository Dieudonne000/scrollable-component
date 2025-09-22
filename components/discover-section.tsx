import { StyleSheet, View, ScrollView, Text, Dimensions, TextInput } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaterialIcons } from '@expo/vector-icons';

// Get screen dimensions for responsive layout
const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.25; // 25% of screen width

const CATEGORIES = [
  'All Products',
  'Electronics',
  'Fashion',
  'Home & Living',
  'Sports',
  'Books',
  'Beauty',
];

const MOCK_PRODUCTS = [
  {
    id: '1',
    name: 'Sony WH-1000XM4',
    price: '$349.99',
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '2',
    name: 'Apple Watch S7',
    price: '$399.99',
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '3',
    name: 'Sonos Speaker',
    price: '$179.99',
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/157557/pexels-photo-157557.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '4',
    name: 'VR Headset',
    price: '$299.99',
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/2007647/pexels-photo-2007647.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '5',
    name: 'Running Shoes',
    price: '$129.99',
    category: 'Sports',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '6',
    name: 'Smart Display',
    price: '$249.99',
    category: 'Home & Living',
    image: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '7',
    name: 'Fitness Tracker',
    price: '$149.99',
    category: 'Sports',
    image: 'https://images.pexels.com/photos/437038/pexels-photo-437038.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '8',
    name: 'OLED TV 55"',
    price: '$997.99',
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/6782650/pexels-photo-6782650.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '9',
    name: 'Coffee Maker',
    price: '$199.99',
    category: 'Home & Living',
    image: 'https://images.pexels.com/photos/6803526/pexels-photo-6803526.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '10',
    name: 'Leather Wallet',
    price: '$89.99',
    category: 'Fashion',
    image: 'https://images.pexels.com/photos/6249161/pexels-photo-6249161.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '11',
    name: 'Yoga Mat Pro',
    price: '$99.99',
    category: 'Sports',
    image: 'https://images.pexels.com/photos/4662356/pexels-photo-4662356.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '12',
    name: 'Robot Vacuum',
    price: '$599.99',
    category: 'Home & Living',
    image: 'https://images.pexels.com/photos/4087993/pexels-photo-4087993.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '13',
    name: 'Designer Watch',
    price: '$275.99',
    category: 'Fashion',
    image: 'https://images.pexels.com/photos/9978722/pexels-photo-9978722.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '14',
    name: 'Gaming Console',
    price: '$499.99',
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/13388047/pexels-photo-13388047.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '15',
    name: 'Modern Lamp',
    price: '$399.99',
    category: 'Home & Living',
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
];

export default function DiscoverSection() {
  return (
    <ScrollView style={styles.mainScroll}>
      <ThemedView style={styles.container}>
        {/* Header and Search */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>Discover</ThemedText>
          <View style={styles.searchContainer}>
            <MaterialIcons name="search" size={20} color="#666" style={styles.searchIcon} />
            <TextInput
              placeholder="Search products..."
              placeholderTextColor="#666"
              style={styles.searchInput}
            />
          </View>
        </View>

        {/* Categories */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.categoryScroll}
        >
          {CATEGORIES.map((category) => (
            <View key={category} style={styles.categoryPill}>
              <Text style={styles.categoryText}>{category}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Featured Section */}
        <View style={styles.sectionContainer}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Featured</ThemedText>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.productScroll}
          >
            {MOCK_PRODUCTS.slice(0, 5).map((item) => (
              <View key={item.id} style={styles.featuredCard}>
                <Image source={item.image} style={styles.featuredImage} resizeMode="contain" />
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* New Arrivals */}
        <View style={styles.sectionContainer}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>New Arrivals</ThemedText>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.productScroll}
          >
            {MOCK_PRODUCTS.slice(5, 10).map((item) => (
              <View key={item.id} style={styles.card}>
                <Image source={item.image} style={styles.image} resizeMode="contain" />
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Popular */}
        <View style={styles.sectionContainer}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Popular</ThemedText>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.productScroll}
          >
            {MOCK_PRODUCTS.slice(10).map((item) => (
              <View key={item.id} style={styles.card}>
                <Image source={item.image} style={styles.image} resizeMode="contain" />
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mainScroll: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingVertical: 16,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  title: {
    marginBottom: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  categoryScroll: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#e8f4f8',
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#0a7ea4',
  },
  categoryText: {
    color: '#0a7ea4',
    fontWeight: '600',
    fontSize: 12,
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginLeft: 16,
    marginBottom: 12,
  },
  productScroll: {
    paddingLeft: 16,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 8,
    padding: 8,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  featuredCard: {
    width: CARD_WIDTH * 1.2,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 8,
    padding: 8,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  image: {
    width: CARD_WIDTH - 16,
    height: CARD_WIDTH - 16,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  featuredImage: {
    width: CARD_WIDTH * 1.2 - 16,
    height: CARD_WIDTH * 1.2 - 16,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  category: {
    fontSize: 11,
    color: '#666',
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    fontWeight: '600',
    fontSize: 13,
    marginBottom: 3,
    color: '#333',
  },
  price: {
    color: '#0a7ea4',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
