import { WeatherData, WeatherRecommendation } from '../types';

export function generateWeatherRecommendations(data: WeatherData): WeatherRecommendation[] {
  const current = data.current;
  const todayDaily = data.daily[0];
  const recommendations: WeatherRecommendation[] = [];

  const temp = current.temperature;
  const code = current.weatherCode;
  const wind = current.windSpeed;
  const humidity = current.relativeHumidity;
  const uvMax = todayDaily ? todayDaily.uvIndexMax : 0;
  const rainSum = todayDaily ? todayDaily.precipitationSum : current.precipitation;
  const rainProb = todayDaily ? todayDaily.precipitationProbabilityMax : 0;

  // 1. ATTIRE & GEAR RECOMMENDATIONS
  let attireTitle = 'Comfortable Casual Wear';
  let attireDesc = 'Standard light layers are suitable for current weather conditions.';
  let attireStatus: WeatherRecommendation['status'] = 'optimal';
  const attireDetails: string[] = [];

  if (temp <= 0) {
    attireTitle = 'Heavy Winter Clothing Required';
    attireDesc = 'Freezing temperature! Wear insulated winter coat, gloves, beanie, and thermal layers.';
    attireStatus = 'caution';
    attireDetails.push('Thermal underwear recommended', 'Wear insulated waterproof boots');
  } else if (temp < 10) {
    attireTitle = 'Warm Coat & Layers Needed';
    attireDesc = 'Chilly weather. Bring a warm jacket, sweater, and scarf.';
    attireStatus = 'moderate';
    attireDetails.push('Bundle up with a fleece or sweater');
  } else if (temp < 18) {
    attireTitle = 'Light Jacket or Cardigan';
    attireDesc = 'Cool & mild weather. A light jacket or jacket over long sleeves is ideal.';
    attireStatus = 'optimal';
  } else if (temp > 30) {
    attireTitle = 'Breathable Light Clothing';
    attireDesc = 'Hot weather! Wear lightweight, loose cotton clothes and stay hydrated.';
    attireStatus = 'caution';
    attireDetails.push('Wear moisture-wicking fabric', 'Drink plenty of water throughout the day');
  }

  // Rain/Umbrella check
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code) || rainProb > 50 || rainSum > 1.5) {
    attireDetails.push('☂️ Carry an umbrella or waterproof rain shell');
    if (attireStatus === 'optimal') attireStatus = 'moderate';
  }

  recommendations.push({
    id: 'attire-guidance',
    category: 'attire',
    title: attireTitle,
    description: attireDesc,
    status: attireStatus,
    icon: 'Shirt',
    details: attireDetails,
  });

  // 2. OUTDOOR ACTIVITIES
  let actTitle = 'Great Day for Outdoor Activities';
  let actDesc = 'Pleasant temperatures and clear skies make this an optimal time for outdoor exercises, walks, or cycling.';
  let actStatus: WeatherRecommendation['status'] = 'optimal';
  const actDetails: string[] = [];

  if ([95, 96, 99].includes(code)) {
    actTitle = 'Thunderstorm Warning - Stay Indoors';
    actDesc = 'Active lightning or severe thunderstorm risk. Avoid open outdoor spaces and metal objects.';
    actStatus = 'warning';
    actDetails.push('Postpone outdoor sports', 'Seek shelter indoors');
  } else if ([63, 65, 73, 75, 82, 86].includes(code) || rainSum > 10) {
    actTitle = 'Heavy Precipitation - Indoor Plans Recommended';
    actDesc = 'Substantial rain or snow. Best suited for indoor gym workouts or cozy home activities.';
    actStatus = 'caution';
  } else if (wind > 40) {
    actTitle = 'High Wind Warning for Outdoor Sports';
    actDesc = `Wind gusts up to ${Math.round(wind)} km/h may interfere with cycling or racquet sports.`;
    actStatus = 'moderate';
  } else {
    actDetails.push('Running / Jogging: Excellent conditions');
    actDetails.push('Cycling: Good conditions');
    actDetails.push('Outdoor Dining: Recommended');
  }

  recommendations.push({
    id: 'activity-recommendation',
    category: 'activity',
    title: actTitle,
    description: actDesc,
    status: actStatus,
    icon: 'Activity',
    details: actDetails,
  });

  // 3. COMMUTE & TRAVEL
  let commuteTitle = 'Normal Commute Conditions';
  let commuteDesc = 'Dry roads and high visibility across major transport routes.';
  let commuteStatus: WeatherRecommendation['status'] = 'optimal';
  const commuteDetails: string[] = [];

  if ([45, 48].includes(code)) {
    commuteTitle = 'Low Visibility Fog Hazard';
    commuteDesc = 'Dense fog reduced visibility. Turn on fog lights and increase braking distance.';
    commuteStatus = 'warning';
    commuteDetails.push('Drive with low beams on', 'Allow extra time for travel');
  } else if ([56, 57, 66, 67, 71, 73, 75].includes(code)) {
    commuteTitle = 'Freezing Rain or Snow Slush Hazard';
    commuteDesc = 'Road surfaces may be icy and slippery. Drive cautiously and test brake responsiveness.';
    commuteStatus = 'warning';
    commuteDetails.push('Watch for black ice on bridges', 'Ensure proper tire traction');
  } else if ([61, 63, 65, 80, 81, 82].includes(code)) {
    commuteTitle = 'Wet Roads & Splash Hazard';
    commuteDesc = 'Rainy roads increase stopping distances and hydroplaning risk.';
    commuteStatus = 'moderate';
    commuteDetails.push('Maintain safe trailing distance', 'Watch out for street puddles');
  } else if (wind > 45) {
    commuteTitle = 'Strong Crosswind Alert';
    commuteDesc = 'High winds may affect high-profile vehicles, motorbikes, and bridge travel.';
    commuteStatus = 'caution';
  }

  recommendations.push({
    id: 'commute-travel',
    category: 'commute',
    title: commuteTitle,
    description: commuteDesc,
    status: commuteStatus,
    icon: 'Car',
    details: commuteDetails,
  });

  // 4. UV & SUN SAFETY / HEALTH
  let uvTitle = 'Low UV Risk';
  let uvDesc = 'Minimal UV radiation danger. Minimal protection required for short outdoor visits.';
  let uvStatus: WeatherRecommendation['status'] = 'optimal';
  const uvDetails: string[] = [];

  if (uvMax >= 8) {
    uvTitle = 'Very High UV Radiation Alert (UV Index: ' + uvMax.toFixed(1) + ')';
    uvDesc = 'Unprotected skin and eyes can burn rapidly. Seek shade between 10 AM and 4 PM.';
    uvStatus = 'warning';
    uvDetails.push('Apply SPF 50+ broad spectrum sunscreen', 'Wear UV-blocking sunglasses & wide-brim hat');
  } else if (uvMax >= 6) {
    uvTitle = 'High UV Index Protection Recommended (UV Index: ' + uvMax.toFixed(1) + ')';
    uvDesc = 'Sun protection required. Apply sunscreen and wear protective eyewear during peak daylight hours.';
    uvStatus = 'caution';
    uvDetails.push('Reapply sunscreen every 2 hours', 'Wear a hat and sunglasses');
  } else if (uvMax >= 3) {
    uvTitle = 'Moderate UV Index (UV Index: ' + uvMax.toFixed(1) + ')';
    uvDesc = 'Wear sunscreen if outdoors for more than 30 minutes.';
    uvStatus = 'moderate';
  }

  // Humidity discomfort
  if (humidity > 80 && temp > 25) {
    uvDetails.push('High humidity makes air feel hotter (muggy). Stay hydrated!');
  }

  recommendations.push({
    id: 'uv-health',
    category: 'health',
    title: uvTitle,
    description: uvDesc,
    status: uvStatus,
    icon: 'SunMedium',
    details: uvDetails,
  });

  return recommendations;
}
