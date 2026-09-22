// Background Job Tracker - Runs continuously to track all machine jobs
// This service monitors all machines even when clients are not logged in

import { CLIENT_MACHINES, BLYNK_PINS as PINS, PIN_CATEGORIES } from '../config/clientMachines';

// Reads go through the serverless proxy (api/blynk.js) — no tokens client-side.
const BLYNK_BASE_URL = '/api/blynk';

class BackgroundJobTracker {
  constructor() {
    this.baseURL = BLYNK_BASE_URL;
    this.jobSessions = new Map(); // Track active job sessions
    this.jobHistory = new Map(); // Store completed job history
    this.isRunning = false;
    this.refreshInterval = null;
    this.refreshIntervalMs = 2 * 60 * 60 * 1000; // 2 hours
  }

  // Start background tracking
  start() {
    if (this.isRunning) {
      console.log('Background job tracker already running');
      return;
    }

    console.log('Starting background job tracker...');
    this.isRunning = true;
    
    // Load existing job history from localStorage
    this.loadJobHistory();
    
    // Start tracking immediately
    this.trackAllJobs();
    
    // Set up interval for continuous tracking
    this.refreshInterval = setInterval(() => {
      this.trackAllJobs();
    }, this.refreshIntervalMs);
  }

  // Stop background tracking
  stop() {
    if (!this.isRunning) {
      return;
    }

    console.log('Stopping background job tracker...');
    this.isRunning = false;
    
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = null;
    }
  }

  // Load job history from localStorage
  loadJobHistory() {
    try {
      const stored = localStorage.getItem('summit_job_history');
      if (stored) {
        const parsed = JSON.parse(stored);
        this.jobHistory = new Map(Object.entries(parsed));
        console.log('Loaded job history from storage:', this.jobHistory.size, 'clients');
      }
    } catch (error) {
      console.error('Error loading job history:', error);
    }
  }

  // Save job history to localStorage
  saveJobHistory() {
    try {
      const obj = Object.fromEntries(this.jobHistory);
      localStorage.setItem('summit_job_history', JSON.stringify(obj));
    } catch (error) {
      console.error('Error saving job history:', error);
    }
  }

  // Get value from a virtual pin
  async getPin(machineId, pin) {
    try {
      const response = await fetch(`${this.baseURL}?machine=${machineId}&pin=${pin}`);
      if (!response.ok) {
        return null;
      }
      const text = await response.text();
      return text;
    } catch (error) {
      console.error('Error getting pin value:', error);
      return null;
    }
  }

  // Get multiple pin values
  async getMultiplePins(machineId, pins) {
    try {
      const results = {};
      for (const pin of pins) {
        const value = await this.getPin(machineId, pin);
        results[pin] = value;
      }
      return results;
    } catch (error) {
      console.error('Error getting multiple pins:', error);
      return {};
    }
  }

  // Check if machine is online
  async isMachineOnline(machineId) {
    try {
      const response = await fetch(`${this.baseURL}?machine=${machineId}&op=connected`);
      if (!response.ok) return false;
      const text = await response.text();
      return text === 'true';
    } catch (error) {
      console.error('Error checking machine status:', error);
      return false;
    }
  }

  // Get comprehensive machine data
  async getComprehensiveMachineData(machineId) {
    try {
      const allPins = [
        ...PIN_CATEGORIES.OPERATIONAL,
        ...PIN_CATEGORIES.ENVIRONMENTAL,
        ...PIN_CATEGORIES.BATTERY,
        ...PIN_CATEGORIES.TEMPERATURE,
        ...PIN_CATEGORIES.FAULT,
        ...PIN_CATEGORIES.VERSION,
        ...PIN_CATEGORIES.LOCATION
      ];
      
      const pinData = await this.getMultiplePins(machineId, allPins);
      
      // Parse GPS location if available
      let location = null;
      if (pinData[PINS.LOCATION] && pinData[PINS.LOCATION] !== '0.0,0.0') {
        const [lat, lng] = pinData[PINS.LOCATION].split(',').map(coord => parseFloat(coord));
        if (!isNaN(lat) && !isNaN(lng)) {
          location = { lat, lng };
        }
      }
      
      return {
        machineId,
        timestamp: new Date().toISOString(),
        isOnline: true,
        location,
        operational: {
          output: parseInt(pinData[PINS.OUTPUT] || '0'),
          batteryPercent: parseInt(pinData[PINS.BATTERY_PERCENT] || '0'),
          chargingStatus: parseInt(pinData[PINS.CHARGING_STATUS] || '0'),
          motorSpeed: parseInt(pinData[PINS.MOTOR_SPEED] || '0'),
          motorPower: parseInt(pinData[PINS.MOTOR_POWER] || '0'),
          flowRate: parseInt(pinData[PINS.FLOW_RATE] || '0'),
          manualOverride: parseInt(pinData[PINS.MANUAL_OVERRIDE] || '0'),
          smartIdle: parseInt(pinData[PINS.SMART_IDLE] || '0'),
          smartIdleDelay: parseInt(pinData[PINS.SMART_IDLE_DELAY] || '0')
        },
        environmental: {
          volumeLiters: parseFloat(pinData[PINS.VOLUME_LITERS] || '0'),
          co2Emissions: parseFloat(pinData[PINS.CO2_EMISSIONS] || '0'),
          totalKwh: parseFloat(pinData[PINS.TOTAL_KWH] || '0'),
          ecoMileage: parseFloat(pinData[PINS.ECO_MILEAGE] || '0'),
          ecoTrees: parseFloat(pinData[PINS.ECO_TREES] || '0'),
          monthlyKwh: parseFloat(pinData[PINS.MONTHLY_KWH] || '0'),
          volumePerMin: parseFloat(pinData[PINS.VOLUME_PER_MIN] || '0')
        },
        rawData: pinData
      };
    } catch (error) {
      console.error('Error getting comprehensive machine data:', error);
      return null;
    }
  }

  // Calculate duration between two timestamps
  calculateDuration(startTime, endTime) {
    const start = new Date(startTime);
    const end = new Date(endTime);
    const diffMs = end - start;
    const diffHours = diffMs / (1000 * 60 * 60);
    return Math.round(diffHours * 100) / 100;
  }

  // Track jobs for all machines across all clients
  async trackAllJobs() {
    console.log('Background tracking: Checking all machines for job changes...');
    
    for (const [clientEmail, machines] of Object.entries(CLIENT_MACHINES)) {
      await this.trackClientJobs(clientEmail, machines);
    }
    
    // Save job history after each tracking cycle
    this.saveJobHistory();
  }

  // Track jobs for a specific client's machines
  async trackClientJobs(clientEmail, machines) {
    if (!this.jobHistory.has(clientEmail)) {
      this.jobHistory.set(clientEmail, []);
    }
    
    for (const machine of machines) {
      try {
        const machineData = await this.getComprehensiveMachineData(machine.id);
        if (!machineData) continue;
        
        const sessionKey = `${clientEmail}_${machine.id}`;
        const isRunning = machineData.operational.output === 1;
        const currentSession = this.jobSessions.get(sessionKey);
        
        if (isRunning && !currentSession) {
          // Machine just started - create new job session
          const newSession = {
            id: `${machine.id}_${Date.now()}`,
            machineId: machine.id,
            machineName: machine.name,
            clientEmail: clientEmail,
            startTime: new Date().toISOString(),
            startLocation: machineData.location,
            startStats: {
              batteryPercent: machineData.operational.batteryPercent,
              volumeLiters: machineData.environmental.volumeLiters,
              totalKwh: machineData.environmental.totalKwh,
              blastingHours: parseFloat(machineData.rawData[PINS.BLASTING_HOURS] || '0')
            },
            status: 'active'
          };
          
          this.jobSessions.set(sessionKey, newSession);
          console.log(`Background: Job session started for ${machine.name} (${clientEmail})`);
          
        } else if (!isRunning && currentSession) {
          // Machine just stopped - complete the job session
          const endTime = new Date().toISOString();
          const endStats = {
            batteryPercent: machineData.operational.batteryPercent,
            volumeLiters: machineData.environmental.volumeLiters,
            totalKwh: machineData.environmental.totalKwh,
            blastingHours: parseFloat(machineData.rawData[PINS.BLASTING_HOURS] || '0')
          };
          
          const completedJob = {
            ...currentSession,
            endTime,
            endLocation: machineData.location,
            endStats,
            duration: this.calculateDuration(currentSession.startTime, endTime),
            waterUsed: endStats.volumeLiters - currentSession.startStats.volumeLiters,
            kwhUsed: endStats.totalKwh - currentSession.startStats.totalKwh,
            blastingHours: endStats.blastingHours - currentSession.startStats.blastingHours,
            co2Saved: (endStats.totalKwh - currentSession.startStats.totalKwh) * 0.39,
            status: 'completed'
          };
          
          // Add to job history
          this.jobHistory.get(clientEmail).push(completedJob);
          this.jobSessions.delete(sessionKey);
          console.log(`Background: Job session completed for ${machine.name} (${clientEmail}):`, completedJob);
        }
      } catch (error) {
        console.error(`Background: Error tracking job session for machine ${machine.name}:`, error);
      }
    }
  }

  // Get job history for a specific client.
  // Falls back to mock history when no real jobs have been recorded yet, so the
  // portal has something to show during demos. Real tracked jobs always take
  // precedence once they exist.
  getJobHistory(clientEmail) {
    const real = this.jobHistory.get(clientEmail) || [];
    if (real.length > 0) return real;
    return this.getMockJobHistory(clientEmail);
  }

  // Generate realistic mock wash jobs for a client's machines (demo data).
  getMockJobHistory(clientEmail) {
    const machines = CLIENT_MACHINES[clientEmail] || [];
    if (machines.length === 0) return [];

    // A representative site address per machine location
    const siteByCity = {
      'Auckland CBD': '85 Queen Street, Auckland CBD',
      'Auckland North Shore': '12 Apollo Drive, Albany',
      'Hamilton': '210 Victoria Street, Hamilton Central',
      'Wellington': '40 Panama Street, Wellington CBD',
      'Christchurch': '166 Cashel Street, Christchurch',
      'Tauranga': '21 Devonport Road, Tauranga',
      'Rotorua': '1130 Pukaki Street, Rotorua',
      'Napier': '36 Marine Parade, Napier',
      'Palmerston North': '52 The Square, Palmerston North',
      'Dunedin': '194 George Street, Dunedin',
      'New Plymouth': '32 Devon Street West, New Plymouth',
    };

    // Each spec: which machine, how many days ago, duration (h), water (L), CO2 (kg)
    const specs = [
      { mi: 0, daysAgo: 1, hours: 3.4, water: 520, co2: 4.1 },
      { mi: 3, daysAgo: 2, hours: 5.1, water: 780, co2: 6.2 },
      { mi: 1, daysAgo: 3, hours: 2.6, water: 410, co2: 3.3 },
      { mi: 5, daysAgo: 4, hours: 4.0, water: 610, co2: 4.8 },
      { mi: 2, daysAgo: 6, hours: 6.2, water: 940, co2: 7.5 },
      { mi: 7, daysAgo: 8, hours: 3.1, water: 470, co2: 3.7 },
      { mi: 4, daysAgo: 10, hours: 4.7, water: 700, co2: 5.6 },
      { mi: 9, daysAgo: 12, hours: 2.9, water: 440, co2: 3.5 },
      { mi: 6, daysAgo: 15, hours: 5.5, water: 830, co2: 6.6 },
      { mi: 0, daysAgo: 18, hours: 3.8, water: 580, co2: 4.6 },
      { mi: 8, daysAgo: 22, hours: 4.3, water: 650, co2: 5.1 },
      { mi: 10, daysAgo: 27, hours: 3.2, water: 490, co2: 3.9 },
    ];

    const DAY_MS = 24 * 60 * 60 * 1000;
    const now = Date.now();

    return specs.map((s, i) => {
      const machine = machines[s.mi % machines.length];
      const ts = new Date(now - s.daysAgo * DAY_MS);
      return {
        id: `mock_${machine.id}_${i}`,
        machineId: machine.id,
        machineName: machine.name,
        clientEmail,
        date: ts.toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric' }),
        timestamp: ts.toISOString(),
        duration: `${s.hours.toFixed(1)}h`,
        waterUsed: s.water,
        co2Saved: s.co2,
        location: machine.gps,                                  // "lat,lng" for the expandable map
        site: siteByCity[machine.location] || machine.location, // human-readable site
        status: 'completed',
      };
    });
  }

  // Get all active job sessions
  getActiveSessions() {
    return Array.from(this.jobSessions.values());
  }

  // Get statistics
  getStats() {
    const totalJobs = Array.from(this.jobHistory.values()).reduce((sum, jobs) => sum + jobs.length, 0);
    const activeJobs = this.jobSessions.size;
    const totalClients = this.jobHistory.size;
    
    return {
      totalJobs,
      activeJobs,
      totalClients,
      isRunning: this.isRunning
    };
  }
}

// Create singleton instance
const backgroundJobTracker = new BackgroundJobTracker();

// Auto-start when module loads (in browser environment)
if (typeof window !== 'undefined') {
  // Start background tracking when the page loads
  window.addEventListener('load', () => {
    backgroundJobTracker.start();
  });
  
  // Stop when page unloads
  window.addEventListener('beforeunload', () => {
    backgroundJobTracker.stop();
  });
}

export default backgroundJobTracker;
