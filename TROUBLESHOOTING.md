# 🔧 MongoDB Atlas Connection Troubleshooting Guide

## ❌ Current Issue
Connection refused to your MongoDB Atlas cluster.

## ✅ Step-by-Step Fix

### Step 1: Whitelist Your IP Address in MongoDB Atlas

1. **Go to MongoDB Atlas**: https://cloud.mongodb.com/
2. **Login** with your credentials
3. **Navigate to Network Access**:
   - Click on "Network Access" in the left sidebar (under Security)
   
4. **Add IP Address**:
   - Click the **"Add IP Address"** button
   - Choose one of these options:
     - **"Allow Access from Anywhere"** (Recommended for development)
       - This adds `0.0.0.0/0`
     - **OR add your current IP** (More secure)
       - Click "Add Current IP Address"
   
5. **Click "Confirm"**

6. **Wait 2-3 minutes** for the changes to propagate

### Step 2: Check Cluster Status

1. Go to **Database** section in MongoDB Atlas
2. Make sure your cluster (`Tjaycluster`) is **not paused**
3. If it's paused, click **"Resume"**
4. Wait for the cluster to become active (green status)

### Step 3: Verify Database User

1. Go to **Database Access** in MongoDB Atlas
2. Verify user `tjayyy2112` exists
3. If not, create the user:
   - Click **"Add New Database User"**
   - Username: `tjayyy2112`
   - Password: `tharun` (or your preferred password)
   - Role: **"Read and write to any database"**
   - Click **"Add User"**

### Step 4: Test Connection Again

After completing steps 1-3, run:

```bash
npm run seed
```

Or test the server:
```bash
npm run dev
```

---

## 🔍 Connection Details

Your current connection string:
```
mongodb+srv://tjayyy2112:****@tjaycluster.doml9ip.mongodb.net/ecommerceai?retryWrites=true&w=majority&appName=Tjaycluster
```

- **Username**: tjayyy2112
- **Cluster**: Tjaycluster
- **Database**: ecommerceai
- **Host**: tjaycluster.doml9ip.mongodb.net

---

## ⚠️ Common Issues

### Issue 1: ECONNREFUSED Error
**Cause**: IP not whitelisted or cluster is paused
**Solution**: Follow Step 1 and Step 2 above

### Issue 2: Authentication Failed
**Cause**: Wrong username or password
**Solution**: 
- Verify credentials in MongoDB Atlas → Database Access
- Update `.env` file with correct password
- Remember to restart the server after changing `.env`

### Issue 3: DNS Resolution Failed
**Cause**: Network/DNS issues
**Solution**:
- Check your internet connection
- Try using a different network
- Restart your router

---

## 🎯 Quick Checklist

Before running the server, ensure:

- [ ] IP address is whitelisted in MongoDB Atlas
- [ ] Cluster is running (not paused)
- [ ] Database user exists with correct password
- [ ] Internet connection is working
- [ ] `.env` file has correct MongoDB URI

---

## 🚀 After Fixing Connection

Once connected successfully:

1. **Seed the database**:
   ```bash
   npm run seed
   ```

2. **Start the server**:
   ```bash
   npm run dev
   ```

3. **Test API endpoints**:
   - Health check: http://localhost:5000/
   - Products: http://localhost:5000/api/products
   - Login: POST http://localhost:5000/api/auth/login

---

## 📞 Still Having Issues?

If you're still getting connection errors:

1. **Check MongoDB Atlas logs**:
   - Go to Clusters → Logs
   - Look for connection attempts

2. **Verify connection string format**:
   ```
   mongodb+srv://USERNAME:PASSWORD@CLUSTER.HASH.mongodb.net/DATABASENAME?retryWrites=true&w=majority
   ```

3. **Try MongoDB Compass** (GUI tool):
   - Download from: https://www.mongodb.com/products/compass
   - Paste your connection string
   - Test connection visually

---

## ✨ Success Indicators

When everything works correctly, you'll see:

```
✅ MongoDB Connected: tjaycluster.doml9ip.mongodb.net
🚀 Server running on port 5000 in development mode
```

And when seeding:
```
✅ Created 3 users
✅ Created 24 products
✅ Database seeded successfully!
```
