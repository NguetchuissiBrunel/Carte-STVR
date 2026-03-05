-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  role TEXT CHECK (role IN ('patient', 'doctor')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create medical_records table
CREATE TABLE medical_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  blood_group TEXT,
  allergies TEXT[],
  critical_history TEXT[],
  treatments TEXT[],
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create consultations table
CREATE TABLE consultations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  doctor_id UUID REFERENCES profiles(id),
  date DATE DEFAULT CURRENT_DATE,
  reason TEXT,
  note TEXT,
  signature TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE medical_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can view their own profile, doctors can view any patient profile
CREATE POLICY "Users can view own profile" ON profiles 
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can create own profile" ON profiles 
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Medical Records: Users can view own, doctors can view and edit all
CREATE POLICY "Users can view own records" ON medical_records 
  FOR SELECT USING (auth.uid() = patient_id);

CREATE POLICY "Doctors can manage records" ON medical_records 
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'doctor'
    )
  );

-- Consultations: Users can view own, doctors can view and create all
CREATE POLICY "Users can view own consultations" ON consultations 
  FOR SELECT USING (auth.uid() = patient_id);

CREATE POLICY "Doctors can manage consultations" ON consultations 
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'doctor'
    )
  );
