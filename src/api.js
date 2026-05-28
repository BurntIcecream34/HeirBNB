/**
 * Simulates fetching properties from a Real Estate API and piping them through an LLM.
 * Replace this with actual fetch() calls to your backend or APIs.
 */
export const fetchAndScoreProperties = async (location) => {
  // Simulate network delay for API calls
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Mock data representing the LLM's returned analysis
  return [
    {
      id: '1',
      address: `123 Main St, ${location}`,
      price: 450000,
      status: 'Buy',
      listingUrl: 'https://www.zillow.com', // Replace with dynamic URL
      aiScore: 92,
      metrics: {
        estRevenue: 4200,
        nearbyAirbnbs: 14,
        locationRating: 9,
      }
    },
    {
      id: '2',
      address: `456 Oak Avenue, ${location}`,
      price: 2500,
      status: 'Rent',
      listingUrl: 'https://www.apartments.com', 
      aiScore: 65,
      metrics: {
        estRevenue: 3100,
        nearbyAirbnbs: 45, // High competition lowers score
        locationRating: 7,
      }
    },
    {
      id: '3',
      address: `789 Pine Lane, ${location}`,
      price: 320000,
      status: 'Buy',
      listingUrl: 'https://www.redfin.com',
      aiScore: 45,
      metrics: {
        estRevenue: 1800,
        nearbyAirbnbs: 3,
        locationRating: 4, // Poor location lowers score
      }
    }
  ];
};
