import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

export default function PropertyCard({ property }) {
  
  // Function to open the real estate link in a new tab
  const handleOpenLink = () => {
    Linking.openURL(property.listingUrl);
  };

  // Determine color based on AI Score
  const getScoreColor = (score) => {
    if (score >= 80) return '#00A699'; // Green for great deal
    if (score >= 50) return '#FFB400'; // Yellow for average
    return '#E53E3E'; // Red for poor deal
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.address}>{property.address}</Text>
          <Text style={styles.price}>${property.price.toLocaleString()}</Text>
        </View>
        <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(property.aiScore) }]}>
          <Text style={styles.scoreText}>{property.aiScore}</Text>
          <Text style={styles.scoreLabel}>Score</Text>
        </View>
      </View>

      <View style={styles.metricsContainer}>
        <Text style={styles.metricsTitle}>AI Analysis Stats:</Text>
        <Text style={styles.metricItem}>• Est. Monthly Revenue: <Text style={styles.boldText}>${property.metrics.estRevenue}/mo</Text></Text>
        <Text style={styles.metricItem}>• Nearby Airbnbs: <Text style={styles.boldText}>{property.metrics.nearbyAirbnbs} competitors</Text></Text>
        <Text style={styles.metricItem}>• Location Rating: <Text style={styles.boldText}>{property.metrics.locationRating}/10</Text></Text>
      </View>

      <TouchableOpacity style={styles.linkButton} onPress={handleOpenLink}>
        <Text style={styles.linkButtonText}>View Listing to {property.status}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  address: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#484848',
    marginBottom: 5,
  },
  price: {
    fontSize: 18,
    color: '#717171',
  },
  scoreBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  scoreText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  scoreLabel: {
    color: '#FFF',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  metricsContainer: {
    backgroundColor: '#F7F7F7',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  metricsTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#484848',
  },
  metricItem: {
    color: '#484848',
    marginBottom: 5,
  },
  boldText: {
    fontWeight: 'bold',
  },
  linkButton: {
    backgroundColor: '#484848',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  linkButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
