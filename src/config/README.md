# Adding New Clients to Summit BWT Portal

## Quick Start

To add a new client to the portal:

1. **Edit `clientMachines.js`**
2. Add the client's machines to `CLIENT_MACHINES`
3. Add the client's company details to `CLIENT_CONFIGS`

## Step-by-Step Guide

### 1. Get Blynk Machine Tokens

Each machine needs a Blynk auth token. Get these from:
- The Blynk dashboard for the machine
- Or from the Summit BWT team

### 2. Add Machine Configuration

In `clientMachines.js`, add to `CLIENT_MACHINES`:

```javascript
'client@email.com': [
  {
    id: 'machine_unique_id',
    name: 'Machine Display Name',
    token: 'BLYNK_AUTH_TOKEN_HERE', // From Blynk dashboard
    type: 'electric', // or 'brush'
    location: 'City Name',
    operator: 'Operator Company Name',
    coordinates: { // Optional
      lat: -36.7616,
      lng: 174.7290
    }
  }
  // Add more machines as needed
]
```

### 3. Add Client Configuration

In the same file, add to `CLIENT_CONFIGS`:

```javascript
'client@email.com': {
  name: 'Company Name',
  logo: 'https://url-to-company-logo.png',
  validPassword: 'secure_password', // Temporary - replace with proper auth
  primaryContact: 'contact@email.com',
  timezone: 'Pacific/Auckland' // or appropriate timezone
}
```

### 4. Test the Login

1. Run the app: `npm start`
2. Go to `/client-portal`
3. Login with the client email and password
4. Verify machine data is loading from Blynk

## Blynk Pin Mappings

The system reads these Blynk virtual pins:

- **V13** - Blasting Hours (total runtime)
- **V11** - Volume Liters (water used)
- **V8** - Emissions Saved (kg CO2)
- **V12** - Kilowatt Hours (power consumption)
- **V1** - Battery Percent
- **V3** - Water Flow Rate
- **V5** - Machine Status (1=running, 0=idle)
- **V15** - Firmware Version

## Security Notes

⚠️ **Important**: The current password system is temporary. In production:
1. Implement proper authentication (OAuth, JWT, etc.)
2. Store credentials securely
3. Use environment variables for sensitive data
4. Never commit real passwords to the repository

## Troubleshooting

If machine data isn't showing:
1. Check the Blynk token is correct
2. Verify the machine is online in Blynk dashboard
3. Check browser console for API errors
4. Ensure CORS is enabled for your domain in Blynk

## Contact

For Blynk tokens or assistance:
- Email: ray@summitbwt.com
- Summit BWT Technical Team