# Plaid Implementation Guide

## Overview
Your Plaid implementation has been updated to follow the official documentation and use the modern `create`/`open` pattern instead of the deprecated `PlaidLink` component.

## ✅ What's Fixed

### 1. Updated to Modern API Pattern
- **Before**: Using deprecated `openLink` function
- **After**: Using modern `create` and `open` functions as per [official documentation](https://plaid.com/docs/link/react-native/)

### 2. Proper Error Handling
- Added comprehensive error handling in the Link flow
- Proper logging with `LinkLogLevel.ERROR`

### 3. iOS Presentation Style
- Added proper iOS presentation style configuration
- Uses `LinkIOSPresentationStyle.MODAL` for better UX

## 🔧 Link Token Generation

### Backend Implementation Required
Your backend needs to implement the `/plaid/create-link-token` endpoint. Here's what it should do:

```javascript
// Backend endpoint example (Node.js/Express)
app.post('/api/plaid/create-link-token', async (req, res) => {
  try {
    const { user_id } = req.user; // From your auth middleware
    
    const request = {
      user: {
        client_user_id: user_id.toString(),
      },
      client_name: 'QuantaFI App',
      products: ['transactions', 'auth', 'identity'],
      country_codes: ['US'],
      language: 'en',
      webhook: 'https://your-domain.com/webhook', // Optional
      android_package_name: 'com.quantafi.app', // Required for Android
    };

    const response = await plaidClient.linkTokenCreate(request);
    
    res.json({
      success: true,
      data: {
        link_token: response.data.link_token,
        expiration: response.data.expiration,
      }
    });
  } catch (error) {
    console.error('Error creating link token:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create link token'
    });
  }
});
```

### Required Plaid Configuration
Make sure your Plaid client is properly configured:

```javascript
const { Configuration, PlaidApi, PlaidEnvironments } = require('plaid');

const configuration = new Configuration({
  basePath: PlaidEnvironments[process.env.PLAID_ENV || 'sandbox'],
  baseOptions: {
    headers: {
      'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID,
      'PLAID-SECRET': process.env.PLAID_SECRET,
    },
  },
});

const plaidClient = new PlaidApi(configuration);
```

## 🔄 Public Token Exchange

### Backend Implementation Required
Your backend needs to implement the `/plaid/exchange-token` endpoint:

```javascript
// Backend endpoint example
app.post('/api/plaid/exchange-token', async (req, res) => {
  try {
    const { public_token, account_id, institution_id } = req.body;
    const { user_id } = req.user;

    // Exchange public token for access token
    const exchangeResponse = await plaidClient.itemPublicTokenExchange({
      public_token: public_token,
    });

    const accessToken = exchangeResponse.data.access_token;

    // Store the access token and item ID in your database
    await storePlaidItem({
      user_id,
      item_id: exchangeResponse.data.item_id,
      access_token: accessToken,
      institution_id,
      account_id,
    });

    res.json({
      success: true,
      message: 'Account connected successfully',
      data: {
        item_id: exchangeResponse.data.item_id,
      }
    });
  } catch (error) {
    console.error('Error exchanging token:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to exchange token'
    });
  }
});
```

## 📱 Frontend Usage

### Using the Updated PlaidLinkComponent
```tsx
import { PlaidLinkComponent } from '../modules/Plaid/components/PlaidLinkComponent';

const MyScreen = () => {
  const handleSuccess = (publicToken: string, metadata: any) => {
    console.log('Public token:', publicToken);
    console.log('Metadata:', metadata);
    // Handle successful connection
  };

  const handleExit = (error: any, metadata: any) => {
    if (error) {
      console.error('Plaid error:', error);
    }
    // Handle user exit or error
  };

  return (
    <PlaidLinkComponent
      onSuccess={handleSuccess}
      onExit={handleExit}
    />
  );
};
```

### Using the Controller Hook
```tsx
import { usePlaidLinkController } from '../modules/Plaid/controllers';

const MyScreen = () => {
  const { openPlaidLink, isLoading, error } = usePlaidLinkController();

  const handleConnect = async () => {
    try {
      await openPlaidLink(
        (publicToken, metadata) => {
          console.log('Success:', publicToken);
        },
        (error, metadata) => {
          console.log('Exit:', error);
        }
      );
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <TouchableOpacity onPress={handleConnect} disabled={isLoading}>
      <Text>Connect Bank Account</Text>
    </TouchableOpacity>
  );
};
```

## 🔐 Security Considerations

### 1. Environment Variables
Make sure these are set in your backend:
```env
PLAID_CLIENT_ID=your_client_id
PLAID_SECRET=your_secret_key
PLAID_ENV=sandbox # or production
```

### 2. Webhook Security
If using webhooks, implement proper verification:
```javascript
const crypto = require('crypto');

const verifyWebhook = (req, res, next) => {
  const signature = req.headers['plaid-verification'];
  const body = JSON.stringify(req.body);
  
  const expectedSignature = crypto
    .createHmac('sha256', process.env.PLAID_WEBHOOK_SECRET)
    .update(body)
    .digest('base64');
    
  if (signature !== expectedSignature) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  
  next();
};
```

## 🚀 Testing

### Sandbox Environment
- Use Plaid's sandbox environment for testing
- Test credentials are available in Plaid Dashboard
- All transactions are simulated

### Production Checklist
- [ ] Update to production environment
- [ ] Configure proper webhook URLs
- [ ] Set up proper error monitoring
- [ ] Test with real bank credentials
- [ ] Implement proper logging

## 📚 Additional Resources

- [Plaid React Native Documentation](https://plaid.com/docs/link/react-native/)
- [Plaid API Reference](https://plaid.com/docs/api/)
- [Plaid Webhooks Guide](https://plaid.com/docs/api/webhooks/)
- [Plaid Security Best Practices](https://plaid.com/docs/security/)

## ⚠️ Important Notes

1. **Link Tokens are short-lived** - Always create a new one for each Link session
2. **Public Tokens are one-time use** - Exchange them immediately after receiving
3. **Access Tokens are sensitive** - Store them securely and never expose them to the client
4. **Android Package Name** - Required for OAuth institutions on Android
5. **Webhook URLs** - Must be HTTPS in production

Your implementation is now compliant with the official Plaid documentation and should work reliably in production!
