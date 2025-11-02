# CMS Setup Instructions - Plus 2 Burgers

## Authentication Options for Amir & Ali

You have 3 options for letting them access the CMS:

---

## ⭐ Option 1: Open Registration (Easiest - Recommended)

**Setup:**
1. Enable Netlify Identity (in Netlify dashboard)
2. Turn ON "Open registration"
3. Add email confirmation requirement
4. Amir & Ali create their own accounts at `/admin/`

**Pros:**
- They control their own accounts
- No invitation emails needed
- They can use any email they want
- Can add multiple team members easily

**Cons:**
- Anyone can register (but you can disable after they sign up)
- Need to monitor who registers

**How owners access:**
1. Go to `https://plus2burgers.com/admin/`
2. Click "Sign up"
3. Enter their email and create password
4. Confirm email
5. Log in and start editing

**Security:** After they register, go back and disable "Open registration" to lock it down.

---

## 🎯 Option 2: Google/Facebook OAuth (User-Friendly)

**Setup:**
1. Enable Netlify Identity
2. Configure external providers (Google, GitHub, GitLab, Bitbucket)
3. They log in with existing accounts

**Pros:**
- No passwords to remember
- Secure OAuth authentication
- One-click login
- Can't forget password

**Cons:**
- Requires OAuth app setup for each provider
- Google: Need Google Cloud project
- Facebook: Need Facebook Developer app
- More complex initial setup

**How to enable Google Auth:**

1. **In Google Cloud Console:**
   - Create new project: "Plus 2 Burgers CMS"
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Authorized redirect URI: `https://plus2burgers.com/.netlify/identity/callback`
   - Get Client ID and Client Secret

2. **In Netlify:**
   - Site settings → Identity → External providers
   - Enable Google
   - Add Client ID and Client Secret
   - Save

3. **Owners log in:**
   - Go to `/admin/`
   - Click "Continue with Google"
   - Select their Google account
   - Done!

---

## 🔐 Option 3: Pre-Created Account (You Set It Up)

**Setup:**
1. Enable Netlify Identity
2. Create account manually in Netlify dashboard
3. Set temporary password
4. Give them credentials
5. They change password on first login

**Pros:**
- You control initial access
- No public registration
- Simple for owners

**Cons:**
- They need to change password
- You have to create accounts manually

**How to set up:**

1. **In Netlify Dashboard:**
   - Go to Identity tab
   - Click "Invite users"
   - Enter: `plus2burgers@gmail.com`
   - They get email with setup link

2. **Alternative - Manual account:**
   - Identity → "Add user manually"
   - Email: `plus2burgers@gmail.com`
   - Set temporary password: `Plus2Burgers2025!`
   - Check "Send invite email" or send them credentials manually

3. **They log in:**
   - Go to `/admin/`
   - Email: `plus2burgers@gmail.com`
   - Password: `Plus2Burgers2025!`
   - Prompted to change password immediately

---

## 📧 Option 4: Email-Only Magic Links (No Passwords!)

**Setup:**
1. Enable Netlify Identity
2. Configure email-only authentication
3. They get login link via email each time

**Pros:**
- No passwords to remember/manage
- Very secure
- Simple for users

**Cons:**
- Need email access every time
- Slower login process
- Email delivery delays

**How it works:**
1. They go to `/admin/`
2. Enter email address
3. Get "magic link" email
4. Click link to log in
5. No password needed

---

## 🎯 Recommended Setup for Plus 2 Burgers:

### **Best Option: Google OAuth**

**Why:**
- Amir & Ali likely have Gmail (plus2burgers@gmail.com)
- One-click login
- No passwords to manage
- Secure and fast

**Setup Steps:**

1. **Enable Netlify Identity** (Comet does this)
2. **Configure Google OAuth** (requires Google Cloud setup)
3. **Test login** at `/admin/`
4. **Done!**

### **Fallback Option: Open Registration → Lock Down**

**Why:**
- Easiest to set up
- No external OAuth setup needed
- They create account once
- Then you disable public signup

**Setup Steps:**

1. Enable Netlify Identity
2. Turn ON "Open registration"
3. Tell Amir & Ali to go to `/admin/` and sign up
4. After they register, turn OFF "Open registration"
5. Done!

---

## Complete Setup Guide for Netlify

**Step 1: Enable Identity**
```
Netlify Dashboard → Site → Settings → Identity → Enable Identity
```

**Step 2: Configure Registration**

For **Open Registration** approach:
```
Identity → Settings & usage → Registration preferences
→ Select: Open
→ Enable: Email confirmation required
```

For **Invite Only** approach:
```
Identity → Settings & usage → Registration preferences
→ Select: Invite only
```

For **Google OAuth** approach:
```
Identity → Settings & usage → External providers
→ Add provider: Google
→ Enter Client ID and Client Secret (from Google Cloud)
```

**Step 3: Enable Git Gateway**
```
Identity → Services → Git Gateway
→ Click "Enable Git Gateway"
→ This lets CMS save content changes
```

**Step 4: Invite or Open Signup**

If invite only:
```
Identity → Invite users
→ Email: plus2burgers@gmail.com
→ Send invite
```

If open registration:
```
Tell owners to:
1. Visit https://plus2burgers.com/admin/
2. Click "Sign up"
3. Create account
Then you disable open registration
```

---

## Default Credentials Option (Not Recommended)

You asked about default username/password. Here's why it's NOT ideal:

**Problems:**
- Shared credentials = security risk
- If they don't change it, anyone could access
- Can't track who made changes
- Against security best practices

**If you MUST do this:**

1. Create account: `admin@plus2burgers.com`
2. Password: `ChangeMe2025!` (temporary)
3. Force password change on first login
4. Share credentials securely (not via email)

**Better alternative:** Use any of the 4 options above instead!

---

## Summary Comparison

| Method | Setup Difficulty | User Experience | Security | Recommended? |
|--------|-----------------|-----------------|----------|--------------|
| Open Registration | ⭐ Easy | ⭐⭐⭐ Good | ⭐⭐ Medium | ✅ Yes (then lock) |
| Google OAuth | ⭐⭐⭐ Complex | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐⭐⭐⭐ Excellent | ✅ Yes (if time) |
| Invite Only | ⭐⭐ Medium | ⭐⭐⭐ Good | ⭐⭐⭐⭐ Good | ✅ Yes |
| Magic Links | ⭐⭐ Medium | ⭐⭐ Fair | ⭐⭐⭐⭐ Good | Maybe |
| Default Password | ⭐ Easy | ⭐ Poor | ⭐ Poor | ❌ No |

---

## My Recommendation for You:

**For Plus 2 Burgers (Amir & Ali):**
1. Start with **Open Registration** (quick to set up)
2. Have them create accounts this week
3. Lock it down after they register
4. Later upgrade to Google OAuth if they want

**For Bean Brewed (Carly):**
Same approach - open registration → lock down

**Why this approach:**
- Gets them up and running FAST
- No complex OAuth setup needed initially
- They control their own passwords
- You can upgrade to OAuth later
- More secure than default passwords

---

## What to Tell Owners:

**Email template:**

---

Subject: Your New Website Admin Access! 🎉

Hi Amir & Ali!

Your Plus 2 Burgers website is live with an easy content editor!

**To access your admin panel:**

1. Go to: https://plus2burgers.com/admin/
2. Click "Sign up" to create your account
3. Use: plus2burgers@gmail.com (or any email you prefer)
4. Create a secure password
5. Confirm your email
6. Log back in and start editing!

**What you can edit:**
- All text on the website
- Menu items (add/edit/remove)
- Prices
- Hours
- Contact info
- Photos

Check out the OWNER-GUIDE.md for full instructions!

Questions? We're here to help!

---

Send this after Netlify Identity is enabled!

---

*Last updated: October 2025*
