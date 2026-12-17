
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require('./assets/profile.png')}
          style={styles.profileImage}
        />

        <Text style={styles.name}>Lhander Oas</Text>
        <Text style={styles.course}>
          BS Information Technology
        </Text>
      </View>

      {/* SCROLLABLE BODY */}
      <ScrollView style={styles.body}>

        <Text style={styles.sectionTitle}>About Me</Text>

        <Text style={styles.bio}>
          Hello! I am an IT student
          who is interested in learning programming,
          developing applications, and exploring new
          technologies. I enjoy improving my skills,
          discovering new things, and learning how
          technology can help people in their daily lives.
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>

        <Text style={styles.hobby}>• Listening to music</Text>
        <Text style={styles.hobby}>• Watching movies</Text>
        <Text style={styles.hobby}>• Reading</Text>
        <Text style={styles.hobby}>• Learning programming</Text>
        <Text style={styles.hobby}>• Exploring new technologies</Text>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600'
          }}
          style={styles.onlineImage}
        />

      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 Lhander Oas | IT Student
        </Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },

  header: {
    backgroundColor: '#26364A',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    marginBottom: 12,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  course: {
    color: '#D9E2EC',
    fontSize: 14,
    marginTop: 5,
  },

  body: {
    flex: 1,
    padding: 18,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#26364A',
    marginTop: 15,
    marginBottom: 10,
  },

  bio: {
    fontSize: 14,
    color: '#444444',
    lineHeight: 23,
    marginBottom: 10,
  },

  hobby: {
    fontSize: 14,
    color: '#444444',
    marginBottom: 9,
  },

  onlineImage: {
    width: 220,
    height: 150,
    borderRadius: 10,
    marginTop: 5,
  },

  caption: {
    fontSize: 12,
    color: '#666666',
    marginTop: 8,
    marginBottom: 20,
  },

  footer: {
    backgroundColor: '#26364A',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  footerText: {
    color: '#FFFFFF',
    fontSize: 12,
  },

});
