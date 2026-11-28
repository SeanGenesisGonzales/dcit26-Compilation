import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userCount, setUserCount] = useState(0);

  const fetchUser = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        'https://randomuser.me/api/'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch user');
      }

      const data = await response.json();

      if (!data.results || !data.results.length) {
        throw new Error('No user found');
      }

      setUser(data.results[0]);
      setUserCount((previous) => previous + 1);
    } catch (err) {
      setError('Unable to load user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardLabel}>FEATURED PROFILE</Text>

          <Text style={styles.number}>
            #{String(userCount).padStart(2, '0')}
          </Text>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator
              size="large"
              color="#2DD4BF"
            />

            <Text style={styles.loadingText}>
              Finding someone new...
            </Text>
          </View>
        ) : user ? (
          <View style={styles.profile}>
            <TouchableOpacity
              activeOpacity={0.8}
              accessibilityLabel="View user profile"
              onPress={() =>
                navigation.navigate('Profile', {
                  user,
                })
              }
            >
              <View style={styles.imageBorder}>
                <Image
                  source={{ uri: user.picture.large }}
                  style={styles.image}
                />
              </View>
            </TouchableOpacity>

            <Text style={styles.name}>
              {user.name.first} {user.name.last}
            </Text>

            <Text style={styles.username}>
              @{user.login.username}
            </Text>

            <View style={styles.countryBadge}>
              <Text style={styles.country}>
                {user.location.country}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.information}>
              <View style={styles.infoItem}>
                <Text style={styles.infoValue}>
                  {user.dob.age}
                </Text>
                <Text style={styles.infoLabel}>Age</Text>
              </View>

              <View style={styles.verticalDivider} />

              <View style={styles.infoItem}>
                <Text style={styles.infoValue}>
                  {user.gender === 'male' ? 'Male' : 'Female'}
                </Text>
                <Text style={styles.infoLabel}>Gender</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.profileButton}
              onPress={() =>
                navigation.navigate('Profile', {
                  user,
                })
              }
            >
              <Text style={styles.profileButtonText}>
                View Profile ↗
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>
              No user available
            </Text>
          </View>
        )}
      </View>

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      <TouchableOpacity
        style={[
          styles.randomButton,
          loading && styles.disabledButton,
        ]}
        onPress={fetchUser}
        disabled={loading}
        activeOpacity={0.8}
      >
        <Text style={styles.randomIcon}>↻</Text>

        <Text style={styles.randomButtonText}>
          {loading ? 'Loading...' : 'Random User'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        POWERED BY RANDOM USER API
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingBottom: 35,
  },
  heading: {
    marginBottom: 25,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2DD4BF',
    marginRight: 8,
  },
  label: {
    color: '#2DD4BF',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
    lineHeight: 43,
  },
  accent: {
    color: '#2DD4BF',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: '#334155',
    elevation: 5,
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  number: {
    color: '#2DD4BF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  profile: {
    alignItems: 'center',
    marginTop: 25,
  },
  imageBorder: {
    padding: 5,
    borderWidth: 3,
    borderColor: '#2DD4BF',
    borderRadius: 80,
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 65,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 18,
  },
  username: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 5,
  },
  countryBadge: {
    backgroundColor: '#153B40',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 15,
  },
  country: {
    color: '#2DD4BF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 22,
  },
  information: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  infoValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  infoLabel: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 5,
  },
  verticalDivider: {
    width: 1,
    height: 35,
    backgroundColor: '#334155',
  },
  profileButton: {
    borderWidth: 1,
    borderColor: '#475569',
    width: '100%',
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
    marginTop: 22,
  },
  profileButtonText: {
    color: '#2DD4BF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  randomButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2DD4BF',
    padding: 17,
    borderRadius: 15,
    marginTop: 20,
  },
  randomIcon: {
    color: '#0F172A',
    fontSize: 24,
    marginRight: 10,
    fontWeight: 'bold',
  },
  randomButtonText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabledButton: {
    opacity: 0.5,
  },
  loadingContainer: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#94A3B8',
    marginTop: 15,
    fontSize: 14,
  },
  error: {
    color: '#F87171',
    textAlign: 'center',
    marginTop: 15,
  },
  footer: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 25,
  },
});