# Troubleshooting Guide

## "New Note" Error - Common Causes & Fixes

### 1. Database Tables Don't Exist ❌
**Error:** `relation "notes" does not exist` or `permission denied`

**Fix:**
1. Go to Supabase Dashboard > SQL Editor
2. Copy and run `supabase/migrations/001_initial_schema.sql`
3. Verify tables were created

### 2. RLS Policies Not Set Up ❌
**Error:** `new row violates row-level security policy`

**Fix:**
- The SQL migration includes all RLS policies
- Run the complete migration file
- Verify policies exist in Supabase Dashboard > Authentication > Policies

### 3. Environment Variables Missing ❌
**Error:** `Missing NEXT_PUBLIC_SUPABASE_URL` or similar

**Fix:**
1. Create `.env.local` file (see `ENV_LOCAL_CONTENTS.md`)
2. Add all required variables
3. Restart dev server: `npm run dev`

### 4. User Not Authenticated ❌
**Error:** `user_id is null` or `unauthorized`

**Fix:**
1. Make sure user is signed in
2. Check Supabase Auth is working
3. Verify `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct

### 5. Supabase Client Not Initialized ❌
**Error:** `Cannot read properties of undefined`

**Fix:**
1. Check `lib/supabaseClient.ts` exists
2. Verify environment variables are loaded
3. Check browser console for specific errors

## Step-by-Step Debugging

### Step 1: Check Environment Variables
```bash
# In your terminal, verify variables are loaded
echo $NEXT_PUBLIC_SUPABASE_URL
```

Or check in browser console:
```javascript
console.log(process.env.NEXT_PUBLIC_SUPABASE_URL)
```

### Step 2: Check Database Connection
1. Go to Supabase Dashboard
2. Check if tables exist: `notes`, `folders`, `tags`, `profiles`
3. If missing, run SQL migration

### Step 3: Check RLS Policies
1. Supabase Dashboard > Authentication > Policies
2. Verify policies exist for `notes` table:
   - Users can view own notes
   - Users can create own notes
   - Users can update own notes
   - Users can delete own notes

### Step 4: Test Database Directly
In Supabase SQL Editor, test:
```sql
-- Check if you can insert (replace with your user ID)
INSERT INTO notes (user_id, title, content)
VALUES ('your-user-id-here', 'Test', 'Content');
```

### Step 5: Check Browser Console
Open browser DevTools > Console
- Look for specific error messages
- Check Network tab for failed API calls
- Verify authentication tokens

## Quick Fix Checklist

- [ ] `.env.local` file exists with all variables
- [ ] SQL migration has been run
- [ ] User is authenticated (check Supabase Auth)
- [ ] Tables exist in Supabase
- [ ] RLS policies are active
- [ ] Dev server restarted after env changes
- [ ] Browser cache cleared

## Still Not Working?

1. **Check the exact error message** in browser console
2. **Check Supabase logs** in Dashboard > Logs
3. **Verify API routes** are working: `/api/notes`
4. **Test with Postman/curl** to isolate frontend vs backend issues

## Common Error Messages

| Error | Cause | Fix |
|-------|-------|-----|
| `relation "notes" does not exist` | Tables not created | Run SQL migration |
| `permission denied` | RLS blocking | Check RLS policies |
| `Missing environment variable` | .env.local missing | Create .env.local |
| `user_id is null` | Not authenticated | Sign in first |
| `Network error` | Supabase URL wrong | Check NEXT_PUBLIC_SUPABASE_URL |

