import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, PermissionsAndroid, Platform } from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import { MAPBOX_TOKEN } from '../config';
import apiService from '../services/api';

// Set Mapbox access token
MapboxGL.setAccessToken(MAPBOX_TOKEN);

export default function MapScreen({ navigation }) {
  const [userLocation, setUserLocation] = useState([78.9629, 20.5937]); // Default to India center
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasLocationPermission, setHasLocationPermission] = useState(false);

  useEffect(() => {
    requestLocationPermission();
    fetchEvents();
  }, []);

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'OurVote needs access to your location to show nearby events.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          setHasLocationPermission(true);
          MapboxGL.requestAndroidLocationPermissions().then((isGranted) => {
            if (isGranted) {
              MapboxGL.locationManager.start();
            }
          });
        }
      } catch (err) {
        console.warn(err);
      }
    } else {
      // iOS permission handling
      MapboxGL.requestAndroidLocationPermissions().then((isGranted) => {
        if (isGranted) {
          setHasLocationPermission(true);
          MapboxGL.locationManager.start();
        }
      });
    }
  };

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const eventsData = await apiService.getEvents();
      setEvents(eventsData);
    } catch (error) {
      console.error('Error fetching events:', error);
      Alert.alert('Error', 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const fetchNearbyEvents = async (lng, lat) => {
    try {
      const nearbyEvents = await apiService.getNearbyEvents(lng, lat);
      setEvents(nearbyEvents);
    } catch (error) {
      console.error('Error fetching nearby events:', error);
    }
  };

  const handleLocationUpdate = (location) => {
    const newLocation = [location.coords.longitude, location.coords.latitude];
    setUserLocation(newLocation);
    
    // Fetch nearby events when user location changes
    fetchNearbyEvents(location.coords.longitude, location.coords.latitude);
  };

  const handleEventPress = (event) => {
    navigation.navigate('EventDetails', { event });
  };

  return (
    <View style={styles.container}>
      <MapboxGL.MapView 
        style={styles.map}
        styleURL={MapboxGL.StyleURL.Street}
        logoEnabled={false}
        attributionEnabled={false}
      >
        <MapboxGL.Camera
          zoomLevel={12}
          centerCoordinate={userLocation}
          animationMode="flyTo"
          animationDuration={2000}
        />
        
        {/* User location */}
        {hasLocationPermission && (
          <MapboxGL.UserLocation
            visible={true}
            onUpdate={handleLocationUpdate}
            showsUserHeadingIndicator={true}
          />
        )}

        {/* Circle radius for nearby events */}
        <MapboxGL.CircleSource
          id="radiusSource"
          center={userLocation}
        >
          <MapboxGL.CircleLayer
            id="radiusLayer"
            style={{
              circleRadius: 5000,
              circleColor: 'rgba(0, 100, 255, 0.1)',
              circleStrokeColor: 'rgba(0, 100, 255, 0.3)',
              circleStrokeWidth: 2,
            }}
          />
        </MapboxGL.CircleSource>

        {/* Event markers */}
        {events.map((event) => (
          <MapboxGL.PointAnnotation
            key={event._id}
            id={event._id}
            coordinate={event.location.coordinates}
            title={event.name}
            snippet={event.description}
            onSelected={() => handleEventPress(event)}
          >
            <View style={styles.marker}>
              <View style={styles.markerDot} />
            </View>
          </MapboxGL.PointAnnotation>
        ))}
      </MapboxGL.MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  marker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 107, 107, 0.8)',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  markerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF6B6B',
  },
}); 