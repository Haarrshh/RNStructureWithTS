import React from 'react';
import { Image, ImageStyle, StyleProp } from 'react-native';
import images from '@assets/images';

type AppSplashScreenProps = {
  width?: number | string;           
  height?: number | string;          
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center'; 
  style?: StyleProp<ImageStyle>;     
};

const AppSplashScreen: React.FC<AppSplashScreenProps> = ({
  width = 200,
  height = 200,
  resizeMode = 'contain',
  style,
}) => {
  return (
    <Image
      source={images.app_splash_img}
      style={[{ width, height }, style]}
      resizeMode={resizeMode}
    />
  );
};

export default AppSplashScreen;
