# Owner User Management Guide
## How Amir & Ali Can Manage Admin Access Themselves

This guide shows how owners can invite and manage admin users **without needing your help**.

---

## Setup: Invite-Only Registration (Secure & Owner-Controlled)

### What This Means:
- ❌ No public signup (secure)
- ✅ Only people YOU invite can access the admin
- ✅ YOU control who gets access
- ✅ No need to contact developers to add users

---

## Initial Setup (One-Time - Comet Does This)

**Netlify Configuration:**
1. Enable Netlify Identity
2. Set Registration to: **"Invite only"**
3. Enable Email confirmation
4. Enable Git Gateway

**Create First Admin Account:**
1. Netlify Dashboard → Identity tab
2. Click "Invite users"
3. Enter: `plus2burgers@gmail.com`
4. Amir or Ali gets invitation email
5. Click link, set password, done!

---

## How Owners Invite New Users (Self-Service)

### Option 1: Via Netlify Dashboard (Recommended)

**When to use:** Adding staff, partners, or additional admins

**Steps:**
1. **Log in to Netlify:**
   - Go to: https://app.netlify.com
   - Sign in with your owner account

2. **Navigate to Identity:**
   - Select your site (Plus 2 Burgers)
   - Click "Identity" tab
   - You'll see list of current users

3. **Invite New User:**
   - Click "Invite users" button
   - Enter their email address
   - Click "Send invitation"

4. **They Receive Email:**
   - They get invitation email from Netlify
   - Click "Accept the invite"
   - Set their own password
   - Done! They can now log in

**That's it! No developer needed.**

---

### Option 2: Via Identity Widget on Site (Future Feature)

We can add a "Manage Users" panel to your admin interface if you want to invite people directly from your site without logging into Netlify.

Would you like this feature? Let us know!

---

## Managing Existing Users

### View All Users

**In Netlify Dashboard:**
1. Go to site → Identity tab
2. See list of all users with:
   - Email address
   - When they signed up
   - Last login
   - Status (confirmed/pending)

### Remove a User

**If someone shouldn't have access anymore:**
1. Find them in Identity tab
2. Click their email
3. Click "Delete user"
4. Confirm deletion
5. They can no longer log in

### Resend Invitation

**If someone didn't get the email:**
1. Find them in Identity tab
2. If status shows "Pending"
3. Click "Resend invitation"
4. They get a new email

---

## User Roles & Permissions

### Current Setup: All Admins Have Full Access

Everyone invited can:
- ✅ Edit all website content
- ✅ Add/edit/delete menu items
- ✅ Change prices and hours
- ✅ Publish changes

### Want Different Permission Levels?

We can set up:
- **Admin**: Full access (owners)
- **Editor**: Can edit content but not delete
- **Contributor**: Can create but not publish

Let us know if you need this!

---

## Security Best Practices

### ✅ DO:
- Only invite people you trust
- Use "Invite only" registration
- Remove users who leave your team
- Use strong passwords
- Enable email confirmation

### ❌ DON'T:
- Share your login credentials
- Leave "Open registration" enabled
- Invite people to test accounts they'll keep
- Use weak passwords

---

## Common Scenarios

### Scenario 1: "We hired someone to help update the menu"

**Solution:**
1. Go to Netlify → Identity
2. Invite them: `newperson@email.com`
3. They get email, set password
4. They can log in and edit menu
5. When they're done, delete their account

---

### Scenario 2: "We have a manager who should also have access"

**Solution:**
1. Go to Netlify → Identity
2. Invite manager: `manager@plus2burgers.com`
3. They get permanent access
4. Keep their account active

---

### Scenario 3: "Someone forgot their password"

**Solution:**
They can reset it themselves:
1. Go to site homepage
2. Click "🔐 Owner Login"
3. Click "Forgot password?"
4. Enter their email
5. Get reset link via email
6. Set new password

**No need to contact you!**

---

### Scenario 4: "We want to give temporary access to a contractor"

**Solution:**
1. Invite them via Netlify Identity
2. They complete their work
3. Delete their account when done
4. They lose access immediately

---

## Transferring Ownership

### Want to Own the Netlify Account Yourself?

**Benefits:**
- Complete control
- Manage everything yourself
- No middleman

**How to transfer:**
1. Create Netlify account: `plus2burgers@gmail.com`
2. We transfer site ownership to you
3. You control Identity, invites, everything
4. We can still help if needed

**Want this? Let us know!**

---

## Quick Reference

| Task | Where to Go |
|------|-------------|
| Invite new user | Netlify → Identity → Invite users |
| Remove user | Netlify → Identity → Click user → Delete |
| View all users | Netlify → Identity tab |
| Reset someone's password | They do it via "Forgot password" link |
| Change registration settings | Netlify → Identity → Settings & usage |
| See who's logged in | Netlify → Identity tab (last login column) |

---

## Access the Netlify Dashboard

**URL:** https://app.netlify.com

**Login with:**
- Email: (your owner email used for invitation)
- Password: (the one you set)

**Can't log in to Netlify?**
- We'll give you access or transfer ownership
- Just ask!

---

## Cost

**Netlify Identity Pricing:**
- First 1,000 users: **FREE**
- After that: $99/month for unlimited

**For Plus 2 Burgers:**
- You'll have 2-5 admin users max
- **Cost: $0 forever**
- No worries about limits!

---

## Automated Invitation System (Optional)

Want users to request access automatically?

**We can add:**
- "Request Admin Access" form on site
- You get email when someone requests
- Click link to approve/deny
- They get invited automatically if approved

**Want this feature?** Let us know!

---

## Summary

**What You Control:**
- ✅ Who can access admin panel
- ✅ Inviting new users
- ✅ Removing users
- ✅ All user management

**What You DON'T Need to Manage:**
- ❌ Server configuration
- ❌ Security updates
- ❌ Authentication system
- ❌ Password encryption
- ❌ Email delivery

**It's all handled automatically!**

---

## Need Help?

**Can't figure something out?**
- Check this guide first
- Email us: [Your support email]
- We're here to help!

**Want to transfer full ownership?**
- We can hand over the Netlify account
- You'll have complete control
- Just say the word!

---

## Next Steps

1. **First login:** Accept your invitation email
2. **Set strong password:** Use password manager
3. **Bookmark Netlify:** https://app.netlify.com
4. **Try inviting someone:** Practice with a test email
5. **Remove test account:** Get comfortable with user management

**You're in control! 🎉**

---

*Last updated: October 2025*
