import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ActivityIndicator,
  Alert
} from 'react-native';

export default function OTPVerification() {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const verifyOTP = async () => {
    setLoading(true);

    try {
      // simulasi request ke server
      await new Promise(resolve => setTimeout(resolve, 2000));

      if (otp === '123456') {
        Alert.alert('Sukses', 'Kode OTP Valid');
      } else {
        Alert.alert('Gagal', 'Kode OTP Tidak Valid');
      }
    } catch (error) {
      Alert.alert('Error', 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>
        Verifikasi OTP
      </Text>

      <TextInput
        placeholder="Masukkan OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 15
        }}
      />

      <Button
        title="Verifikasi"
        onPress={verifyOTP}
      />

      {loading && (
        <View style={{ marginTop: 20 }}>
          <ActivityIndicator size="large" />
          <Text>Memverifikasi kode...</Text>
        </View>
      )}
    </View>
  );
}