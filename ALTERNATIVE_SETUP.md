# 🔄 Alternative Setup Options

Since MongoDB Atlas connection is being blocked by your network/firewall, here are **3 working alternatives**:

---

## ✅ OPTION 1: Use MongoDB Local Installation (RECOMMENDED NOW)

### Step 1: Install MongoDB Locally

**Download MongoDB Community Server:**
1. Go to: https://www.mongodb.com/try/download/community
2. Select:
   - Version: Latest (7.0.x or 8.0.x)
   - Platform: Windows
   - Package: MSI
3. Click **Download**
4. Run the installer
5. Choose **"Complete"** installation
6. **IMPORTANT**: Check box **"Install MongoDB as a Service"**
7. Click **Next** → **Install**

### Step 2: Verify MongoDB is Running

Open a new PowerShell window and run:
```powershell
mongosh
```

You should see:
```
Current Mongosh Log ID: ...
Connecting to: mongodb://127.0.0.1:27017/
Using MongoDB: 7.x.x
✅ Connected!
```

Type `exit` to quit mongosh.

### Step 3: Update .env File

Edit your `.env` file at:
`c:\Users\user\OneDrive\Desktop\fullstacktharun\server\.env`

Change line 6 from:
```env
MONGO_URI=mongodb+srv://tjayyy2112:tharun@tjaycluster.doml9ip.mongodb.net/ecommerceai?retryWrites=true&w=majority&appName=Tjaycluster
```

To:
```env
MONGO_URI=mongodb://localhost:27017/ecommerceai
```

Save the file.

### Step 4: Seed Database

In terminal:
```bash
cd c:\Users\user\OneDrive\Desktop\fullstacktharun\server
npm run seed
```

Expected output:
```
✅ MongoDB Connected: 127.0.0.1
🗑️  Clearing existing data...
👥 Creating users...
✅ Created 3 users
📦 Creating products...
✅ Created 24 products
✅ Database seeded successfully!
```

### Step 5: Start Server

```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: 127.0.0.1
🚀 Server running on port 5000 in development mode
```

---

## ✅ OPTION 2: Try MongoDB Compass (GUI Tool)

Sometimes the GUI can help diagnose connection issues.

### Download MongoDB Compass:
1. https://www.mongodb.com/try/download/compass
2. Install and open
3. In connection string field, paste:
   ```
   mongodb+srv://tjayyy2112:tharun@tjaycluster.doml9ip.mongodb.net/ecommerceai?retryWrites=true&w=majority&appName=Tjaycluster
   ```
4. Click **Connect**

If it connects in Compass but not in code, it's a firewall/DNS issue specific to Node.js.

---

## ✅ OPTION 3: Use Different Network

Sometimes corporate/college networks block MongoDB Atlas.

### Try:
1. **Mobile Hotspot** - Connect your PC to your phone's hotspot
2. **Different WiFi** - Try a different network
3. **Disable Firewall Temporarily** - For testing only

Then run:
```bash
npm run seed
```

---

## 🎯 RECOMMENDED: GO WITH OPTION 1 (Local MongoDB)

**Why?**
- ✅ Works immediately
- ✅ No internet dependency
- ✅ Faster development
- ✅ Same functionality for testing

**For Production:**
- You can switch back to MongoDB Atlas later
- Just update the `.env` file with Atlas connection string
- All your code remains the same

---

## 📊 Quick Comparison

| Feature | MongoDB Atlas | Local MongoDB |
|---------|--------------|---------------|
| Setup Time | 5 min (but needs whitelist) | 10 min (install) |
| Internet Required | Yes | No |
| Speed | Depends on net | Very Fast |
| Cost | Free (good tier) | Free |
| Production Ready | Yes | Need to migrate |
| Development | Good | Better |

---

## 🚀 After Installing Local MongoDB

Once you have MongoDB installed locally and seeded successfully:

### Test Your APIs:

1. **Health Check:**
   ```bash
   curl http://localhost:5000/
   ```

2. **Get Products:**
   ```bash
   curl http://localhost:5000/api/products
   ```

3. **Login:**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
   -H "Content-Type: application/json" \
   -d "{\"email\":\"john@example.com\",\"password\":\"password123\"}"
   ```

4. **Start React App:**
   ```bash
   cd ../client
   npm start
   ```

---

## 💡 Pro Tip: Switch Between Environments

You can use environment-specific `.env` files:

**.env.local** (for local development):
```env
MONGO_URI=mongodb://localhost:27017/ecommerceai
```

**.env.atlas** (for when Atlas works):
```env
MONGO_URI=mongodb+srv://tjayyy2112:tharun@tjaycluster.doml9ip.mongodb.net/ecommerceai?retryWrites=true&w=majority&appName=Tjaycluster
```

Then just copy the one you want to `.env`:
```bash
copy .env.local .env
# OR
copy .env.atlas .env
```

---

## 📞 NEXT STEPS

Choose one:

1. **"Installing MongoDB locally now"** → I'll guide you through installation
2. **"Already installed, updating .env"** → Test connection after change
3. **"Want to try Atlas again"** → We'll troubleshoot network issues
4. **"Something else"** → Tell me what you'd prefer

---

**RECOMMENDATION: Install MongoDB Community Edition locally - it's the fastest path to getting your backend running!** 🚀
