# Plus 2 Burgers - CMS Deployment Checklist

## Complete Setup Guide with Open Registration

Follow these steps in order. Check off each one as you complete it.

---

## ✅ Phase 1: Redeploy Site with CMS

### Step 1: Upload New Build to Netlify

**Location of files:** `/Users/mrtungsten/Documents/Projects/Tungsten/plus2burgers-website/dist`

**Method A: Drag & Drop (Easiest)**
1. Go to https://app.netlify.com/sites/imaginative-licorice-e3e828/deploys
2. Click "Deploys" tab
3. Drag the entire `dist` folder into the deploy area
4. Wait for deployment to complete
5. Verify: Visit site and check `/admin/` loads (will show login screen)

**Method B: Netlify CLI**
```bash
cd /Users/mrtungsten/Documents/Projects/Tungsten/plus2burgers-website
netlify deploy --prod --dir=dist --site=imaginative-licorice-e3e828
```

**Verification:**
- [ ] Site deployed successfully
- [ ] Visit `https://imaginative-licorice-e3e828.netlify.app/admin/`
- [ ] CMS login screen appears (should see "Login with Netlify Identity")

---

## ✅ Phase 2: Enable Netlify Identity

### Step 2: Turn On Identity

1. Go to Netlify dashboard: https://app.netlify.com/sites/imaginative-licorice-e3e828/settings/identity
2. Click **"Enable Identity"** button
3. Wait for confirmation message

**Verification:**
- [ ] Identity enabled
- [ ] Identity tab now shows in site navigation
- [ ] No errors shown

---

## ✅ Phase 3: Configure Open Registration

### Step 3: Allow Users to Sign Up

1. Stay in Identity settings
2. Click **"Settings and usage"** (or scroll down)
3. Find **"Registration preferences"**
4. Click **"Edit settings"**
5. Select: **"Open"** (not "Invite only")
6. Enable: ✓ **"Email confirmation required"**
7. Click **"Save"**

**Verification:**
- [ ] Registration set to "Open"
- [ ] Email confirmation is required
- [ ] Settings saved successfully

---

## ✅ Phase 4: Enable Git Gateway

### Step 4: Let CMS Save Changes

1. Still in Identity settings
2. Scroll to **"Services"** section
3. Find **"Git Gateway"**
4. Click **"Enable Git Gateway"**
5. Confirm when prompted

**What this does:** Allows the CMS to commit changes back to your content files.

**Verification:**
- [ ] Git Gateway shows as "Enabled"
- [ ] No errors shown

---

## ✅ Phase 5: Fix DNS (Critical!)

### Step 5: Point Domain to Netlify

**Current Problem:** DNS still points to Squarespace (198.x.x.x IPs)

**Fix:**

1. **Log in to Squarespace** with: tung.nguyen@hwinnwin.com
2. **Navigate to:** Domains → plus2burgers.com → DNS Settings
3. **Delete ALL old A records** pointing to:
   - 198.185.159.144
   - 198.49.23.144
   - 198.185.159.145
   - 198.49.23.145

4. **Add NEW A record:**
   - Type: `A`
   - Host: `@`
   - Points to: `75.2.60.5`
   - TTL: `3600` (1 hour)

5. **Verify CNAME record exists:**
   - Type: `CNAME`
   - Host: `www`
   - Points to: `imaginative-licorice-e3e828.netlify.app`
   - TTL: `3600`

6. **Save changes** in Squarespace

**Verification:**
- [ ] Old Squarespace A records deleted
- [ ] New A record added: @ → 75.2.60.5
- [ ] CNAME record confirmed: www → imaginative-licorice-e3e828.netlify.app
- [ ] Changes saved in Squarespace

**Check DNS propagation:**
```bash
dig plus2burgers.com +short
# Should show: 75.2.60.5 (not 198.x.x.x)
```

**Note:** DNS can take 1-4 hours to propagate worldwide.

---

## ✅ Phase 6: Test CMS Access

### Step 6: Create Test Account

1. **Visit:** `https://plus2burgers.com/admin/` (or Netlify URL if DNS not ready)
2. You should see: Netlify Identity login widget
3. Click **"Sign up"**
4. Create test account:
   - Email: Use your test email
   - Password: Create secure password
5. **Check email** for confirmation link
6. Click confirmation link
7. **Log in** with your credentials

**Test CMS functionality:**
- [ ] Login screen loads
- [ ] Can create account
- [ ] Email confirmation works
- [ ] Can log in successfully
- [ ] CMS dashboard loads
- [ ] Can see "Website Content" and "Menu Items"
- [ ] Can click into content sections
- [ ] Can make a test edit
- [ ] Can save and publish

**Make a test edit:**
1. Click "Website Content" → "Website Copy"
2. Find "Hero Section" → "Subline"
3. Add " [TEST]" to the end
4. Click "Save" then "Publish"
5. Wait 1-2 minutes
6. Visit site homepage - verify "[TEST]" appears
7. Edit again and remove "[TEST]"
8. Publish again

**Verification:**
- [ ] CMS fully functional
- [ ] Can edit content
- [ ] Changes appear on live site
- [ ] No errors during publishing

---

## ✅ Phase 7: Lock Down Registration

### Step 7: Disable Public Signup (After Owners Register)

**IMPORTANT:** Do this AFTER Amir & Ali create their accounts!

1. Go back to Netlify: Identity → Settings and usage
2. Registration preferences → Edit settings
3. Change from "Open" to **"Invite only"**
4. Save

**Why:** Prevents random people from creating accounts.

**Verification:**
- [ ] Registration changed to "Invite only"
- [ ] Existing accounts (owners) still work
- [ ] New signups are blocked

---

## ✅ Phase 8: Invite Owners

### Step 8: Send Login Info to Amir & Ali

**Email Template:**

```
Subject: Plus 2 Burgers Website - Your Admin Access! 🍔

Hi Amir & Ali!

Your Plus 2 Burgers website is live with an easy content editor!

🌐 Website: https://plus2burgers.com
🎛️ Admin Panel: https://plus2burgers.com/admin/

TO SET UP YOUR ACCOUNT:

1. Visit: https://plus2burgers.com/admin/
2. Click "Sign up"
3. Use email: plus2burgers@gmail.com (or any email you prefer)
4. Create a secure password (save it somewhere safe!)
5. Check your email for confirmation link
6. Click the link to confirm
7. Log back in and start editing!

WHAT YOU CAN EDIT:

✅ All website text
✅ Menu items (add/edit/delete burgers)
✅ Prices
✅ Operating hours
✅ Contact information
✅ Location details
✅ Upload new photos

📖 Full guide: Check the OWNER-GUIDE.md file we sent

QUICK START:
- To edit menu: Click "Menu Items" → Click any burger → Edit → Save → Publish
- To change hours: Click "Website Content" → "Contact Information" → Edit hours → Save → Publish

⚠️ IMPORTANT:
- Always click "Publish" after editing (not just Save)
- Wait 1-2 minutes for changes to appear on site
- Create your account in the next 7 days (then we'll lock down public signup)

Questions? Just reply to this email!

Cheers! 🎉
```

**Verification:**
- [ ] Email sent to plus2burgers@gmail.com
- [ ] They received the email
- [ ] They created their account
- [ ] They can log in successfully

---

## ✅ Phase 9: SSL Certificate (Final Step)

### Step 9: Wait for SSL to Provision

Once DNS points to Netlify correctly, SSL will auto-provision.

**Check SSL status:**
1. Netlify Dashboard → Domain management
2. Look for plus2burgers.com
3. Check HTTPS/SSL section

**Timeline:**
- DNS propagates: 1-4 hours
- SSL provisions: 10-30 minutes after DNS
- Total: Up to 5 hours (usually 1-2 hours)

**Verification:**
- [ ] DNS showing 75.2.60.5
- [ ] SSL certificate provisioning started
- [ ] Certificate shows as "Active"
- [ ] https://plus2burgers.com loads securely (no browser warning)

---

## 🎉 Final Checklist

Before marking complete, verify ALL of these:

- [ ] Site deployed with CMS files
- [ ] Netlify Identity enabled
- [ ] Open Registration configured
- [ ] Git Gateway enabled
- [ ] DNS fixed (@ → 75.2.60.5, www → imaginative-licorice-e3e828.netlify.app)
- [ ] CMS login screen works
- [ ] Test account created and tested
- [ ] Can edit content via CMS
- [ ] Changes publish to live site
- [ ] Owners invited via email
- [ ] Owners created their accounts
- [ ] Registration locked to "Invite only"
- [ ] SSL certificate active
- [ ] https://plus2burgers.com works
- [ ] http redirects to https

---

## 📸 Screenshots Needed

Please provide screenshots of:

1. ✅ Netlify deploy success screen
2. ✅ Identity enabled confirmation
3. ✅ Open registration settings
4. ✅ Git Gateway enabled
5. ✅ Squarespace DNS records (showing new A record)
6. ✅ CMS login screen at /admin/
7. ✅ CMS dashboard (after login)
8. ✅ Test content edit and publish
9. ✅ SSL certificate active status
10. ✅ Live site loading with HTTPS

---

## 🐛 Troubleshooting

**"CMS login screen doesn't appear"**
- Check Identity is enabled
- Verify /admin/ folder in deployed dist
- Clear browser cache
- Try incognito window

**"Can't create account"**
- Verify Open Registration is enabled
- Check email confirmation settings
- Try different email address
- Check spam folder for confirmation email

**"DNS still showing old IPs"**
- Wait longer (up to 4 hours)
- Clear DNS cache: `sudo dscacheutil -flushcache` (Mac)
- Check from different network
- Use online DNS checker: whatsmydns.net

**"SSL not working"**
- Verify DNS points to Netlify first
- Wait 30 minutes after DNS propagates
- Check Netlify domain management for errors
- Try "Renew certificate" button

**"Changes don't appear on site"**
- Did you click "Publish" (not just Save)?
- Wait 2 minutes for build
- Clear browser cache
- Check Netlify deploy log for errors

---

## 📞 Support

If you get stuck:
1. Check troubleshooting section above
2. Verify all steps completed in order
3. Screenshot the error
4. Contact support with details

---

## ✅ Completion Sign-Off

**Deployed by:** ___________________
**Date:** ___________________
**Time:** ___________________

**Owners notified:** ✅ / ❌
**Owners logged in successfully:** ✅ / ❌
**Site live with HTTPS:** ✅ / ❌

**Notes:**
_______________________________________
_______________________________________
_______________________________________

---

*Last updated: October 2025*
