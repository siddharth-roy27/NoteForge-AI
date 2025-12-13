# 🔧 Fix: "column folder_id does not exist" Error

## The Problem
You're trying to create the `notes` table with a foreign key to `folders`, but the `folders` table doesn't exist yet!

**Error:** `ERROR: 42703: column "folder_id" does not exist`

This happens because PostgreSQL needs the `folders` table to exist **before** you can reference it in the `notes` table.

## ✅ Solution

### Option 1: Quick Fix (Just Notes & Folders)
Use: **`supabase/FIX_NOTES_TABLE.sql`**

This file:
1. Creates `folders` table FIRST
2. Then creates `notes` table (can now reference folders)
3. Sets up RLS policies for both
4. Creates triggers and indexes

### Option 2: Complete Setup (All Tables)
Use: **`supabase/CREATE_ALL_TABLES_CORRECT_ORDER.sql`**

This creates everything in the correct order:
1. Profiles, user_settings, tags (no dependencies)
2. Folders (needed by notes)
3. Notes (depends on folders)
4. Note_tags (depends on notes and tags)
5. All RLS policies
6. Triggers, functions, storage

## How to Use

1. **Go to Supabase Dashboard > SQL Editor**
2. **Copy the entire contents** of one of the SQL files above
3. **Paste and Run**
4. **Done!**

## Why This Happens

Tables must be created in order when there are foreign key dependencies:

```
❌ Wrong Order:
1. Create notes (references folders) ← ERROR! folders doesn't exist
2. Create folders

✅ Correct Order:
1. Create folders
2. Create notes (can now reference folders) ← Works!
```

## After Running

- ✅ `folders` table exists
- ✅ `notes` table exists with `folder_id` column
- ✅ Foreign key relationship works
- ✅ RLS policies allow creating notes/folders
- ✅ Everything should work!

---

**Recommended:** Use `supabase/CREATE_ALL_TABLES_CORRECT_ORDER.sql` for complete setup!

