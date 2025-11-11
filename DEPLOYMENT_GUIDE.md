# 🚀 Complete Deployment Guide for Tome Trail Portal

## Step-by-Step Deployment Process

### ⭐ STEP 1: Prepare Your Environment Variables

Before deploying, you need to set up your environment variables.

**Create a `.env.production` file in your project root:**

```
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key_here
```

**Get these from your Supabase Project:**
1. Go to https://supabase.com
2. Login to your project
3. Go to Settings → API
4. Copy the Project URL and Anon Public Key

---

### ⭐ STEP 2: Build Your Project Locally

Run these commands in your terminal:

```bash
# Navigate to your project folder
cd /Users/govind_mishra/Downloads/tome-trail-portal-main

# Install dependencies
bun install

# Build the project
bun run build

# This creates a "dist" folder with your production-ready files
```

**What happens:** Your React code gets compiled into optimized static files in the `dist/` folder.

---

### ⭐ STEP 3: Choose Your Hosting Platform

Here are the **BEST FREE/CHEAP OPTIONS** for your website:

#### 🥇 **RECOMMENDED: Vercel** (Best for React/Vite)
- **Cost:** Free tier (Perfect for your app)
- **Performance:** ⭐⭐⭐⭐⭐ (Fastest)
- **Ease:** Super easy (1-click deployment)
- **Pros:** 
  - Automatic deployments from GitHub
  - Free SSL certificate
  - Great performance
  - Good for React apps

**Deploy on Vercel:**
1. Go to https://vercel.com
2. Click "Sign Up" → Connect GitHub
3. Import your repository
4. Add Environment Variables in Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
5. Click "Deploy" ✅

---

#### 🥈 **Netlify** (Good Alternative)
- **Cost:** Free tier
- **Performance:** ⭐⭐⭐⭐ (Very good)
- **Ease:** Very easy

**Deploy on Netlify:**
1. Go to https://netlify.com
2. Sign up with GitHub
3. Import repository
4. Add environment variables
5. Deploy ✅

---

#### 🥉 **Railway** (Another Good Option)
- **Cost:** $5/month starter (very cheap)
- **Performance:** ⭐⭐⭐⭐ (Good)
- **Ease:** Easy
- Link: https://railway.app

---

#### Other Options:
- **GitHub Pages** - Free but limited
- **Firebase Hosting** - Free tier available
- **AWS Amplify** - Free tier with limitations

---

### ⭐ STEP 4: Detailed Vercel Deployment (RECOMMENDED)

#### Method A: Deploy from GitHub (Easiest)

**Step 4.1 - Push Code to GitHub**
```bash
cd /Users/govind_mishra/Downloads/tome-trail-portal-main

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial deployment commit"

# Create a repo on GitHub and push
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/tome-trail-portal.git
git push -u origin main
```

**Step 4.2 - Connect to Vercel**
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Click "Import"

**Step 4.3 - Add Environment Variables**
1. In Vercel project settings
2. Go to "Environment Variables"
3. Add:
   - Key: `VITE_SUPABASE_URL` → Value: your_supabase_url
   - Key: `VITE_SUPABASE_PUBLISHABLE_KEY` → Value: your_supabase_key
4. Click "Deploy"

**Your site will be live in 2-3 minutes!** 🎉

---

#### Method B: Deploy Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to your project
cd /Users/govind_mishra/Downloads/tome-trail-portal-main

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts and it will be live!
```

---

### ⭐ STEP 5: Test Your Live Website

After deployment:

1. **Visit your live URL** (Vercel gives you a URL like: `https://your-site.vercel.app`)
2. **Test these features:**
   - ✅ Home page loads
   - ✅ Can search books
   - ✅ Can register
   - ✅ Can login
   - ✅ Admin login works
   - ✅ All links work
3. **Check browser console** for any errors (F12 → Console)
4. **Check Network tab** to ensure all resources load

---

### ⭐ STEP 6: Set Up Custom Domain (Optional)

Once deployed on Vercel:

1. Go to Vercel Project Settings
2. Click "Domains"
3. Add your custom domain (e.g., `www.tometrail.com`)
4. Update DNS records (Vercel will show you how)
5. Wait 24-48 hours for DNS propagation

---

### ⭐ STEP 7: Set Up Auto-Deployment

**Vercel/Netlify automatically redeploys when you:**
- Push code to GitHub
- Make changes to environment variables
- Update dependencies

No manual deployment needed after initial setup! 🚀

---

## 🛠️ Troubleshooting

### Issue: Build fails
**Solution:**
```bash
# Clear cache and rebuild
rm -rf dist node_modules
bun install
bun run build
```

### Issue: Environment variables not working
**Solution:**
- Make sure `.env.production` has correct values
- Restart deployment after adding env variables
- Check Vercel/Netlify project settings

### Issue: Supabase connection errors
**Solution:**
- Verify Supabase credentials are correct
- Check CORS settings in Supabase
- Make sure Supabase project is active

### Issue: Website shows blank page
**Solution:**
- Check browser console for errors (F12)
- Check Vercel deployment logs
- Verify build was successful

---

## 📊 Recommended Setup Summary

### **BEST CHOICE FOR YOU:**

1. **Hosting:** Vercel (Free + Easy)
2. **Database:** Supabase (Already configured)
3. **Domain:** Free `.vercel.app` or buy custom domain
4. **Cost:** $0 to start, optional custom domain ($1-15/year)

### **Expected Timeline:**
- Setup environment variables: 2 minutes
- Connect to Vercel: 3 minutes
- First deployment: 5 minutes
- Total: ~10 minutes ✅

---

## 📝 Quick Reference Commands

```bash
# Install dependencies
bun install

# Build for production
bun run build

# Test build locally
bun run preview

# Deploy to Vercel (CLI)
vercel

# Check what will be deployed
ls -la dist/
```

---

## ✅ Final Checklist Before Going Live

- [ ] Environment variables configured
- [ ] Build runs without errors (`bun run build`)
- [ ] All pages work locally
- [ ] Supabase connection working
- [ ] Code pushed to GitHub
- [ ] Deployed on Vercel/Netlify
- [ ] Live URL tested
- [ ] Database tables created in Supabase
- [ ] Admin access working

---

## 🎯 Next Steps After Going Live

Once your site is live and working:

1. **Add real database tables** (books, categories, book_issues)
2. **Connect backend data** to frontend
3. **Add features** like book requests, returns, etc.
4. **Monitor** performance and errors

I can help with all of these after you go live! 🚀

---

**Questions? Need help? I'm here to assist!** 💪
