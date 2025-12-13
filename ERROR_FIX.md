# 🔧 Fix: "relation does not exist" Error

## The Error
```
ERROR: 42P01: relation "public.folders" does not exist
```

This means the **tables don't exist yet**. You need to create them first!

## ✅ Solution: Run This SQL File

### Use This File:
**`supabase/STEP_BY_STEP_SETUP.sql`**

This file:
1. ✅ Creates all tables (profiles, folders, notes, tags, note_tags, user_settings)
2. ✅ Enables Row Level Security
3. ✅ Creates all RLS policies (fixes create errors)
4. ✅ Sets up triggers and functions
5. ✅ Creates storage bucket
6. ✅ Creates indexes

## How to Use

1. **Go to Supabase Dashboard**
   - Navigate to your project
   - Click **SQL Editor** (left sidebar)

2. **Copy the SQL file**
   - Open `supabase/STEP_BY_STEP_SETUP.sql`
   - Copy the **ENTIRE** contents

3. **Paste and Run**
   - Paste into SQL Editor
   - Click **Run** button (or press Ctrl+Enter)

4. **Verify**
   - Go to **Database** > **Tables**
   - You should see all 6 tables:
     - ✅ profiles
     - ✅ folders
     - ✅ notes
     - ✅ tags
     - ✅ note_tags
     - ✅ user_settings

5. **Test**
   - Refresh your app
   - Sign in
   - Try creating a note ✅
   - Try creating a folder ✅

## Alternative: Two-Step Process

If you prefer to do it in steps:

### Step 1: Create Tables
Run: `supabase/CREATE_TABLES_FIRST.sql`

### Step 2: Fix Policies
Run: `supabase/FIX_RLS_POLICIES.sql`

## Why This Happens

The error occurs because:
- ❌ Tables don't exist in your database
- ❌ The SQL script tried to create policies on non-existent tables

The solution:
- ✅ Create tables first
- ✅ Then create policies
- ✅ Or use `STEP_BY_STEP_SETUP.sql` which does everything

## After Running

You should be able to:
- ✅ Create notes
- ✅ Create folders
- ✅ View your data
- ✅ Edit and delete notes/folders

---

**Recommended:** Use `supabase/STEP_BY_STEP_SETUP.sql` - it's the easiest and most complete solution!

