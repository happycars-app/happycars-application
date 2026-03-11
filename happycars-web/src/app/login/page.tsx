'use client';

import { useState, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Divider,
  Card,
  CardContent,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Phone, ArrowBack } from '@mui/icons-material';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';

type AuthStep = 'phone' | 'otp' | 'register';

export default function LoginPage() {
  const [step, setStep] = useState<AuthStep>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isNewUser, setIsNewUser] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleSendOtp = () => {
    if (phone.replace(/\D/g, '').length !== 10) return;
    setStep('otp');
  };

  const handleVerifyOtp = () => {
    if (otp.some(d => !d)) return;
    if (isNewUser) {
      setStep('register');
    } else {
      window.location.href = '/';
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  return (
    <main>
      <Navbar />

      <Box sx={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', bgcolor: '#f8f8f8' }}>
        <Container maxWidth="sm" sx={{ py: 6 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
              <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: '#DD2230', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: 16 }}>HC</Typography>
              </Box>
              <Typography sx={{ color: '#DD2230', fontWeight: 700, fontSize: 22 }}>HappyCars</Typography>
            </Link>
          </Box>

          <Card sx={{ borderRadius: '20px', boxShadow: '0 8px 40px rgba(0,0,0,0.06)' }}>
            <CardContent sx={{ p: { xs: 3, md: 5 } }}>

              {/* Step: Phone Input */}
              {step === 'phone' && (
                <>
                  <Typography sx={{ fontSize: 24, fontWeight: 700, color: '#1f1f1f', mb: 0.5 }}>
                    Welcome to Happy Cars
                  </Typography>
                  <Typography sx={{ fontSize: 14, color: '#747474', mb: 3 }}>
                    Enter your phone number to login or create an account.
                  </Typography>

                  <TextField
                    fullWidth
                    label="Phone Number"
                    placeholder="Enter your 10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    inputProps={{ type: 'tel' }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#242424' }}>+91</Typography>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 2.5, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  />

                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleSendOtp}
                    disabled={phone.replace(/\D/g, '').length !== 10}
                    startIcon={<Phone />}
                    sx={{
                      bgcolor: '#452DFF',
                      borderRadius: '12px',
                      py: 1.5,
                      fontSize: 16,
                      fontWeight: 600,
                      textTransform: 'none',
                      mb: 2.5,
                    }}
                  >
                    Send OTP
                  </Button>

                  <Divider sx={{ my: 2.5 }}>
                    <Typography sx={{ fontSize: 13, color: '#9b9b9b', px: 2 }}>or continue with</Typography>
                  </Divider>

                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      borderColor: '#e5e5e5',
                      color: '#242424',
                      borderRadius: '12px',
                      py: 1.25,
                      fontSize: 14,
                      fontWeight: 600,
                      textTransform: 'none',
                      display: 'flex',
                      gap: 1.5,
                    }}
                  >
                    <Box component="img" src="/images/google-icon.svg" alt="Google" sx={{ width: 20, height: 20 }} />
                    Continue with Google
                  </Button>

                  <Typography sx={{ fontSize: 12, color: '#9b9b9b', textAlign: 'center', mt: 3, lineHeight: 1.5 }}>
                    By continuing, you agree to our{' '}
                    <Box component="span" sx={{ color: '#452DFF', cursor: 'pointer' }}>Terms of Service</Box>
                    {' '}and{' '}
                    <Box component="span" sx={{ color: '#452DFF', cursor: 'pointer' }}>Privacy Policy</Box>
                  </Typography>
                </>
              )}

              {/* Step: OTP Verification */}
              {step === 'otp' && (
                <>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <IconButton onClick={() => setStep('phone')} size="small">
                      <ArrowBack sx={{ fontSize: 20 }} />
                    </IconButton>
                    <Typography sx={{ fontSize: 24, fontWeight: 700, color: '#1f1f1f' }}>Verify OTP</Typography>
                  </Box>

                  <Typography sx={{ fontSize: 14, color: '#747474', mb: 3 }}>
                    We&apos;ve sent a 6-digit code to <strong>+91 {phone}</strong>
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', mb: 3 }}>
                    {otp.map((digit, i) => (
                      <TextField
                        key={i}
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(i, e)}
                        inputRef={(el) => { otpRefs.current[i] = el; }}
                        inputProps={{ maxLength: 1, style: { textAlign: 'center', fontSize: 20, fontWeight: 700 } }}
                        sx={{
                          width: 48,
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '10px',
                            height: 52,
                          },
                        }}
                      />
                    ))}
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleVerifyOtp}
                    disabled={otp.some(d => !d)}
                    sx={{
                      bgcolor: '#452DFF',
                      borderRadius: '12px',
                      py: 1.5,
                      fontSize: 16,
                      fontWeight: 600,
                      textTransform: 'none',
                      mb: 2,
                    }}
                  >
                    Verify & Continue
                  </Button>

                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                    <Typography sx={{ fontSize: 14, color: '#9b9b9b' }}>Didn&apos;t receive code?</Typography>
                    <Typography
                      sx={{ fontSize: 14, color: '#452DFF', fontWeight: 600, cursor: 'pointer' }}
                      onClick={() => {}}
                    >
                      Resend OTP
                    </Typography>
                  </Box>

                  <Box sx={{ mt: 3 }}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => { setIsNewUser(true); setStep('register'); }}
                      sx={{
                        borderColor: '#e5e5e5',
                        color: '#747474',
                        borderRadius: '12px',
                        py: 1,
                        fontSize: 13,
                        textTransform: 'none',
                      }}
                    >
                      New here? Create an account
                    </Button>
                  </Box>
                </>
              )}

              {/* Step: Registration */}
              {step === 'register' && (
                <>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <IconButton onClick={() => setStep('otp')} size="small">
                      <ArrowBack sx={{ fontSize: 20 }} />
                    </IconButton>
                    <Typography sx={{ fontSize: 24, fontWeight: 700, color: '#1f1f1f' }}>Create Account</Typography>
                  </Box>

                  <Typography sx={{ fontSize: 14, color: '#747474', mb: 3 }}>
                    Complete your profile to get started.
                  </Typography>

                  <TextField
                    fullWidth
                    label="Full Name"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  />

                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={phone}
                    disabled
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Typography sx={{ fontSize: 14, color: '#9b9b9b' }}>+91</Typography>
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <Typography sx={{ fontSize: 12, color: '#0e9845', fontWeight: 600 }}>Verified</Typography>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  />

                  <TextField
                    fullWidth
                    label="Email (Optional)"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  />

                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      background: 'linear-gradient(187deg, rgba(59,33,255,0.95) 13.3%, #ff7d4a 85.1%)',
                      borderRadius: '12px',
                      py: 1.5,
                      fontSize: 16,
                      fontWeight: 700,
                      textTransform: 'none',
                    }}
                  >
                    Create Account
                  </Button>

                  <Typography sx={{ fontSize: 12, color: '#9b9b9b', textAlign: 'center', mt: 2, lineHeight: 1.5 }}>
                    By creating an account, you agree to our{' '}
                    <Box component="span" sx={{ color: '#452DFF', cursor: 'pointer' }}>Terms</Box>
                    {' '}and{' '}
                    <Box component="span" sx={{ color: '#452DFF', cursor: 'pointer' }}>Privacy Policy</Box>
                  </Typography>
                </>
              )}
            </CardContent>
          </Card>
        </Container>
      </Box>
    </main>
  );
}
