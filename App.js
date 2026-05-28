import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import PropertyCard from './src/components/PropertyCard';
import { fetchAndScoreProperties } from './src/api';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setHasSearched(true);
    
    // Call our API service which handles the Real Estate + LLM logic
    const results = await fetchAndScoreProperties(searchQuery);
    
    setProperties(results);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      {/* Main Content Wrapper - keeps things centered on wide web screens */}
      <View style={styles.contentWrapper}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.title}>Heir BNB</Text>
          <Text style={styles.subtitle}>Find and analyze your next high-yield property.</Text>
        </View>

        {/* Search Bar Section */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Enter a US County or City (e.g., Travis County, TX)"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            placeholderTextColor="#888"
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonText}>Analyze Area</Text>
          </TouchableOpacity>
        </View>

        {/* Results Section */}
        {loading ? (
          <ActivityIndicator size="large" color="#FF5A5F" style={styles.loader} />
        ) : (
          <FlatList
            data={properties}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <PropertyCard property={item} />}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={
              hasSearched && !loading ? (
                <Text style={styles.emptyText}>No properties found in this area.</Text>
              ) : null
            }
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    alignItems: 'center', // Centers the contentWrapper on the web
  },
  contentWrapper: {
    flex: 1,
    width: '100%',
    maxWidth: 1000, // Prevents stretching too wide on desktop monitors
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FF5A5F', // Airbnb-style red/pink
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#484848',
  },
  searchContainer: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#FFF',
    height: 60,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    paddingHorizontal: 20,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#EBEBEB',
    borderRightWidth: 0,
    outlineStyle: 'none', // Web-specific to remove focus ring
  },
  searchButton: {
    backgroundColor: '#FF5A5F',
    justifyContent: 'center',
    paddingHorizontal: 30,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  searchButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loader: {
    marginTop: 50,
  },
  listContainer: {
    paddingBottom: 40,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#888',
    marginTop: 40,
  },
});
