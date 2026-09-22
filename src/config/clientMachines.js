// Machine configuration for Summit BWT clients.
// Machines are referenced by id only — Blynk device tokens live server-side in
// the BLYNK_TOKENS environment variable (see api/blynk.js), and portal
// passwords live in PORTAL_USERS (see api/login.js). No secrets belong here.

// Machine configurations - each client's machines
export const CLIENT_MACHINES = {
  'data@jt-group.co.nz': [
    {
      id: 'jt_machine_01',
      name: 'JT Machine 1',
      type: 'electric',
      location: 'Auckland CBD',
      gps: '-36.8485,174.7633', // mock fallback — used when no live GPS (V22)
      operator: 'JT Group'
    },
    {
      id: 'jt_machine_02',
      name: 'JT Machine 2',
      type: 'electric',
      location: 'Auckland North Shore',
      gps: '-36.7920,174.7490',
      operator: 'JT Group'
    },
    {
      id: 'jt_machine_03',
      name: 'JT Machine 3',
      type: 'electric',
      location: 'Hamilton',
      gps: '-37.7870,175.2793',
      operator: 'JT Group'
    },
    {
      id: 'jt_machine_04',
      name: 'JT Machine 4',
      type: 'electric',
      location: 'Wellington',
      gps: '-41.2865,174.7762',
      operator: 'JT Group'
    },
    {
      id: 'jt_machine_05',
      name: 'JT Machine 5 - Aoraki_3',
      type: 'electric',
      location: 'Christchurch',
      gps: '-43.5321,172.6362',
      operator: 'LMRC Ltd.'
    },
    {
      id: 'jt_machine_06',
      name: 'JT Machine 6',
      type: 'electric',
      location: 'Tauranga',
      gps: '-37.6878,176.1651',
      operator: 'JT Group'
    },
    {
      id: 'jt_machine_07',
      name: 'JT Machine 7',
      type: 'electric',
      location: 'Rotorua',
      gps: '-38.1368,176.2497',
      operator: 'JT Group'
    },
    {
      id: 'jt_machine_08',
      name: 'JT Machine 8',
      type: 'electric',
      location: 'Napier',
      gps: '-39.4928,176.9120',
      operator: 'JT Group'
    },
    {
      id: 'jt_machine_09',
      name: 'JT Machine 9',
      type: 'electric',
      location: 'Palmerston North',
      gps: '-40.3523,175.6082',
      operator: 'JT Group'
    },
    {
      id: 'jt_machine_10',
      name: 'JT Machine 10',
      type: 'electric',
      location: 'Dunedin',
      gps: '-45.8788,170.5028',
      operator: 'JT Group'
    },
    {
      id: 'jt_machine_11',
      name: 'JT Machine 11',
      type: 'electric',
      location: 'New Plymouth',
      gps: '-39.0579,174.0806',
      operator: 'JT Group'
    }
  ]
  // Future clients will be added here with their machine configurations
};

// Client portal configurations
export const CLIENT_CONFIGS = {
  'data@jt-group.co.nz': {
    name: 'JT Group',
    logo: '/media/logos/jt-group.png',
    primaryContact: 'data@jt-group.co.nz',
    timezone: 'Pacific/Auckland'
  }
  // Future clients will be added here
};

// Virtual Pin Mappings (Based on Blynk dashboard configuration)
export const BLYNK_PINS = {
  // Core operational pins
  OUTPUT: 'V0',                    // Machine output status (on/off)
  BATTERY_PERCENT: 'V1',          // Battery level percentage
  CHARGING_STATUS: 'V2',          // Charging status (0/1)
  DOLLAR_COST_PER_KW: 'V3',       // Cost per kilowatt hour
  CRITICAL_CONTROL_FLAG: 'V4',    // Critical control flag
  MANUAL_OVERRIDE: 'V5',          // Manual override status
  MOTOR_SPEED: 'V6',              // Motor speed (0-4000)
  MOTOR_POWER: 'V7',              // Motor power (W)
  FLOW_RATE: 'V8',                // Water flow rate (l/min)
  MOTOR_TEMP: 'V9',               // Motor temperature (°C)
  CONTROLLER_TEMP: 'V10',         // Controller temperature (°C)
  VOLUME_LITERS: 'V11',           // Total water volume used (liters)
  REMOTE_THROTTLE: 'V12',         // Remote throttle percentage
  BLASTING_HOURS: 'V13',          // Active blasting hours
  UPDATE_KAIRANGI: 'V14',         // Update Kairangi firmware
  VERSION_KAIRANGI: 'V15',        // Kairangi firmware version
  UPDATE_AORAKI: 'V16',           // Update Aoraki firmware
  VERSION_AORAKI: 'V17',          // Aoraki firmware version
  FAULT_CODE: 'V18',              // Fault code
  RELATIVE_HUMIDITY: 'V19',       // Relative humidity
  SMART_IDLE: 'V20',              // Smart idle status
  SMART_IDLE_DELAY: 'V21',        // Smart idle delay (seconds)
  LOCATION: 'V22',                // GPS location
  PCB_TEMPERATURE: 'V23',         // PCB temperature (°C)
  MIN_CELL_VOLTAGE: 'V24',        // Minimum cell voltage (V)
  MAX_CELL_VOLTAGE: 'V25',        // Maximum cell voltage (V)
  MIN_CELL_TEMPERATURE: 'V26',    // Minimum cell temperature (°C)
  MAX_CELL_TEMPERATURE: 'V27',    // Maximum cell temperature (°C)
  SHUNT_VOLTAGE: 'V28',           // Shunt voltage (V)
  SHUNT_AMPERES: 'V29',           // Shunt amperes (A)
  CHARGING_POWER: 'V30',          // Charging power (kW)
  REMAINING_AH: 'V31',            // Remaining ampere hours
  STATE_OF_HEALTH: 'V32',         // State of health percentage
  TOTAL_KWH: 'V33',               // Total kilowatt hours (kWh)
  KW_COST: 'V34',                 // Kilowatt cost
  CHARGING_TIME: 'V35',           // Charging time
  CHARGER_OVERRIDE: 'V36',        // Charger override
  CO2_EMISSIONS: 'V37',           // CO2 emissions saved (kg)
  ECO_MILEAGE: 'V38',             // Eco mileage equivalent (km)
  ECO_TREES: 'V39',               // Eco trees equivalent
  FAULT_MESSAGE: 'V40',           // Fault message
  MONTHLY_KWH: 'V41',             // Monthly kilowatt hours
  VOLUME_PER_MIN: 'V42'           // Volume per minute
};

// Pin categories for easier data fetching
export const PIN_CATEGORIES = {
  OPERATIONAL: ['V0', 'V1', 'V2', 'V5', 'V6', 'V7', 'V8', 'V9', 'V10', 'V12', 'V13', 'V20', 'V21'],
  ENVIRONMENTAL: ['V11', 'V37', 'V38', 'V39', 'V33', 'V34', 'V41'],
  BATTERY: ['V1', 'V2', 'V24', 'V25', 'V26', 'V27', 'V28', 'V29', 'V30', 'V31', 'V32', 'V35', 'V36'],
  TEMPERATURE: ['V9', 'V10', 'V19', 'V23', 'V26', 'V27'],
  FAULT: ['V4', 'V18', 'V40'],
  VERSION: ['V15', 'V16', 'V17'],
  LOCATION: ['V22']
};

// Helper function to check if a client has machine access
export function hasClientAccess(email) {
  return CLIENT_MACHINES.hasOwnProperty(email);
}

// Get client configuration
export function getClientConfig(email) {
  return CLIENT_CONFIGS[email] || null;
}

// Get all machines for a client
export function getClientMachines(email) {
  return CLIENT_MACHINES[email] || [];
}