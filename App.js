import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import custom components
import CategoryCard from './components/CategoryCard';
import TaskCard from './components/TaskCard';

export default function App() {
  // Data for categories (7 total - 2 original + 5 new)
  // "image" points at the photos in assets/images. If an image ever fails to
  // resolve, CategoryCard falls back to the colored icon automatically.
  const categories = [
    { id: '1', title: 'Exercise', icon: 'fitness', color: '#5E35B1', image: require('./assets/images/Exercise.png') },
    { id: '2', title: 'Study', icon: 'book', color: '#1E88E5', image: require('./assets/images/Study.png') },
    { id: '3', title: 'Work',  icon: 'briefcase', color: '#43A047', image: require('./assets/images/Work.jpg') },
    { id: '4', title: 'Health',  icon: 'heart', color: '#E53935', image: require('./assets/images/Health.jpg') },
    { id: '5', title: 'Finance', icon: 'wallet', color: '#F9A825', image: require('./assets/images/Finance.jpg') },
    { id: '6', title: 'Social', icon: 'people', color: '#8E24AA', image: require('./assets/images/Social.jpg') },
    { id: '7', title: 'Personal', icon: 'person', color: '#FB8C00', image: require('./assets/images/Personal.jpg') },
  ];

  // Data for ongoing tasks (8 total - 3 original + 5 new)
  const ongoingTasks = [
    { id: '1', title: 'Mobile App Development', time: '2:30 PM', status: 'In Progress' },
    { id: '2', title: 'Web Development', time: '4:00 PM', status: 'Pending' },
    { id: '3', title: 'Push Ups', time: '6:00 AM', status: 'Completed' },
    { id: '4', title: 'Team Meeting', time: '10:00 AM', status: 'Upcoming' },
    { id: '5', title: 'Design Review', time: '1:00 PM', status: 'In Progress' },
    { id: '6', title: 'Code Review', time: '3:30 PM', status: 'Pending' },
    { id: '7', title: 'Documentation', time: '5:00 PM', status: 'In Progress' },
    { id: '8', title: 'Coffee Break', time: '11:30 AM', status: 'Completed' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7EAE0" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello , Devs</Text>
            <Text style={styles.subGreeting}>14 tasks today</Text>
          </View>
          <TouchableOpacity style={styles.profileIcon}>
            <Ionicons name="person" size={22} color="#5E35B1" />
          </TouchableOpacity>
        </View>

        {/* Search Bar Section */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#A69C93" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#A69C93"
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Categories Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesScrollContent}
        >
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.title}
              subtitle={category.subtitle}
              icon={category.icon}
              color={category.color}
              image={category.image}
            />
          ))}
        </ScrollView>

        {/* Ongoing Tasks Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Ongoing Task</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tasksContainer}>
          {ongoingTasks.map((task) => (
            <TaskCard
              key={task.id}
              title={task.title}
              time={task.time}
              status={task.status}
            />
          ))}
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7EAE0',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2B2118',
  },
  subGreeting: {
    fontSize: 13,
    color: '#8C7F72',
    marginTop: 4,
  },
  profileIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 25,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#2B2118',
  },
  filterButton: {
    width: 52,
    height: 52,
    backgroundColor: '#E85C3B',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2B2118',
  },
  seeAll: {
    fontSize: 13,
    color: '#5E35B1',
    fontWeight: '600',
  },
  categoriesScroll: {
    marginBottom: 15,
  },
  categoriesScrollContent: {
    paddingRight: 6,
  },
  tasksContainer: {
    gap: 14,
  },
  bottomSpacing: {
    height: 40,
  },
});