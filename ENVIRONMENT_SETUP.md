# Food Delivery App - Environment Configuration

## Current Active Environment Variables (Already Set in Replit)

Your application is currently running with these environment variables:

```bash
# Database Configuration
DATABASE_URL="postgresql://neondb_owner:npg_aznkVQ7mi2PF@ep-late-hat-a2gutg6m.eu-central-1.aws.neon.tech/neondb?sslmode=require"

# Server Configuration  
PORT=5000
NODE_ENV=development

# Session Management
SESSION_SECRET="9s7WQYj6hznLzV7+qCmjZDvH2MzTxJG7y+Nl/8S8="

# Replit Authentication
REPL_ID="14fc2f10-99de-46e4-b3b4-b53de74af6c8"
REPLIT_DOMAINS="14fc2f10-99de-46e4-b3b4-b53de74af6c8-00-33ihmenj8l43k.worf.replit.dev"
ISSUER_URL="https://replit.com/oidc"
```

## How to Access These Variables

### In Your Code:
```javascript
// Server-side (Node.js)
const databaseUrl = process.env.DATABASE_URL;
const port = process.env.PORT || 5000;
const sessionSecret = process.env.SESSION_SECRET;

// Client-side (React) - Only VITE_ prefixed variables
const apiUrl = import.meta.env.VITE_API_URL;
```

### In Replit Console:
```bash
echo $DATABASE_URL
echo $REPL_ID  
echo $SESSION_SECRET
```

## Complete Environment Template

If you want to set up this project elsewhere, here's the complete environment configuration:

```bash
# === REQUIRED VARIABLES ===

# Database Configuration
DATABASE_URL="postgresql://username:password@host:5432/database_name"

# Server Configuration
PORT=5000
NODE_ENV=development

# Session Secret (generate a strong random string)
SESSION_SECRET="your-super-secret-session-key-minimum-32-characters"

# Replit Auth Configuration
REPL_ID="your-repl-uuid-from-replit"
REPLIT_DOMAINS="your-domain.replit.dev"
ISSUER_URL="https://replit.com/oidc"

# === OPTIONAL VARIABLES ===

# Payment Integration (Stripe)
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"

# Email Service (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# File Upload Service (Cloudinary)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Google Maps (for location services)
GOOGLE_MAPS_API_KEY="your-google-maps-api-key"

# Push Notifications (Firebase)
FIREBASE_SERVER_KEY="your-firebase-server-key"
FIREBASE_SENDER_ID="your-firebase-sender-id"

# SMS Service (Twilio)
TWILIO_ACCOUNT_SID="your-twilio-account-sid"
TWILIO_AUTH_TOKEN="your-twilio-auth-token"
TWILIO_PHONE_NUMBER="your-twilio-phone-number"
```

## Environment Variable Security

### For Production:
1. **Never commit** `.env` files to version control
2. **Use strong secrets** - Generate random strings for SESSION_SECRET
3. **Rotate keys** regularly for production databases
4. **Use environment-specific** values (dev/staging/prod)

### For Development:
1. Copy `.env.example` to `.env`
2. Fill in your actual values
3. Keep `.env` in `.gitignore`

## Database Connection String Format

```bash
# PostgreSQL Format
DATABASE_URL="postgresql://[username]:[password]@[host]:[port]/[database]?[options]"

# Example with SSL (required for most cloud databases)
DATABASE_URL="postgresql://myuser:mypass@localhost:5432/mydatabase?sslmode=require"

# Neon Database Example (current)
DATABASE_URL="postgresql://neondb_owner:password@ep-host.region.aws.neon.tech/neondb?sslmode=require"
```

## Current Application Status

✅ **Database**: Connected and working  
✅ **Authentication**: Replit Auth configured  
✅ **Sessions**: Working with PostgreSQL store  
✅ **API Endpoints**: All restaurant and user endpoints active  
✅ **Frontend**: React app loading and functional  

Your food delivery application is fully operational with all required environment variables properly configured!