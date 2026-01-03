-- Fanlar qo'shish
INSERT INTO public.subjects (name, description) VALUES
  ('Matematika', 'Matematik savol va masalalar'),
  ('Ona tili', 'O''zbek tili grammatikasi va adabiyoti'),
  ('Ingliz tili', 'Ingliz tili grammatikasi va lug''ati'),
  ('Tarix', 'O''zbekiston va jahon tarixi'),
  ('Geografiya', 'Yer sharining geografiyasi'),
  ('Fizika', 'Fizika qonunlari va tajribalar'),
  ('Kimyo', 'Kimyoviy elementlar va reaksiyalar'),
  ('Biologiya', 'Tirik organizmlar va ekologiya')
ON CONFLICT (name) DO NOTHING;

-- Matematika savollari
INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  '2 + 2 = ?',
  '3',
  '4',
  '5',
  '6',
  'B',
  'easy'
FROM public.subjects WHERE name = 'Matematika';

INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  '15 × 3 = ?',
  '35',
  '40',
  '45',
  '50',
  'C',
  'easy'
FROM public.subjects WHERE name = 'Matematika';

INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  '√144 = ?',
  '10',
  '11',
  '12',
  '13',
  'C',
  'medium'
FROM public.subjects WHERE name = 'Matematika';

INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  'x² - 5x + 6 = 0 tenglamaning ildizlari yig''indisi qancha?',
  '3',
  '4',
  '5',
  '6',
  'C',
  'hard'
FROM public.subjects WHERE name = 'Matematika';

-- Ona tili savollari
INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  'Fe''l so''z turkumi qaysi savolga javob beradi?',
  'Kim? Nima?',
  'Nima qilmoq?',
  'Qanday?',
  'Qayerda?',
  'B',
  'easy'
FROM public.subjects WHERE name = 'Ona tili';

INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  'O''zbek tilida nechta unli harf bor?',
  '5',
  '6',
  '7',
  '8',
  'B',
  'easy'
FROM public.subjects WHERE name = 'Ona tili';

-- Ingliz tili savollari
INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  'She ___ to school every day.',
  'go',
  'goes',
  'going',
  'went',
  'B',
  'easy'
FROM public.subjects WHERE name = 'Ingliz tili';

INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  'What is the past tense of "buy"?',
  'buyed',
  'bought',
  'buys',
  'buying',
  'B',
  'medium'
FROM public.subjects WHERE name = 'Ingliz tili';

-- Tarix savollari
INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  'O''zbekiston mustaqillikka qachon erishdi?',
  '1989 yil',
  '1990 yil',
  '1991 yil',
  '1992 yil',
  'C',
  'easy'
FROM public.subjects WHERE name = 'Tarix';

INSERT INTO public.questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty)
SELECT 
  id,
  'Amir Temur nechanchi yilda tug''ilgan?',
  '1336',
  '1340',
  '1350',
  '1360',
  'A',
  'medium'
FROM public.subjects WHERE name = 'Tarix';
