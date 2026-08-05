import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// Determine an accent color per status - used only as a small left-edge accent
// so the card stays visually simple like the reference design.
const getStatusColor = (status) => {
  switch (status) {
    case 'Completed':
      return '#43A047';
    case 'In Progress':
      return '#1E88E5';
    case 'Pending':
      return '#FB8C00';
    case 'Upcoming':
      return '#8E24AA';
    default:
      return '#5E35B1';
  }
};

const TaskCard = ({ title, time, status }) => {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85}>
      <View style={[styles.accent, { backgroundColor: getStatusColor(status) }]} />
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>{time} · {status}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  accent: {
    width: 4,
    height: 32,
    borderRadius: 2,
    marginRight: 14,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2B2118',
  },
  meta: {
    fontSize: 12,
    color: '#8C7F72',
    marginTop: 4,
  },
});

export default TaskCard;