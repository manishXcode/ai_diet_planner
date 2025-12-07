import { Dimensions, Image, Pressable, StyleSheet, Text, TextInput } from 'react-native'
import React from 'react'
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../../../shared/Colors';
import { router } from 'expo-router';


const signUp = () => {
  return (
    <KeyboardAwareScrollView contentContainerStyle={styles.container}>
      <SafeAreaView style={styles.container}>
        {/* logo */}
        <Image source={require('../../../assets/img/pancake.png')} style={styles.logo} />

        {/* title & subtitle */}
        <Text style={styles.title}>SignUp</Text>
        <Text style={styles.subtitle}>A place where AI will plans your meal!</Text>

        {/* inputBox */}
        <TextInput
          keyboardType='default'
          placeholder='Enter Name'
          style={styles.inputBox} />

        <TextInput
          keyboardType='email-address'
          placeholder='Enter Email'
          style={styles.inputBox} />

        <TextInput
          keyboardType='default'
          secureTextEntry={true}
          placeholder='Enter Password'
          style={styles.inputBox} />

        {/* signup btn */}
        <Pressable style={styles.btn}>
          <Text style={styles.btnTxt}>SignUp</Text>
        </Pressable>

        {/* already btn */}
        <Text style={{ color: Colors.SUBTITLE }}>Already have an account? <Text onPress={() => router.push('login')} style={{ color: Colors.HEADDING }}>Login</Text></Text>
      </SafeAreaView>
    </KeyboardAwareScrollView>
  )
}

export default signUp

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  logo: {
    height: 160,
    width: 160,
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 10,
    color: Colors.HEADDING
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.SUBTITLE,
    marginBottom: 30,
  },
  inputBox: {
    height: 50,
    width: Dimensions.get('window').width - 40,
    borderWidth: 1,
    borderColor: Colors.SUBTITLE,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  btn: {
    height: 50,
    width: Dimensions.get('window').width - 40,
    backgroundColor: Colors.BUTTON_BG,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    marginTop: 16,
    marginBottom: 30,
  },
  btnTxt: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.BUTTON_TXT,
  },
})