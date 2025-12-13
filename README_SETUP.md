# 🚀 NoteForge AI - Complete Setup Guide

## Why "New Note" Gives Error

**YES, it's a backend issue!** The error happens because:

1. **Database tables don't exist** - The `notes` table hasn't been created
2. **RLS policies missing** - Row Level Security isn't configured
3. **Environment variables not set** - Supabase connection not configured

## Quick Fix (3 Steps)

### Step 1: Create `.env.local` File
```bash
# Create the file
touch .env.local
```

Then copy contents from `ENV_LOCAL_CONTENTS.md` into `.env.local`

### Step 2: Run SQL Migration
1. Go to https://supabase.com/dashboard
2. Select your project: **NoteForge-AI**
3. Go to **SQL Editor**
4. Copy entire contents of `supabase/migrations/001_initial_schema.sql`
5. Paste and click **Run**

### Step 3: Restart Dev Server
```bash
npm run dev
```

## Complete File Structure

```
noteforge-ai/
├── .env.local                    # ⚠️ CREATE THIS (see ENV_LOCAL_CONTENTS.md)
├── .env.example                  # Template (safe to commit)
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql  # ✅ Run this in Supabase SQL Editor
├── ENV_LOCAL_CONTENTS.md         # 📋 Copy this to .env.local
├── SETUP_INSTRUCTIONS.md         # 📖 Full setup guide
├── TROUBLESHOOTING.md            # 🔧 Debug guide
└── API_KEYS.md                   # 🔑 All API keys documented
```

## What's in `.env.local`?

**Minimum Required:**
```bash
NEXT_PUBLIC_SUPABASE_URL="https://lvqpvjdpzbaeddodhfnv.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Full Setup (All Features):**
- Supabase (URL, Anon Key, Service Role, Database URL)
- Stripe (Publishable Key, Secret Key, Webhook Secret)
- OpenAI API Key
- Gemini API Key
- Google OAuth (Client ID, Secret)
- NextAuth (URL, Secret)

See `ENV_LOCAL_CONTENTS.md` for complete file.

## SQL Migration Contents

The migration file (`supabase/migrations/001_initial_schema.sql`) creates:

✅ **Tables:**
- `profiles` - User profiles with subscription status
- `notes` - User notes
- `folders` - Note folders
- `tags` - Note tags
- `note_tags` - Many-to-many relationship
- `user_settings` - User preferences

✅ **Security:**
- Row Level Security (RLS) enabled on all tables
- Policies for users to only access their own data
- Storage bucket policies for file uploads

✅ **Functions:**
- Auto-create profile on user signup
- Auto-update `updated_at` timestamps

## Verification Checklist

After setup, verify:

- [ ] `.env.local` exists with all variables
- [ ] SQL migration ran successfully
- [ ] Can see tables in Supabase Dashboard > Table Editor
- [ ] Can see RLS policies in Supabase Dashboard > Authentication > Policies
- [ ] Storage bucket `note-attachments` exists
- [ ] Dev server starts without errors
- [ ] Can sign up/login
- [ ] Can create a new note ✅

## Still Having Issues?

1. **Check browser console** for specific error messages
2. **Check Supabase logs** in Dashboard > Logs
3. **Verify environment variables** are loaded (restart dev server)
4. **See TROUBLESHOOTING.md** for detailed debugging

## Next Steps

Once "New Note" works:
1. Test creating notes
2. Test editing notes
3. Test adding tags
4. Test creating folders
5. Test file uploads
6. Test AI features (summarize/improve)

---

**Need Help?** Check:
- `SETUP_INSTRUCTIONS.md` - Step-by-step setup
- `TROUBLESHOOTING.md` - Common errors and fixes
- `ENV_LOCAL_CONTENTS.md` - Complete .env.local file
- `API_KEYS.md` - All API keys documentation

