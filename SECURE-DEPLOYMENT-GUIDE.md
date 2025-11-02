# Secure Deployment Guide - Invite-Only Access

## Owner-Managed Authentication Setup

This approach gives owners full control over who can access the admin panel, without requiring developer intervention.

---

## Why Invite-Only (Not Open Registration)?

**Invite-Only:**
- ✅ Owners control all access
- ✅ More secure (no random signups)
- ✅ Owners can invite/remove users themselves
- ✅ No need to "lock down" later
- ✅ Professional approach

**Open Registration (Not Recommended):**
- ❌ Anyone can discover and sign up
- ❌ Need to monitor and delete unwanted accounts
- ❌ Security risk
- ❌ Need to disable after first signup

---

## Deployment Steps (For Comet)

### Phase 1: Deploy Site with CMS

```bash
# Upload to Netlify
Location: /Users/mrtungsten/Documents/Projects/Tungsten/plus2burgers-website/dist
Method: Drag & drop to Netlify site
```

**Verify:** `/admin/` and homepage login button load

---

### Phase 2: Enable Netlify Identity

1. Netlify Dashboard → Site Settings → Identity
2. Click **"Enable Identity"**
3. Confirm enabled

---

### Phase 3: Configure Invite-Only (IMPORTANT)

1. Identity → Settings & usage → Registration preferences
2. Select: **"Invite only"** (NOT "Open")
3. Enable: ✓ **"Email confirmation required"**
4. Save

**Why:** This gives owners complete control over access.

---

### Phase 4: Enable Git Gateway

1. Identity → Services → Git Gateway
2. Click **"Enable Git Gateway"**
3. Confirm enabled

**Why:** Allows CMS to save content changes.

---

### Phase 5: Invite First Owner

1. Identity tab → Click **"Invite users"**
2. Enter email: `plus2burgers@gmail.com`
3. Click **"Send invitation"**
4. Amir or Ali receives invitation email
5. They click link, set password, done!

**Note:** Send invitation to BOTH owners if they want separate accounts:
- First invitation: `plus2burgers@gmail.com`
- Second invitation: `amir@plus2burgers.com` (if separate email)

---

### Phase 6: Owner Creates Account

**What Amir & Ali Do:**

1. Check email for Netlify invitation
2. Click "Accept the invite"
3. Create secure password
4. Confirm email
5. Go to site homepage
6. Click "🔐 Owner Login" in footer
7. Log in with email + password
8. Click "Go to Admin Panel"
9. Start editing content!

---

### Phase 7: Give Owners Netlify Dashboard Access (Optional)

**Two Options:**

**Option A: Share Netlify Login** (Simpler)
- Give them login to your Netlify account
- They can invite users via Identity tab
- You still control the account

**Option B: Transfer Site Ownership** (Recommended)
- Create Netlify account for them
- Transfer site ownership to their account
- They have full control
- You can still access if needed

**For Option B:**
1. They create Netlify account: `plus2burgers@gmail.com`
2. Netlify Dashboard → Site settings → General
3. Scroll to "Transfer site"
4. Enter their email
5. They accept transfer
6. Done! They own it.

---

## Fix DNS (Critical)

**Current Problem:** DNS still points to Squarespace

**Fix in Squarespace:**

1. Login: tung.nguyen@hwinnwin.com
2. Domains → plus2burgers.com → DNS Settings
3. **Delete** all A records (198.x.x.x IPs)
4. **Add** A record:
   - Host: `@`
   - Value: `75.2.60.5`
   - TTL: 3600
5. **Verify** CNAME:
   - Host: `www`
   - Value: `[NETLIFY-SITE-NAME].netlify.app`
6. Save

**Verify:**
```bash
dig plus2burgers.com +short
# Should show: 75.2.60.5
```

---

## How Owners Manage Users (Self-Service)

### Invite a New User

**Owners do this themselves:**

1. Log in to Netlify: https://app.netlify.com
2. Go to their site → Identity tab
3. Click **"Invite users"**
4. Enter email address
5. Click **"Send invitation"**
6. New user gets email, sets password, done!

**No developer needed!**

### Remove a User

1. Identity tab → Find user
2. Click their email
3. Click **"Delete user"**
4. Confirm
5. They lose access immediately

### View All Users

- Identity tab shows everyone
- Last login time
- Email addresses
- Status (active/pending)

---

## Owner Access Scenarios

### Scenario 1: "We hired a menu manager"

**Owner does:**
1. Netlify → Identity → Invite users
2. Enter: `manager@email.com`
3. Manager gets email, sets password
4. Manager can now edit content

**When manager leaves:**
- Delete their account
- Access revoked immediately

---

### Scenario 2: "We have two partners who both need access"

**Owner does:**
1. Invite: `amir@plus2burgers.com`
2. Invite: `ali@plus2burgers.com`
3. Both get separate accounts
4. Both can edit independently

---

### Scenario 3: "Someone forgot password"

**They do it themselves:**
1. Homepage → "🔐 Owner Login"
2. Click "Forgot password?"
3. Enter email
4. Get reset link
5. Set new password

**No owner intervention needed!**

---

## Security Checklist

- [x] Registration set to "Invite only"
- [x] Email confirmation required
- [x] Git Gateway enabled
- [x] Strong passwords enforced
- [x] Owners know how to invite/remove users
- [x] First admin account created
- [x] Owners have Netlify dashboard access (or site transferred)

---

## Email Template for Owners

**Subject:** Plus 2 Burgers - Your Admin Access Setup

```
Hi Amir & Ali!

Your Plus 2 Burgers website admin is ready!

CHECK YOUR EMAIL:
You should have an invitation from Netlify.
Click the link and set your password.

TO LOG IN:
1. Go to: https://plus2burgers.com
2. Scroll to footer
3. Click "🔐 Owner Login"
4. Enter your email and password
5. Click "Go to Admin Panel"

TO INVITE OTHERS:
When you need to add team members:
1. Go to: https://app.netlify.com
2. Login with your email/password
3. Click "Identity" tab
4. Click "Invite users"
5. Enter their email
6. They get invited automatically!

YOU CONTROL ACCESS:
- Add users yourself
- Remove users yourself
- No need to contact us!

FULL GUIDE:
See OWNER-USER-MANAGEMENT.md for complete instructions.

Questions? Just reply!

Cheers! 🍔
```

---

## Transfer Ownership Instructions

**To give owners complete control:**

### Step 1: Owner Creates Netlify Account
1. Go to: https://app.netlify.com/signup
2. Sign up with: `plus2burgers@gmail.com`
3. Confirm email
4. Account created

### Step 2: Transfer Site
1. Current owner logs into Netlify
2. Site settings → General
3. Scroll to "Transfer site"
4. Enter: `plus2burgers@gmail.com`
5. Click "Transfer"

### Step 3: They Accept
1. They get email notification
2. Click "Accept transfer"
3. Done! They own the site.

### Benefits of Transfer:
- ✅ Complete control
- ✅ Manage billing themselves
- ✅ Invite users themselves
- ✅ Full independence
- ✅ You can still help if needed (add you as collaborator)

---

## Cost Breakdown

**Netlify Costs:**
- Hosting: $0 (free tier)
- Identity (first 1,000 users): $0
- Bandwidth: $0 (well within free limits)
- Functions: $0 (not using)

**Total: $0/month forever**

(Unless they add 1,000+ admin users, which won't happen)

---

## Troubleshooting

**"Owner didn't get invitation email"**
- Check spam folder
- Resend: Identity → Find user → Resend invitation
- Try different email address

**"Can't log in to Netlify dashboard"**
- Give them your login (Option A)
- Or transfer site ownership (Option B)

**"Login button not showing on site"**
- Clear browser cache
- Check deployment succeeded
- Verify Identity is enabled

**"Changes not saving in CMS"**
- Verify Git Gateway is enabled
- Check if they clicked "Publish" (not just "Save")
- Look at Netlify deploy log for errors

---

## Final Checklist

Before marking complete:

- [ ] Site deployed with admin login button
- [ ] Netlify Identity enabled
- [ ] Registration set to "Invite only"
- [ ] Email confirmation required
- [ ] Git Gateway enabled
- [ ] First owner invited via email
- [ ] Owner accepted invite and set password
- [ ] Owner can log in successfully
- [ ] Owner can access CMS at /admin/
- [ ] Owner tested editing content
- [ ] Owner knows how to invite users
- [ ] Owner has Netlify dashboard access OR site transferred
- [ ] DNS fixed (75.2.60.5)
- [ ] SSL certificate active
- [ ] OWNER-USER-MANAGEMENT.md guide sent to owners

---

## Success Criteria

**Owners can:**
- ✅ Log in and edit content
- ✅ Invite new users themselves
- ✅ Remove users themselves
- ✅ Reset their own password
- ✅ Manage everything without contacting you

**You can:**
- ✅ Step away completely
- ✅ Let them manage their own access
- ✅ No ongoing user management burden

---

*Deployment guide updated: October 2025*
