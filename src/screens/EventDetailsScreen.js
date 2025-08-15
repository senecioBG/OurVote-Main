import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import apiService from '../services/api';

const { width } = Dimensions.get('window');

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;
  const [isRegistered, setIsRegistered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [eventData, setEventData] = useState(event);
  const [userVote, setUserVote] = useState(null);

  useEffect(() => {
    // Check if user is registered for this event
    checkRegistrationStatus();
  }, []);

  const checkRegistrationStatus = async () => {
    try {
      // This would typically check against user's registered events
      // For now, we'll simulate it
      setIsRegistered(false);
    } catch (error) {
      console.error('Error checking registration status:', error);
    }
  };

  const handleRegister = async () => {
    try {
      setLoading(true);
      await apiService.registerForEvent(eventData._id);
      setIsRegistered(true);
      Alert.alert('Success', 'You have been registered for this event!');
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'Failed to register for event');
    } finally {
      setLoading(false);
    }
  };

  const handleUnregister = async () => {
    try {
      setLoading(true);
      await apiService.unregisterFromEvent(eventData._id);
      setIsRegistered(false);
      Alert.alert('Success', 'You have been unregistered from this event');
    } catch (error) {
      console.error('Unregistration error:', error);
      Alert.alert('Error', 'Failed to unregister from event');
    } finally {
      setLoading(false);
    }
  };

  const handleVote = (voteOption) => {
    setUserVote(voteOption);
    Alert.alert('Vote Cast', `You voted for: ${voteOption}`);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getVotingOptions = () => {
    // This would typically come from the event data
    return ['Option A', 'Option B', 'Option C', 'Option D'];
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Event Header */}
        <View style={styles.header}>
          <Text style={styles.eventTitle}>{eventData.name}</Text>
          <Text style={styles.eventDate}>{formatDate(eventData.date)}</Text>
          <Text style={styles.eventLocation}>
            📍 {eventData.location?.coordinates ? 
              `${eventData.location.coordinates[1].toFixed(4)}, ${eventData.location.coordinates[0].toFixed(4)}` : 
              'Location TBD'
            }
          </Text>
        </View>

        {/* Event Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{eventData.description || 'No description available'}</Text>
        </View>

        {/* Voting Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🗳️ Voting Options</Text>
          <Text style={styles.votingInfo}>
            Cast your vote for this election. You can only vote once.
          </Text>
          
          {getVotingOptions().map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.voteOption,
                userVote === option && styles.voteOptionSelected
              ]}
              onPress={() => handleVote(option)}
              disabled={userVote !== null}
            >
              <Text style={[
                styles.voteOptionText,
                userVote === option && styles.voteOptionTextSelected
              ]}>
                {option}
              </Text>
              {userVote === option && (
                <Text style={styles.voteCheckmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
          
          {userVote && (
            <View style={styles.voteConfirmation}>
              <Text style={styles.voteConfirmationText}>
                ✅ Your vote has been recorded: {userVote}
              </Text>
            </View>
          )}
        </View>

        {/* Event Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Event Statistics</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{eventData.attendees?.length || 0}</Text>
              <Text style={styles.statLabel}>Registered</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{getVotingOptions().length}</Text>
              <Text style={styles.statLabel}>Options</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {eventData.creator ? 'Yes' : 'No'}
              </Text>
              <Text style={styles.statLabel}>Creator</Text>
            </View>
          </View>
        </View>

        {/* Registration Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📝 Registration</Text>
          {isRegistered ? (
            <View style={styles.registeredContainer}>
              <Text style={styles.registeredText}>
                ✅ You are registered for this event
              </Text>
              <TouchableOpacity
                style={styles.unregisterButton}
                onPress={handleUnregister}
                disabled={loading}
              >
                <Text style={styles.unregisterButtonText}>
                  {loading ? 'Unregistering...' : 'Unregister'}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.notRegisteredContainer}>
              <Text style={styles.notRegisteredText}>
                You are not registered for this event
              </Text>
              <TouchableOpacity
                style={styles.registerButton}
                onPress={handleRegister}
                disabled={loading}
              >
                <Text style={styles.registerButtonText}>
                  {loading ? 'Registering...' : 'Register for Event'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={() => Alert.alert('Share', 'Share functionality coming soon!')}
          >
            <Text style={styles.shareButtonText}>📤 Share Event</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.reportButton}
            onPress={() => Alert.alert('Report', 'Report functionality coming soon!')}
          >
            <Text style={styles.reportButtonText}>🚨 Report Issue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e5e9',
  },
  eventTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  eventDate: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '600',
  },
  eventLocation: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  votingInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  voteOption: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  voteOptionSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  voteOptionText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  voteOptionTextSelected: {
    color: '#fff',
  },
  voteCheckmark: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  voteConfirmation: {
    backgroundColor: '#d4edda',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#c3e6cb',
  },
  voteConfirmationText: {
    fontSize: 14,
    color: '#155724',
    textAlign: 'center',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  registeredContainer: {
    alignItems: 'center',
  },
  registeredText: {
    fontSize: 16,
    color: '#28a745',
    marginBottom: 15,
    fontWeight: '600',
  },
  notRegisteredContainer: {
    alignItems: 'center',
  },
  notRegisteredText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  registerButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  unregisterButton: {
    backgroundColor: '#dc3545',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  unregisterButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  actionSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 12,
  },
  shareButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  reportButton: {
    backgroundColor: '#ffc107',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  reportButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
}); 