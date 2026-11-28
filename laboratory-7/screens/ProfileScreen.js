import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function Section({ title, number, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIcon}>
          <Text style={styles.sectionNumber}>
            {number}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          {title}
        </Text>
      </View>

      {children}
    </View>
  );
}

function Detail({ label, value }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>
        {label}
      </Text>

      <Text style={styles.detailValue}>
        {value ?? 'Not available'}
      </Text>
    </View>
  );
}

export default function ProfileScreen({ route }) {
  const { user } = route.params;

  const address =
    `${user.location.street.number} ` +
    `${user.location.street.name}, ` +
    `${user.location.city}, ` +
    `${user.location.state}, ` +
    `${user.location.country}`;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  return (
    <SafeAreaView
      style={styles.container}
      edges={['bottom', 'left', 'right']}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileCard}>
          <View style={styles.banner}>
            <View style={styles.circleOne} />
            <View style={styles.circleTwo} />

            <Text style={styles.bannerText}>
              DISCOVER / PROFILE
            </Text>
          </View>

          <View style={styles.profileContent}>
            <View style={styles.imageBorder}>
              <Image
                source={{ uri: user.picture.large }}
                style={styles.image}
              />
            </View>

            <Text style={styles.name}>
              {user.name.title} {user.name.first}{' '}
              {user.name.last}
            </Text>

            <Text style={styles.username}>
              @{user.login.username}
            </Text>

            <View style={styles.countryBadge}>
              <Text style={styles.country}>
                {user.location.country}
              </Text>
            </View>

            <View style={styles.stats}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {user.dob.age}
                </Text>
                <Text style={styles.statLabel}>Age</Text>
              </View>

              <View style={styles.verticalDivider} />

              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {user.gender === 'male' ? 'Male' : 'Female'}
                </Text>
                <Text style={styles.statLabel}>Gender</Text>
              </View>

              <View style={styles.verticalDivider} />

              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {user.nat}
                </Text>
                <Text style={styles.statLabel}>Nationality</Text>
              </View>
            </View>
          </View>
        </View>

        <Section title="About" number="01">
          <Detail
            label="Full Name"
            value={`${user.name.title} ${user.name.first} ${user.name.last}`}
          />

          <Detail
            label="Age"
            value={`${user.dob.age} years old`}
          />

          <Detail
            label="Birthday"
            value={formatDate(user.dob.date)}
          />

          <Detail
            label="Gender"
            value={user.gender}
          />

          <Detail
            label="Nationality"
            value={user.nat}
          />
        </Section>

        <Section title="Contact" number="02">
          <Detail
            label="Email Address"
            value={user.email}
          />

          <Detail
            label="Phone Number"
            value={user.phone}
          />

          <Detail
            label="Cellphone Number"
            value={user.cell}
          />
        </Section>

        <Section title="Location" number="03">
          <Detail
            label="Complete Address"
            value={address}
          />

          <Detail
            label="City"
            value={user.location.city}
          />

          <Detail
            label="State"
            value={user.location.state}
          />

          <Detail
            label="Country"
            value={user.location.country}
          />

          <Detail
            label="Postal Code"
            value={user.location.postcode}
          />

          <Detail
            label="Latitude"
            value={user.location.coordinates.latitude}
          />

          <Detail
            label="Longitude"
            value={user.location.coordinates.longitude}
          />

          <Detail
            label="Timezone"
            value={user.location.timezone.description}
          />

          <Detail
            label="Timezone Offset"
            value={user.location.timezone.offset}
          />
        </Section>

        <Section title="Other Information" number="04">
          <Detail
            label="Username"
            value={user.login.username}
          />

          <Detail
            label="Date Registered"
            value={formatDate(user.registered.date)}
          />

          <Detail
            label="Years Registered"
            value={user.registered.age}
          />

          <Detail
            label="User ID"
            value={user.login.uuid}
          />

          <Detail
            label="ID Type"
            value={user.id.name || 'Not available'}
          />

          <Detail
            label="ID Number"
            value={user.id.value}
          />
        </Section>

        <Text style={styles.footer}>
          GENERATED BY RANDOM USER API
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  profileCard: {
    backgroundColor: '#1E293B',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#334155',
    overflow: 'hidden',
    marginBottom: 20,
  },
  banner: {
    height: 115,
    backgroundColor: '#153B40',
    overflow: 'hidden',
    padding: 18,
  },
  circleOne: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 28,
    borderColor: 'rgba(45, 212, 191, 0.12)',
    top: -65,
    right: -25,
  },
  circleTwo: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(45, 212, 191, 0.08)',
    bottom: -60,
    left: -25,
  },
  bannerText: {
    color: '#2DD4BF',
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  profileContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 25,
  },
  imageBorder: {
    backgroundColor: '#1E293B',
    padding: 5,
    borderWidth: 3,
    borderColor: '#2DD4BF',
    borderRadius: 75,
    marginTop: -60,
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
  },
  username: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 5,
  },
  countryBadge: {
    backgroundColor: '#153B40',
    paddingVertical: 7,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginTop: 13,
  },
  country: {
    color: '#2DD4BF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginTop: 25,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 5,
  },
  verticalDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#334155',
  },
  section: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionIcon: {
    width: 36,
    height: 36,
    backgroundColor: '#153B40',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sectionNumber: {
    color: '#2DD4BF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  detailRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  detailLabel: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 5,
  },
  detailValue: {
    color: '#F1F5F9',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 21,
  },
  footer: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 12,
  },
});