import axios from 'axios';

// Ensure process.env.GOOGLE_MAPS_API_KEY is available in production
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY || 'MOCK_API_KEY';

export async function getNearbyHealthyOptions(latitude: number, longitude: number, radiusMeters: number = 2000) {
  // If we are using a mock key (e.g. local dev), return mock data
  if (GOOGLE_MAPS_API_KEY === 'MOCK_API_KEY') {
    return [
      {
        name: "Green Bowl Co.",
        vicinity: "123 Main St",
        rating: 4.8,
        healthyPick: "Quinoa Superfood Salad",
      },
      {
        name: "Fresh Pressed Juicery",
        vicinity: "456 Market Ave",
        rating: 4.5,
        healthyPick: "Ginger Immunity Shot",
      },
      {
        name: "Zen Sushi",
        vicinity: "789 Pine St",
        rating: 4.7,
        healthyPick: "Sashimi Bento Box",
      }
    ];
  }

  try {
    // Actually call Places API for "healthy food" or "salad" places
    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${latitude},${longitude}&radius=${radiusMeters}&keyword=healthy%20food%20salad%20vegan&key=${GOOGLE_MAPS_API_KEY}`;
    
    const response = await axios.get(url);
    
    if (response.data.status !== 'OK') {
        throw new Error(response.data.error_message || 'Failed to fetch places');
    }

    return response.data.results.map((place: any) => ({
      name: place.name,
      vicinity: place.vicinity,
      rating: place.rating,
      business_status: place.business_status
    })).slice(0, 5); // Return top 5

  } catch (error) {
    console.error("Google Maps API Error:", error);
    throw new Error("Unable to fetch nearby options at this time.");
  }
}
