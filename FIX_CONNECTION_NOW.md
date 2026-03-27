# 🚀 Quick Fix: Setup Local MongoDB (5 Minutes)

## ⚡ STEP-BY-STEP INSTALLATION

### Step 1: Download MongoDB

**Direct Download Link:**
```
https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-latest.zip
```

OR visit: https://www.mongodb.com/try/download/community
- Version: 7.0.x or 8.0.x
- Platform: Windows
- Package: ZIP

### Step 2: Extract and Setup

1. **Extract the ZIP file** to: `C:\mongodb`
2. **Create data folder**: `C:\mongodb\data\db`

### Step 3: Start MongoDB

Open PowerShell as **Administrator** and run:
```powershell
cd C:\mongodb\bin
.\mongod.exe --dbpath C:\mongodb\data\db
```

You should see:
```
Waiting for connections at mongodb://localhost:27017/
```

**Keep this window open!** MongoDB is now running.

---

## 🔧 UPDATE YOUR PROJECT

### Step 4: Update .env File

Open: `c:\Users\user\OneDrive\Desktop\fullstacktharun\server\.env`

Change line 6 from:
```env
MONGO_URI=mongodb+srv://tjayyy2112:tharun@tjaycluster.doml9ip.mongodb.net/ecommerceai?retryWrites=true&w=majority&appName=Tjaycluster
```

To:
```env
MONGO_URI=mongodb://localhost:27017/ecommerceai
```

Save the file.

---

### Step 5: Seed Your Database

In a **NEW terminal window** (keep MongoDB running):
```bash
cd c:\Users\user\OneDrive\Desktop\fullstacktharun\server
npm run seed
```

✅ **Expected Output:**
```
✅ MongoDB Connected: localhost
🗑️  Clearing existing data...
👥 Creating users...
✅ Created 3 users

📧 Sample Users:
   - Email: john@example.com, Password: password123, Role: user
   - Email: jane@example.com, Password: password123, Role: user
   - Email: admin@example.com, Password: admin123, Role: admin

📦 Creating products...
✅ Created 24 products
✅ Database seeded successfully!

📊 Summary:
   - Users: 3
   - Products: 24
```

---

### Step 6: Start Your Server

```bash
npm run dev
```

✅ **Expected Output:**
```
✅ MongoDB Connected: localhost
🚀 Server running on port 5000 in development mode
```

---

## ✅ TEST YOUR API

Open another terminal and test:

### 1. Health Check
```bash
curl http://localhost:5000/
```

### 2. Get Products
```bash
curl http://localhost:5000/api/products
```

### 3. Login
```bash
curl -X POST http://localhost:5000/api/auth/login ^
-H "Content-Type: application/json" ^
-d "{\"email\":\"john@example.com\",\"password\":\"password123\"}"
```

---

## 🎯 PERMANENT SETUP (Optional)

To avoid starting MongoDB manually every time:

### Install as Windows Service:

1. Open PowerShell as **Administrator**
2. Run:
```powershell
sc.exe create MongoDB binPath= "C:\mongodb\bin\mongod.exe --service --port=27017 --dbpath=\"C:\mongodb\data\db\"" DisplayName= "MongoDB" start= auto
```

3. Start the service:
```powershell
net start MongoDB
```

Now MongoDB runs automatically on startup!

---

## 🔄 SWITCHING BACK TO ATLAS LATER

When you want to use MongoDB Atlas again (on a different network):

1. Stop local MongoDB:
   ```powershell
   net stop MongoDB
   ```

2. Update `.env`:
   ```env
   MONGO_URI=mongodb+srv://tjayyy2112:tharun@tjaycluster.doml9ip.mongodb.net/ecommerceai?retryWrites=true&w=majority&appName=Tjaycluster
   ```

3. Run: `npm run seed`

All your code remains the same!

---

## 📊 COMPARISON

| Feature | Local MongoDB | MongoDB Atlas |
|---------|--------------|---------------|
| Setup Time | 5 min | Needs proper network |
| Speed | Very Fast | Depends on internet |
| Works Offline | ✅ Yes | ❌ No |
| Network Issues | None | Firewall/DNS blocks |
| Production | Need migration | Ready to deploy |

---

## 🆘 TROUBLESHOOTING

### Issue: "Port 27017 already in use"
**Solution:** MongoDB might already be running
```powershell
net stop MongoDB
# Then restart
```

### Issue: "Cannot find module 'mongoose'"
**Solution:** Make sure you're in server directory
```bash
cd c:\Users\user\OneDrive\Desktop\fullstacktharun\server
npm install
```

### Issue: "ECONNREFUSED" when seeding
**Solution:** Make sure MongoDB is running first
- Check if `mongod.exe` is running
- Or start service: `net start MongoDB`

---

## ✨ NEXT STEPS AFTER SUCCESS

Once your server is running:

1. **Connect React Frontend:**
   ```javascript
   const API_URL = 'http://localhost:5000/api';
   ```

2. **Test All Endpoints:**
   - See `QUICK_TEST_GUIDE.md`

3. **Build Features:**
   - User authentication ✅
   - Product catalog ✅
   - Shopping cart ✅
   - Orders ✅

---

## 🎉 YOU'RE ALMOST THERE!

Follow these steps and your backend will be running in 5 minutes!

**Ready to proceed?** Just follow Steps 1-6 above. 🚀
