# Summit BWT Website Architecture

## Overview
This is a React-based web application for Summit BWT (Building Wash Technology), featuring a public homepage and a secure client portal that connects to Blynk IoT platform for real-time machine monitoring.

## Project Structure
```
SummitWeb/
├── public/              # Static assets
│   ├── index.html       # Main HTML template
│   ├── favicon.ico      # Website favicon
│   └── summit-logo.svg  # Company logo
├── src/
│   ├── components/      # React components
│   │   ├── Homepage.js  # Public landing page
│   │   └── ClientPortal.js # Authenticated client dashboard
│   ├── services/        # External service integrations
│   │   └── blynkService.js # Blynk IoT API integration
│   ├── config/          # Configuration files
│   │   └── clientMachines.js # Client and machine configurations
│   ├── App.js           # Main app component with routing
│   └── index.js         # Application entry point
└── package.json         # Dependencies and scripts
```

## Data Flow

### 1. Client Authentication
```
User Login → ClientPortal.js → Check credentials in clientMachines.js → Grant/Deny Access
```

### 2. Real-Time Data Fetching
```
Authenticated Client → blynkService.js → Blynk API → Machine Data → Display in Portal
```

### 3. Blynk Integration
The application reads these virtual pins from Blynk:
- **V13**: Total blasting hours
- **V11**: Water volume used (liters)
- **V8**: CO2 emissions saved (kg)
- **V12**: Power consumption (kWh)
- **V1**: Battery percentage
- **V3**: Water flow rate
- **V5**: Machine status (1=running, 0=idle)
- **V15**: Firmware version

## Secrets & Environment Variables

No credentials or device tokens live in this repository or the client bundle.
All secrets are environment variables configured in Vercel (Project →
Settings → Environment Variables):

- `BLYNK_TOKENS` — JSON mapping machine id → Blynk device token, consumed by
  `api/blynk.js` (the serverless proxy all portal reads go through)
- `PORTAL_USERS` — JSON mapping email → `{ password, name }`, consumed by
  `api/login.js`
- `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` — contact form
  relay, consumed by `api/contact.js`

See `.env.example` for the exact shapes.

## Adding New Clients

### Step 1: Obtain Required Information
- Blynk auth token (from machine's Blynk dashboard)
- Company logo URL
- Client email address

### Step 2: Update Configuration

Display data (no secrets) goes in `/src/config/clientMachines.js`:

```javascript
CLIENT_MACHINES = {
  'client@email.com': [{
    id: 'unique_machine_id',      // referenced by the api/blynk.js proxy
    name: 'Machine Display Name',
    type: 'electric', // or 'brush'
    location: 'City Name',
    operator: 'Operating Company'
  }]
}

CLIENT_CONFIGS = {
  'client@email.com': {
    name: 'Company Name',
    logo: 'https://company-logo-url.png',
    primaryContact: 'contact@email.com',
    timezone: 'Pacific/Auckland'
  }
}
```

Secrets go in the Vercel environment variables:
- add the machine's token to `BLYNK_TOKENS` under its machine id
- add the client's login to `PORTAL_USERS`

### Step 3: Test Integration
1. Run development server: `npm start`
2. Navigate to `/client-portal`
3. Login with new credentials
4. Verify machine data loads from Blynk

## Key Components

### Homepage.js
- Public-facing landing page
- Company information and services
- Embedded Vimeo video demonstration
- Contact information

### ClientPortal.js
- Secure login system
- Real-time machine metrics dashboard
- Environmental impact calculations
- Job breakdown view (when data available)

### blynkService.js
- Handles all Blynk API communications
- Aggregates data from multiple machines
- Calculates environmental metrics
- Manages connection status

### clientMachines.js
- Central configuration for all clients
- Machine-to-client mapping
- Authentication credentials
- Helper functions for access control

## Security Considerations

**Current Implementation**:
- Credentials validated server-side (`api/login.js` against `PORTAL_USERS`)
- Blynk device tokens held server-side (`api/blynk.js` against `BLYNK_TOKENS`)
- Session held in `sessionStorage` (no server session yet)

📋 **Production Requirements**:
1. Implement proper authentication (JWT/OAuth)
2. Use environment variables for sensitive data
3. Add session management and timeout
4. Implement HTTPS only
5. Add rate limiting for API calls
6. Use secure password hashing (bcrypt)
7. Add audit logging

## API Endpoints Used

### Blynk Cloud API
Base URL: `https://blynk.cloud/external/api`

- `GET /get?token={token}&pin={pin}` - Read single pin value
- `GET /isHardwareConnected?token={token}` - Check machine status

## Deployment

### Development
```bash
npm install  # Install dependencies
npm start    # Start development server on port 3000
```

### Production Build
```bash
npm run build  # Creates optimized build in /build directory
```

### Environment Requirements
- Node.js 14+ 
- NPM 6+
- Modern browser with JavaScript enabled

## Performance

### Current Stats
- Bundle size: ~78KB (gzipped)
- CSS size: ~5.5KB (gzipped)
- Load time: <2 seconds on 3G
- Lighthouse score: 90+

### Optimizations
- Code splitting via React Router
- Lazy loading for portal component
- Minified production build
- Image optimization (external CDN)

## Maintenance

### Regular Tasks
1. Update Blynk tokens if machines change
2. Add new clients as they onboard
3. Monitor API rate limits
4. Check for React/dependency updates

### Troubleshooting
- **No data showing**: Check Blynk token validity
- **Login fails**: Verify credentials in clientMachines.js
- **API errors**: Check browser console, verify CORS settings
- **Build errors**: Run `npm install` to update dependencies

## Future Enhancements

### Planned Features
- [ ] Proper authentication system
- [ ] User management dashboard
- [ ] Historical data graphs
- [ ] Email notifications
- [ ] Mobile app version
- [ ] Multi-language support
- [ ] Export reports as PDF

### Technical Improvements
- [ ] TypeScript migration
- [ ] Unit test coverage
- [ ] E2E testing with Cypress
- [ ] CI/CD pipeline
- [ ] Docker containerization
- [ ] API caching layer
- [ ] WebSocket for real-time updates

## Contact

For technical support or questions:
- Email: ray@summitbwt.com
- Summit BWT Technical Team