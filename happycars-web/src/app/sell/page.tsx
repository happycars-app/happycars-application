'use client';

import { useState, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Chip,
  IconButton,
  Alert,
  Divider,
} from '@mui/material';
import {
  DirectionsCar,
  CameraAlt,
  CheckCircle,
  CloudUpload,
  Close,
  ArrowBack,
  ArrowForward,
  Info,
} from '@mui/icons-material';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const steps = ['Vehicle Details', 'Car Condition', 'Upload Photos', 'Review & Submit'];

const carBrands = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Honda', 'Toyota', 'Kia', 'Mahindra', 'Ford', 'Volkswagen', 'Skoda'];
const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'];
const transmissions = ['Manual', 'Automatic', 'AMT', 'CVT', 'DCT'];
const bodyTypes = ['Sedan', 'SUV', 'Hatchback', 'MPV', 'Coupe', 'Convertible'];
const conditions = ['Excellent', 'Good', 'Fair', 'Needs Work'];
const years = Array.from({ length: 15 }, (_, i) => (2025 - i).toString());

export default function SellPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [showValuation, setShowValuation] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    regNumber: '',
    brand: '',
    model: '',
    year: '',
    fuel: '',
    transmission: '',
    bodyType: '',
    mileage: '',
    owners: '1',
    condition: '',
    conditionNotes: '',
    phone: '',
    email: '',
    photos: [] as string[],
  });

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const valuationMin = '₹5,20,000';
  const valuationMax = '₹5,80,000';

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGetValuation = () => {
    if (!form.phone || !form.brand || !form.model || !form.year) return;
    setShowValuation(true);
  };

  const handlePhotoUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newPhotos = [...form.photos];
    for (let i = 0; i < files.length && newPhotos.length < 9; i++) {
      newPhotos.push(URL.createObjectURL(files[i]));
    }
    setForm({ ...form, photos: newPhotos });
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setForm({ ...form, photos: form.photos.filter((_, i) => i !== index) });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main>
        <Navbar />
        <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
          <Box sx={{ width: 80, height: 80, borderRadius: '50%', bgcolor: '#eaf9e9', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
            <CheckCircle sx={{ fontSize: 44, color: '#0e9845' }} />
          </Box>
          <Typography sx={{ fontSize: 28, fontWeight: 700, color: '#1f1f1f', mb: 1.5 }}>
            Submission Received!
          </Typography>
          <Typography sx={{ fontSize: 16, color: '#747474', mb: 1, lineHeight: 1.6 }}>
            Our team will review your car details and contact you within 24 hours.
          </Typography>
          <Typography sx={{ fontSize: 14, color: '#9b9b9b', mb: 4 }}>
            You can check your submission status anytime from your account.
          </Typography>

          <Card sx={{ borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', mb: 3, textAlign: 'left' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography sx={{ fontSize: 16, fontWeight: 600, color: '#242424', mb: 2 }}>Submission Summary</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {[
                  ['Vehicle', `${form.brand} ${form.model} ${form.year}`],
                  ['Registration', form.regNumber || 'TN-01-AB-1234'],
                  ['Estimated Value', `${valuationMin} - ${valuationMax}`],
                  ['Photos Uploaded', `${form.photos.length} photos`],
                  ['Status', 'Pending Review'],
                ].map(([label, value]) => (
                  <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.75 }}>
                    <Typography sx={{ fontSize: 14, color: '#747474' }}>{label}</Typography>
                    <Typography sx={{ fontSize: 14, fontWeight: 600, color: label === 'Status' ? '#FF7D4A' : '#242424' }}>{value}</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button href="/" variant="outlined" sx={{ borderColor: '#452DFF', color: '#452DFF', borderRadius: '8px', textTransform: 'none', fontWeight: 600, px: 3 }}>
              Go Home
            </Button>
            <Button href="/used-cars" variant="contained" sx={{ bgcolor: '#452DFF', borderRadius: '8px', textTransform: 'none', fontWeight: 600, px: 3 }}>
              Browse Cars
            </Button>
          </Box>
        </Container>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <Box sx={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', py: { xs: 5, md: 7 }, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography sx={{ fontSize: { xs: 28, md: 40 }, fontWeight: 700, color: '#fff', lineHeight: 1.2, mb: 1.5 }}>
            Sell Your Car with Confidence
          </Typography>
          <Typography sx={{ fontSize: { xs: 14, md: 18 }, color: 'rgba(255,255,255,0.7)', mb: 0.5 }}>
            Free submission. Instant valuation. We handle everything.
          </Typography>
          <Typography sx={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>
            Happy Cars takes your car to our showroom network and finds the best buyer for you.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Valuation Section - Before stepper */}
        {!showValuation && (
          <Card sx={{ borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.06)', mb: 4, overflow: 'visible' }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: '#452DFF12', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <DirectionsCar sx={{ color: '#452DFF', fontSize: 24 }} />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: 20, fontWeight: 700, color: '#1f1f1f' }}>Get Instant Valuation</Typography>
                  <Typography sx={{ fontSize: 14, color: '#747474' }}>Enter your vehicle details for a free estimate</Typography>
                </Box>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Vehicle Registration Number"
                    placeholder="e.g. TN-01-AB-1234"
                    value={form.regNumber}
                    onChange={handleChange('regNumber')}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    placeholder="Enter your mobile number"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    required
                    inputProps={{ type: 'tel' }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email (Optional)"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange('email')}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="Brand"
                    value={form.brand}
                    onChange={handleChange('brand')}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  >
                    {carBrands.map((b) => <MenuItem key={b} value={b}>{b}</MenuItem>)}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Model"
                    placeholder="e.g. City, Creta, Swift"
                    value={form.model}
                    onChange={handleChange('model')}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>
                <Grid item xs={6} sm={4}>
                  <TextField
                    fullWidth
                    select
                    label="Year"
                    value={form.year}
                    onChange={handleChange('year')}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  >
                    {years.map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
                  </TextField>
                </Grid>
                <Grid item xs={6} sm={4}>
                  <TextField
                    fullWidth
                    label="Mileage (km)"
                    placeholder="e.g. 45000"
                    value={form.mileage}
                    onChange={handleChange('mileage')}
                    inputProps={{ inputMode: 'numeric' }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    select
                    label="Fuel Type"
                    value={form.fuel}
                    onChange={handleChange('fuel')}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                  >
                    {fuelTypes.map((f) => <MenuItem key={f} value={f}>{f}</MenuItem>)}
                  </TextField>
                </Grid>
              </Grid>

              <Button
                fullWidth
                variant="contained"
                onClick={handleGetValuation}
                sx={{
                  mt: 3,
                  background: 'linear-gradient(187deg, rgba(59,33,255,0.95) 13.3%, #ff7d4a 85.1%)',
                  borderRadius: '10px',
                  py: 1.5,
                  fontSize: 16,
                  fontWeight: 700,
                  textTransform: 'none',
                }}
              >
                Get Free Valuation
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Valuation Result */}
        {showValuation && activeStep === 0 && (
          <>
            <Card sx={{ borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', mb: 3, border: '1px solid #eaf9e9' }}>
              <CardContent sx={{ p: { xs: 3, md: 4 }, textAlign: 'center' }}>
                <Chip label="Estimated Valuation" sx={{ bgcolor: '#eaf9e9', color: '#0e9845', fontWeight: 600, mb: 2 }} />
                <Typography sx={{ fontSize: { xs: 32, md: 42 }, fontWeight: 700, color: '#1f1f1f', mb: 0.5 }}>
                  {valuationMin} - {valuationMax}
                </Typography>
                <Typography sx={{ fontSize: 14, color: '#747474', mb: 2 }}>
                  Based on {form.brand || 'your car'} {form.model} {form.year} • {form.mileage || '45,000'} km • {form.fuel || 'Petrol'}
                </Typography>

                <Alert
                  severity="info"
                  icon={<Info sx={{ fontSize: 18 }} />}
                  sx={{ borderRadius: '10px', textAlign: 'left', fontSize: 13, mb: 2 }}
                >
                  This is an estimated valuation based on market data. Final price may vary after physical inspection.
                </Alert>

                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                  {[
                    { label: 'Market Trend', value: 'Stable', color: '#0e9845' },
                    { label: 'Demand', value: 'High', color: '#452DFF' },
                    { label: 'Depreciation', value: '~12%/yr', color: '#FF7D4A' },
                  ].map((item) => (
                    <Box key={item.label} sx={{ textAlign: 'center', px: 2 }}>
                      <Typography sx={{ fontSize: 18, fontWeight: 700, color: item.color }}>{item.value}</Typography>
                      <Typography sx={{ fontSize: 12, color: '#9b9b9b' }}>{item.label}</Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>

            <Typography sx={{ fontSize: 14, color: '#747474', textAlign: 'center', mb: 3 }}>
              Want to sell through Happy Cars? Complete the submission below and our team will handle everything.
            </Typography>
          </>
        )}

        {/* Stepper - only after valuation */}
        {showValuation && (
          <>
            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel
                    sx={{
                      '& .MuiStepLabel-label': { fontSize: 13, fontWeight: 500 },
                      '& .Mui-active': { color: '#452DFF !important' },
                      '& .Mui-completed': { color: '#0e9845 !important' },
                    }}
                  >
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            <Card sx={{ borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', mb: 3 }}>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                {/* Step 0: Vehicle Details */}
                {activeStep === 0 && (
                  <>
                    <Typography sx={{ fontSize: 18, fontWeight: 700, color: '#1f1f1f', mb: 2 }}>Vehicle Details</Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth select label="Brand" value={form.brand} onChange={handleChange('brand')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}>
                          {carBrands.map((b) => <MenuItem key={b} value={b}>{b}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Model" value={form.model} onChange={handleChange('model')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }} />
                      </Grid>
                      <Grid item xs={6} sm={4}>
                        <TextField fullWidth select label="Year" value={form.year} onChange={handleChange('year')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}>
                          {years.map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={6} sm={4}>
                        <TextField fullWidth select label="Fuel Type" value={form.fuel} onChange={handleChange('fuel')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}>
                          {fuelTypes.map((f) => <MenuItem key={f} value={f}>{f}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField fullWidth select label="Transmission" value={form.transmission} onChange={handleChange('transmission')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}>
                          {transmissions.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField fullWidth select label="Body Type" value={form.bodyType} onChange={handleChange('bodyType')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}>
                          {bodyTypes.map((b) => <MenuItem key={b} value={b}>{b}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={6} sm={4}>
                        <TextField fullWidth label="Mileage (km)" value={form.mileage} onChange={handleChange('mileage')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }} />
                      </Grid>
                      <Grid item xs={6} sm={4}>
                        <TextField fullWidth select label="Number of Owners" value={form.owners} onChange={handleChange('owners')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}>
                          {['1', '2', '3', '4+'].map((o) => <MenuItem key={o} value={o}>{o === '4+' ? '4 or more' : `${o} owner${o === '1' ? '' : 's'}`}</MenuItem>)}
                        </TextField>
                      </Grid>
                      <Grid item xs={12}>
                        <TextField fullWidth label="Registration Number" value={form.regNumber} onChange={handleChange('regNumber')} sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }} />
                      </Grid>
                    </Grid>
                  </>
                )}

                {/* Step 1: Car Condition */}
                {activeStep === 1 && (
                  <>
                    <Typography sx={{ fontSize: 18, fontWeight: 700, color: '#1f1f1f', mb: 2 }}>Car Condition</Typography>
                    <Typography sx={{ fontSize: 14, color: '#747474', mb: 2 }}>Help us understand your car&apos;s current condition.</Typography>

                    <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#242424', mb: 1.5 }}>Overall Condition</Typography>
                    <Box sx={{ display: 'flex', gap: 1.5, mb: 3, flexWrap: 'wrap' }}>
                      {conditions.map((c) => (
                        <Chip
                          key={c}
                          label={c}
                          onClick={() => setForm({ ...form, condition: c })}
                          sx={{
                            bgcolor: form.condition === c ? '#452DFF' : '#f8f8f8',
                            color: form.condition === c ? '#fff' : '#242424',
                            fontWeight: 500, fontSize: 14, py: 2.5, px: 1,
                            '&:hover': { bgcolor: form.condition === c ? '#3421CC' : '#f0f0f0' },
                          }}
                        />
                      ))}
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#242424', mb: 1.5 }}>Additional Notes</Typography>
                    <TextField
                      fullWidth
                      multiline
                      rows={4}
                      placeholder="Describe any dents, scratches, mechanical issues, recent servicing, or modifications..."
                      value={form.conditionNotes}
                      onChange={handleChange('conditionNotes')}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
                    />

                    <Box sx={{ mt: 3, display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                      {['Service history available', 'Insurance active', 'No accidents', 'Original paint'].map((tag) => (
                        <Chip key={tag} label={tag} variant="outlined" sx={{ borderColor: '#ddd', fontSize: 13 }} />
                      ))}
                    </Box>
                  </>
                )}

                {/* Step 2: Upload Photos */}
                {activeStep === 2 && (
                  <>
                    <Typography sx={{ fontSize: 18, fontWeight: 700, color: '#1f1f1f', mb: 0.5 }}>Upload Photos</Typography>
                    <Typography sx={{ fontSize: 14, color: '#747474', mb: 3 }}>
                      Minimum 3 photos, maximum 9. Include exterior, interior, dashboard, engine, and documents.
                    </Typography>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ display: 'none' }}
                      onChange={handleFileChange}
                    />
                    <Box
                      onClick={handlePhotoUpload}
                      sx={{
                        border: '2px dashed #ccc',
                        borderRadius: '12px',
                        py: 5,
                        textAlign: 'center',
                        cursor: 'pointer',
                        mb: 3,
                        bgcolor: '#fafafa',
                        transition: 'all 0.2s',
                        '&:hover': { borderColor: '#452DFF', bgcolor: '#f8f8ff' },
                      }}
                    >
                      <CloudUpload sx={{ fontSize: 40, color: '#9b9b9b', mb: 1 }} />
                      <Typography sx={{ fontSize: 16, fontWeight: 600, color: '#242424' }}>Click to upload photos</Typography>
                      <Typography sx={{ fontSize: 13, color: '#9b9b9b' }}>JPG, PNG up to 10MB each</Typography>
                    </Box>

                    {form.photos.length > 0 && (
                      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5 }}>
                        {form.photos.map((photo, i) => (
                          <Box
                            key={i}
                            sx={{
                              position: 'relative',
                              height: 120,
                              borderRadius: '10px',
                              overflow: 'hidden',
                              bgcolor: '#f0f0f0',
                            }}
                          >
                            <Box component="img" src={photo} alt={`Photo ${i + 1}`} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <IconButton
                              size="small"
                              onClick={() => removePhoto(i)}
                              sx={{ position: 'absolute', top: 4, right: 4, bgcolor: '#fff', width: 24, height: 24, '&:hover': { bgcolor: '#fee' } }}
                            >
                              <Close sx={{ fontSize: 14 }} />
                            </IconButton>
                          </Box>
                        ))}
                      </Box>
                    )}

                    <Typography sx={{ fontSize: 13, color: form.photos.length >= 3 ? '#0e9845' : '#FF7D4A', mt: 2, fontWeight: 500 }}>
                      {form.photos.length}/9 photos uploaded {form.photos.length < 3 && `(${3 - form.photos.length} more required)`}
                    </Typography>
                  </>
                )}

                {/* Step 3: Review & Submit */}
                {activeStep === 3 && (
                  <>
                    <Typography sx={{ fontSize: 18, fontWeight: 700, color: '#1f1f1f', mb: 2 }}>Review Your Submission</Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {[
                        { title: 'Vehicle', items: [['Brand', form.brand], ['Model', form.model], ['Year', form.year], ['Fuel', form.fuel], ['Transmission', form.transmission]] },
                        { title: 'Condition', items: [['Overall', form.condition], ['Notes', form.conditionNotes || 'None']] },
                        { title: 'Contact', items: [['Phone', form.phone], ['Email', form.email || 'Not provided']] },
                      ].map((section) => (
                        <Box key={section.title}>
                          <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#452DFF', mb: 1 }}>{section.title}</Typography>
                          {section.items.map(([label, value]) => (
                            <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                              <Typography sx={{ fontSize: 14, color: '#747474' }}>{label}</Typography>
                              <Typography sx={{ fontSize: 14, fontWeight: 500, color: '#242424', maxWidth: '60%', textAlign: 'right' }}>{value || '—'}</Typography>
                            </Box>
                          ))}
                          <Divider sx={{ my: 1 }} />
                        </Box>
                      ))}

                      <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#452DFF', mb: 1 }}>Photos ({form.photos.length})</Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          {form.photos.map((photo, i) => (
                            <Box key={i} sx={{ width: 60, height: 45, borderRadius: '6px', overflow: 'hidden', bgcolor: '#f0f0f0' }}>
                              <Box component="img" src={photo} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    </Box>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button
                disabled={activeStep === 0}
                onClick={() => setActiveStep((s) => s - 1)}
                startIcon={<ArrowBack />}
                sx={{ color: '#747474', textTransform: 'none', fontWeight: 600 }}
              >
                Previous
              </Button>

              {activeStep < steps.length - 1 ? (
                <Button
                  variant="contained"
                  onClick={() => {
                    if (activeStep === 0 && (!form.brand || !form.model || !form.year)) return;
                    if (activeStep === 1 && !form.condition) return;
                    if (activeStep === 2 && form.photos.length < 3) return;
                    setActiveStep((s) => s + 1);
                  }}
                  endIcon={<ArrowForward />}
                  sx={{ bgcolor: '#452DFF', borderRadius: '10px', textTransform: 'none', fontWeight: 600, px: 4 }}
                >
                  Continue
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  sx={{
                    background: 'linear-gradient(187deg, rgba(59,33,255,0.95) 13.3%, #ff7d4a 85.1%)',
                    borderRadius: '10px',
                    textTransform: 'none',
                    fontWeight: 700,
                    px: 5,
                    py: 1.25,
                    fontSize: 16,
                  }}
                >
                  Submit Car
                </Button>
              )}
            </Box>
          </>
        )}

        {/* How It Works */}
        <Box sx={{ mt: 6, mb: 4 }}>
          <Typography sx={{ fontSize: 24, fontWeight: 700, color: '#1f1f1f', textAlign: 'center', mb: 3 }}>
            How It Works
          </Typography>
          <Grid container spacing={3}>
            {[
              { step: '1', title: 'Submit Your Car', desc: 'Fill in your car details and upload photos. Get an instant valuation estimate.', icon: <DirectionsCar /> },
              { step: '2', title: 'We Verify & Approve', desc: 'Our team reviews your submission and contacts you to verify details.', icon: <CheckCircle /> },
              { step: '3', title: 'We Handle the Sale', desc: 'Your car goes to our showroom. We find the best buyer and handle everything.', icon: <CameraAlt /> },
            ].map((item) => (
              <Grid item xs={12} md={4} key={item.step}>
                <Box sx={{ textAlign: 'center', p: 3 }}>
                  <Box sx={{ width: 56, height: 56, borderRadius: '14px', bgcolor: '#452DFF12', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2, color: '#452DFF' }}>
                    {item.icon}
                  </Box>
                  <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1f1f1f', mb: 0.5 }}>{item.title}</Typography>
                  <Typography sx={{ fontSize: 14, color: '#747474', lineHeight: 1.5 }}>{item.desc}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      <Footer />
    </main>
  );
}
