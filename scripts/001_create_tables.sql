-- O'quvchilar profili jadvali
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  school TEXT,
  grade INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fanlar jadvali
CREATE TABLE IF NOT EXISTS public.subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Savollar jadvali
CREATE TABLE IF NOT EXISTS public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_answer TEXT NOT NULL CHECK (correct_answer IN ('A', 'B', 'C', 'D')),
  difficulty TEXT DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Test natijalari jadvali
CREATE TABLE IF NOT EXISTS public.test_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id),
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  correct_answers INTEGER NOT NULL,
  incorrect_answers INTEGER NOT NULL,
  time_spent INTEGER NOT NULL, -- soniyalarda
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  is_disqualified BOOLEAN DEFAULT FALSE,
  disqualification_reason TEXT
);

-- Test sessiyalari (anti-cheating uchun)
CREATE TABLE IF NOT EXISTS public.test_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id),
  started_at TIMESTAMPTZ DEFAULT NOW(),
  ended_at TIMESTAMPTZ,
  tab_switches INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  is_disqualified BOOLEAN DEFAULT FALSE
);

-- RLS yoqish
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_sessions ENABLE ROW LEVEL SECURITY;

-- Profiles RLS policies
CREATE POLICY "Users can view their own profile" 
  ON public.profiles FOR SELECT 
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
  ON public.profiles FOR UPDATE 
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" 
  ON public.profiles FOR INSERT 
  WITH CHECK (auth.uid() = id);

-- Subjects RLS policies (hamma ko'rishi mumkin)
CREATE POLICY "Anyone can view subjects" 
  ON public.subjects FOR SELECT 
  USING (true);

-- Questions RLS policies (hamma ko'rishi mumkin)
CREATE POLICY "Anyone can view questions" 
  ON public.questions FOR SELECT 
  USING (true);

-- Test results RLS policies
CREATE POLICY "Users can view their own results" 
  ON public.test_results FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own results" 
  ON public.test_results FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Test sessions RLS policies
CREATE POLICY "Users can view their own sessions" 
  ON public.test_sessions FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sessions" 
  ON public.test_sessions FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sessions" 
  ON public.test_sessions FOR UPDATE 
  USING (auth.uid() = user_id);
