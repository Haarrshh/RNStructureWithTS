import Images from '@assets/images';
import RoundedButton from '@components/RoundedButton';
import * as React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Dimensions,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import RoundedGradientButton from '@components/RoundedGradientButton';
import ImageButton from '@components/ImageButton';

const { height } = Dimensions.get('window'); // get device height

const Welcome: React.FC = () => {
  const handleRegisterEvent = () => {
    console.log('Register Pressed');
  };

  const handleLoginEvent = () => {
    console.log('Login Pressed');
  };

  return (
    <View style={styles.container}>
      {/* Top 65% Background */}
      <ImageBackground
        source={Images.bg_welcome}
        style={styles.background}
        resizeMode="cover"
      >
        <ImageBackground
          source={Images.img_couple}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />
        <Image
          source={Images.bg_lineargradient}
          style={styles.gradientImage}
          resizeMode="stretch"
        />
      </ImageBackground>

      {/* Remaining 35% Content */}
      <View style={styles.bottomContent}>
        <Image source={Images.app_splash_img} style={styles.logo} />

        <View style={styles.content}>
          <Text style={styles.title}>Welcome to Velor</Text>

          <View style={styles.buttonRow}>
            <ImageButton
              image={Images.btn_create}
              onPress={handleRegisterEvent}
              style={styles.Btncreate}
            />
            <Text style={styles.orText}>or</Text>

            <ImageButton
              image={Images.btn_login}
              onPress={handleLoginEvent}
              style={styles.btnLogin}
            />
          </View>

          {/* <Text style={}>
            By signing up, you agree to our Terms of Use & Privacy Policy and Cookie Use.
          </Text> */}
          <View style={styles.footerContainer}>
            <Text style={styles.text}>
              By signing up, you agree to our{' '}
              <Text
                style={styles.link}
                onPress={() => Linking.openURL('https://example.com/terms')}
              >
                Terms of Use
              </Text>{' '}
              &{' '}
              <Text
                style={styles.link}
                onPress={() => Linking.openURL('https://example.com/privacy')}
              >
                Privacy Policy
              </Text>{' '}
              and{' '}
              <Text
                style={styles.link}
                onPress={() => Linking.openURL('https://example.com/cookie')}
              >
                Cookie Use
              </Text>
              .
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    height: height * 0.7,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  bottomContent: {
    height: height * 0.3,
    backgroundColor: '#100F0E',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    position: 'absolute',
    bottom: 0,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 15,
    resizeMode: 'contain',
    marginTop: -height * 0.08,
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  Btncreate: {
    width: 150,
  },
  orText: {
    color: '#fff',
    marginHorizontal: 15,
    fontSize: 17,
  },
  btnLogin: { width: 85 },
  footerContainer: {
    marginTop: 10,
    paddingHorizontal: 35,
  },
  gradientImage: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.65 * 0.5, // 30% of bg section
    width: '100%',
  },
  text: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    lineHeight: 20,
    opacity: 0.3,
  },
  link: {
    color: '#aaa', // blue link
    textDecorationLine: 'underline',
  },
});

export default Welcome;
