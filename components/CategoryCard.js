import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Pass an `image` prop (e.g. require('../assets/exercise.png')) to show a photo
// like the reference design. If no image is given, the card falls back to a
// colored icon circle so the component still works for categories without art.
const CategoryCard = ({ title, subtitle, icon, color, image }) => {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      {image ? (
        <View style={styles.imageWrapper}>
          <Image source={image} style={styles.image} resizeMode="contain" />
        </View>
      ) : (
        <View style={[styles.iconContainer, { backgroundColor: color + '1A' }]}>
          <Ionicons name={icon} size={32} color={color} />
        </View>
      )}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    marginRight: 14,
    width: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  imageWrapper: {
    width: '100%',
    height: 120,
    borderRadius: 14,
    marginBottom: 10,
    backgroundColor: '#FFFFFF', // Changed from #F5EFE8 to white
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  iconContainer: {
    width: '100%',
    height: 110,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2B2118',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: '#8C7F72',
  },
});

export default CategoryCard;