// Blynk API Service for Summit BWT Machines
import { CLIENT_MACHINES, BLYNK_PINS as PINS, PIN_CATEGORIES, hasClientAccess } from '../config/clientMachines';

// All Blynk reads go through the serverless proxy (api/blynk.js), which maps
// machine ids to device tokens server-side. The browser never sees a token.
const BLYNK_BASE_URL = '/api/blynk';

class BlynkService {
  constructor() {
    this.baseURL = BLYNK_BASE_URL;
    this.jobSessions = new Map(); // Track active job sessions
    this.jobHistory = new Map(); // Store completed job history
  }

  // Get value from a virtual pin
  async getPin(machineId, pin) {
    try {
      const response = await fetch(`${this.baseURL}?machine=${machineId}&pin=${pin}`);
      if (!response.ok) {
        console.error('Failed to fetch pin data');
        return null;
      }
      const text = await response.text();
      // Blynk returns just the value as plain text for single pin
      return text;
    } catch (error) {
      console.error('Error getting pin value:', error);
      return null;
    }
  }

  // Get multiple pin values in a single batched request.
  // Blynk's external API accepts multiple pins (e.g. /get?token=X&V11&V13) and
  // returns a JSON object keyed by pin. This collapses N round-trips into one.
  // Falls back to concurrent per-pin requests if the batch response can't be parsed.
  async getMultiplePins(machineId, pins) {
    if (!pins || pins.length === 0) return {};
    try {
      const query = pins.map((p) => encodeURIComponent(p)).join(',');
      const response = await fetch(`${this.baseURL}?machine=${machineId}&pins=${query}`);
      if (response.ok) {
        const parsed = await response.json();
        // Normalise: ensure every requested pin has a key (Blynk may omit empties)
        const results = {};
        for (const pin of pins) {
          results[pin] = parsed[pin] != null ? String(parsed[pin]) : null;
        }
        return results;
      }
    } catch (error) {
      // Fall through to the per-pin path below
    }

    // Fallback: fetch every pin concurrently (still parallel, just more requests)
    const values = await Promise.all(pins.map((pin) => this.getPin(machineId, pin)));
    const results = {};
    pins.forEach((pin, i) => {
      results[pin] = values[i];
    });
    return results;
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

  // Get aggregated machine data for a client
  async getClientMachineData(clientEmail) {
    // Check if client has machine access
    if (!hasClientAccess(clientEmail)) {
      console.log('No machine access for:', clientEmail);
      return {
        totalRuntimeHours: 0,
        totalWaterUsed: 0,
        carbonEmissionsSaved: 0,
        jobsCompleted: 0,
        averageJobDuration: 0,
        waterSavedPercentage: 0,
        machinesOnline: 0,
        totalMachines: 0
      };
    }
    
    const machines = CLIENT_MACHINES[clientEmail];

    let aggregatedData = {
      totalRuntimeHours: 0,
      totalWaterUsed: 0,
      carbonEmissionsSaved: 0,
      jobsCompleted: 0,
      averageJobDuration: 0,
      waterSavedPercentage: 85,
      machinesOnline: 0,
      totalMachines: machines.length
    };

    // Fetch all machines concurrently, then fold the results into the aggregate.
    const perMachine = await Promise.all(
      machines.map(async (machine) => {
        try {
          const [isOnline, pins] = await Promise.all([
            this.isMachineOnline(machine.id),
            this.getMultiplePins(machine.id, [
              PINS.BLASTING_HOURS,  // V13 = Active blasting hours
              PINS.VOLUME_LITERS,   // V11 = Total water volume used
              PINS.CO2_EMISSIONS,   // V37 = CO2 emissions saved (kg)
              PINS.TOTAL_KWH,       // V33 = Total kilowatt hours
              PINS.ECO_MILEAGE,     // V38 = Eco mileage equivalent (km)
              PINS.ECO_TREES,       // V39 = Eco trees equivalent
              PINS.MANUAL_OVERRIDE  // V5 = Manual override status
            ])
          ]);
          if (!isOnline) return null;

          const blastingHours = parseFloat(pins[PINS.BLASTING_HOURS] || '0');
          const volumeLiters = parseFloat(pins[PINS.VOLUME_LITERS] || '0');
          const emissionsSaved = parseFloat(pins[PINS.CO2_EMISSIONS] || '0');
          const kwhValue = parseFloat(pins[PINS.TOTAL_KWH] || '0');
          // Electric vs diesel generator: 0.39 kg CO2 saved per kWh
          const actualEmissions = emissionsSaved > 0 ? emissionsSaved : kwhValue * 0.39;

          return { blastingHours, volumeLiters, actualEmissions };
        } catch (error) {
          console.error(`Error fetching data for machine ${machine.name}:`, error);
          return null;
        }
      })
    );

    for (const m of perMachine) {
      if (!m) continue;
      aggregatedData.machinesOnline++;
      aggregatedData.totalRuntimeHours += m.blastingHours;
      aggregatedData.totalWaterUsed += m.volumeLiters;
      aggregatedData.carbonEmissionsSaved += m.actualEmissions;
    }

    // Calculate average job duration if we have jobs
    if (aggregatedData.jobsCompleted > 0) {
      aggregatedData.averageJobDuration = (aggregatedData.totalRuntimeHours / aggregatedData.jobsCompleted).toFixed(1);
    } else {
      aggregatedData.averageJobDuration = 0;
    }
    
    return aggregatedData;
  }

  // Get comprehensive machine data including all operational pins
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
      
      // Locations are mock-only for now: use the machine's config coordinates.
      const configMachine = Object.values(CLIENT_MACHINES)
        .flat()
        .find((m) => m.id === machineId);
      const gps = configMachine?.gps || null;
      let location = null;
      if (gps) {
        const [lat, lng] = gps.split(',').map(Number);
        if (!isNaN(lat) && !isNaN(lng)) location = { lat, lng };
      }

      return {
        machineId,
        timestamp: new Date().toISOString(),
        isOnline: true,
        gps,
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
        battery: {
          remainingAh: parseInt(pinData[PINS.REMAINING_AH] || '0'),
          stateOfHealth: parseInt(pinData[PINS.STATE_OF_HEALTH] || '0'),
          minCellVoltage: parseFloat(pinData[PINS.MIN_CELL_VOLTAGE] || '0'),
          maxCellVoltage: parseFloat(pinData[PINS.MAX_CELL_VOLTAGE] || '0'),
          shuntVoltage: parseFloat(pinData[PINS.SHUNT_VOLTAGE] || '0'),
          shuntAmperes: parseFloat(pinData[PINS.SHUNT_AMPERES] || '0'),
          chargingPower: parseFloat(pinData[PINS.CHARGING_POWER] || '0'),
          chargingTime: pinData[PINS.CHARGING_TIME] || '',
          chargerOverride: parseInt(pinData[PINS.CHARGER_OVERRIDE] || '0')
        },
        temperature: {
          motorTemp: parseInt(pinData[PINS.MOTOR_TEMP] || '0'),
          controllerTemp: parseInt(pinData[PINS.CONTROLLER_TEMP] || '0'),
          pcbTemp: parseInt(pinData[PINS.PCB_TEMPERATURE] || '0'),
          relativeHumidity: parseInt(pinData[PINS.RELATIVE_HUMIDITY] || '0'),
          minCellTemp: parseInt(pinData[PINS.MIN_CELL_TEMPERATURE] || '0'),
          maxCellTemp: parseInt(pinData[PINS.MAX_CELL_TEMPERATURE] || '0')
        },
        fault: {
          criticalControlFlag: parseInt(pinData[PINS.CRITICAL_CONTROL_FLAG] || '0'),
          faultCode: pinData[PINS.FAULT_CODE] || '',
          faultMessage: pinData[PINS.FAULT_MESSAGE] || ''
        },
        version: {
          kairangiVersion: pinData[PINS.VERSION_KAIRANGI] || '',
          aorakiVersion: pinData[PINS.VERSION_AORAKI] || ''
        },
        rawData: pinData
      };
    } catch (error) {
      console.error('Error getting comprehensive machine data:', error);
      return null;
    }
  }

  // Track job sessions based on machine output status
  async trackJobSessions(clientEmail) {
    if (!hasClientAccess(clientEmail)) {
      return;
    }
    
    const machines = CLIENT_MACHINES[clientEmail];
    const clientKey = clientEmail;
    
    if (!this.jobHistory.has(clientKey)) {
      this.jobHistory.set(clientKey, []);
    }
    
    for (const machine of machines) {
      try {
        const machineData = await this.getComprehensiveMachineData(machine.id);
        if (!machineData) continue;
        
        const sessionKey = `${clientKey}_${machine.id}`;
        const isRunning = machineData.operational.output === 1;
        const currentSession = this.jobSessions.get(sessionKey);
        
        if (isRunning && !currentSession) {
          // Machine just started - create new job session
          const newSession = {
            id: `${machine.id}_${Date.now()}`,
            machineId: machine.id,
            machineName: machine.name,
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
          console.log(`Job session started for machine ${machine.name}`);
          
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
            co2Saved: (endStats.totalKwh - currentSession.startStats.totalKwh) * 0.39, // 0.39 kg CO2 per kWh
            status: 'completed'
          };
          
          // Add to job history
          this.jobHistory.get(clientKey).push(completedJob);
          this.jobSessions.delete(sessionKey);
          console.log(`Job session completed for machine ${machine.name}:`, completedJob);
        }
      } catch (error) {
        console.error(`Error tracking job session for machine ${machine.name}:`, error);
      }
    }
  }

  // Calculate duration between two timestamps
  calculateDuration(startTime, endTime) {
    const start = new Date(startTime);
    const end = new Date(endTime);
    const diffMs = end - start;
    const diffHours = diffMs / (1000 * 60 * 60);
    return Math.round(diffHours * 100) / 100; // Round to 2 decimal places
  }

  // Get individual machine data for machine breakdown view
  async getIndividualMachineData(clientEmail) {
    // Check if client has machine access
    if (!hasClientAccess(clientEmail)) {
      console.log('No machine access for:', clientEmail);
      return [];
    }
    
    const machines = CLIENT_MACHINES[clientEmail];

    // Locations are mock-only for now: always use the machine's config coordinates
    // (live V22 GPS is ignored — several machines report 0,0 which renders as blank).
    const offlineStats = (machine) => ({
      id: machine.id,
      name: machine.name,
      location: machine.location,
      gps: machine.gps || null,
      operator: machine.operator,
      isOnline: false,
      batteryPercent: 0,
      blastingHours: 0,
      volumeLiters: 0,
      totalKwh: 0,
      co2Saved: 0,
      ecoTrees: 0,
      ecoMileage: 0
    });

    // Fetch every machine concurrently. Within each machine the online-check and
    // the (batched) pin read also run in parallel, so the whole dashboard resolves
    // in roughly one network round-trip instead of one per pin per machine.
    const machineDataArray = await Promise.all(
      machines.map(async (machine) => {
        try {
          const [isOnline, pins] = await Promise.all([
            this.isMachineOnline(machine.id),
            this.getMultiplePins(machine.id, [
              PINS.BATTERY_PERCENT,   // V1 = Battery percentage
              PINS.BLASTING_HOURS,    // V13 = Active blasting hours
              PINS.VOLUME_LITERS,     // V11 = Total water volume used
              PINS.TOTAL_KWH,         // V33 = Total kilowatt hours
              PINS.CO2_EMISSIONS,     // V37 = CO2 emissions saved (kg)
              PINS.ECO_TREES,         // V39 = Eco trees equivalent
              PINS.ECO_MILEAGE        // V38 = Eco mileage equivalent (km)
            ])
          ]);

          if (!isOnline) return offlineStats(machine);

          const totalKwh = parseFloat(pins[PINS.TOTAL_KWH] || '0');
          const directCO2 = parseFloat(pins[PINS.CO2_EMISSIONS] || '0');

          return {
            id: machine.id,
            name: machine.name,
            location: machine.location,
            gps: machine.gps || null,
            operator: machine.operator,
            isOnline: true,
            batteryPercent: parseInt(pins[PINS.BATTERY_PERCENT] || '0'),
            blastingHours: parseFloat(pins[PINS.BLASTING_HOURS] || '0'),
            volumeLiters: parseFloat(pins[PINS.VOLUME_LITERS] || '0'),
            totalKwh,
            // Use direct CO2 reading when present, otherwise derive from kWh
            co2Saved: directCO2 > 0 ? directCO2 : totalKwh * 0.39,
            ecoTrees: parseFloat(pins[PINS.ECO_TREES] || '0'),
            ecoMileage: parseFloat(pins[PINS.ECO_MILEAGE] || '0')
          };
        } catch (error) {
          console.error(`Error fetching data for machine ${machine.name}:`, error);
          return offlineStats(machine);
        }
      })
    );

    return machineDataArray;
  }

  // Get job breakdown for display
  async getJobBreakdown(clientEmail) {
    // Check if client has machine access
    if (!hasClientAccess(clientEmail)) {
      return [];
    }
    
    // Import background tracker dynamically to avoid circular imports
    const backgroundTracker = await import('./backgroundJobTracker');
    const jobs = backgroundTracker.default.getJobHistory(clientEmail);
    
    // Sort by start time (most recent first)
    return jobs.sort((a, b) => new Date(b.startTime) - new Date(a.startTime));
  }

  // Get wash job history for a specific machine
  async getWashJobHistory(machineId) {
    try {
      // Mock data for JT Machine 1 only - for demonstration purposes
      if (machineId === 'jt_machine_01') {
        return this.getMockJobsForJTMachine1();
      }
      
      // Real implementation would fetch historical data from Blynk historical API or database
      // Currently Blynk doesn't provide easy access to historical job breakdowns
      // We need actual historical location data (V22) and output status (V0) over time
      
      console.log(`No historical job data available for machine ${machineId} - requires historical API access`);
      console.log('Real job history requires:');
      console.log('- Historical V22 (GPS location) data over time');
      console.log('- Historical V0 (output status) to detect job start/stop');
      console.log('- Historical water/energy usage data');
      console.log('- This would need Blynk historical API or separate job logging system');
      console.log('- When implemented, jobs will be sorted most recent first');
      
      // Return empty until real historical data source is implemented
      return [];
      
    } catch (error) {
      console.error(`Error fetching wash job history for machine ${machineId}:`, error);
      return [];
    }
  }

  // Mock job history for JT Machine 1 - for demonstration only
  getMockJobsForJTMachine1() {
    const now = new Date();
    
    // Create a few realistic mock jobs (most recent first)
    const mockJobs = [
      {
        jobNumber: 4,
        startTime: new Date(now.getTime() - (2 * 24 * 60 * 60 * 1000)).toISOString(), // 2 days ago
        endTime: new Date(now.getTime() - (2 * 24 * 60 * 60 * 1000) + (4.5 * 60 * 60 * 1000)).toISOString(),
        duration: '4.5',
        location: { lat: -36.8485, lng: 174.7633, city: 'Auckland' },
        address: '85 Queen Street, Auckland CBD',
        waterUsed: 650,
        energyUsed: 12.3,
        co2Saved: 4.8
      },
      {
        jobNumber: 3,
        startTime: new Date(now.getTime() - (5 * 24 * 60 * 60 * 1000)).toISOString(), // 5 days ago
        endTime: new Date(now.getTime() - (5 * 24 * 60 * 60 * 1000) + (3.2 * 60 * 60 * 1000)).toISOString(),
        duration: '3.2',
        location: { lat: -36.8506, lng: 174.7679, city: 'Auckland' },
        address: '120 Albert Street, Auckland CBD',
        waterUsed: 420,
        energyUsed: 8.7,
        co2Saved: 3.4
      },
      {
        jobNumber: 2,
        startTime: new Date(now.getTime() - (8 * 24 * 60 * 60 * 1000)).toISOString(), // 8 days ago
        endTime: new Date(now.getTime() - (8 * 24 * 60 * 60 * 1000) + (5.8 * 60 * 60 * 1000)).toISOString(),
        duration: '5.8',
        location: { lat: -36.8440, lng: 174.7580, city: 'Auckland' },
        address: '200 Queen Street, Auckland CBD',
        waterUsed: 890,
        energyUsed: 15.2,
        co2Saved: 5.9
      },
      {
        jobNumber: 1,
        startTime: new Date(now.getTime() - (12 * 24 * 60 * 60 * 1000)).toISOString(), // 12 days ago
        endTime: new Date(now.getTime() - (12 * 24 * 60 * 60 * 1000) + (2.7 * 60 * 60 * 1000)).toISOString(),
        duration: '2.7',
        location: { lat: -36.8467, lng: 174.7520, city: 'Auckland' },
        address: '45 Fort Street, Auckland CBD',
        waterUsed: 340,
        energyUsed: 6.8,
        co2Saved: 2.7
      }
    ];

    // Return sorted by most recent first
    return mockJobs.sort((a, b) => new Date(b.startTime) - new Date(a.startTime));
  }



  // Generate random locations around New Zealand
  generateRandomNZLocation() {
    // Major NZ cities coordinates
    const nzLocations = [
      { lat: -36.8485, lng: 174.7633, city: 'Auckland' },
      { lat: -41.2865, lng: 174.7762, city: 'Wellington' },
      { lat: -43.5321, lng: 172.6362, city: 'Christchurch' },
      { lat: -37.7870, lng: 175.2793, city: 'Hamilton' },
      { lat: -37.6878, lng: 176.1651, city: 'Tauranga' },
      { lat: -45.8788, lng: 170.5028, city: 'Dunedin' },
      { lat: -39.0556, lng: 175.6947, city: 'Napier' },
      { lat: -40.3523, lng: 175.6082, city: 'Palmerston North' },
      { lat: -38.1368, lng: 176.2497, city: 'Rotorua' },
      { lat: -39.0579, lng: 174.0806, city: 'New Plymouth' }
    ];

    const baseLocation = nzLocations[Math.floor(Math.random() * nzLocations.length)];
    
    // Add small random offset to simulate different sites within the city
    return {
      lat: baseLocation.lat + (Math.random() - 0.5) * 0.05, // ~2.5km radius
      lng: baseLocation.lng + (Math.random() - 0.5) * 0.05,
      city: baseLocation.city
    };
  }

  // Get address from location (simplified)
  getLocationAddress(location) {
    if (location.city) {
      const streetTypes = ['Road', 'Street', 'Avenue', 'Drive', 'Lane'];
      const streetNames = ['Industrial', 'Commerce', 'Business', 'Commercial', 'Main', 'Queen', 'King'];
      
      const streetName = streetNames[Math.floor(Math.random() * streetNames.length)];
      const streetType = streetTypes[Math.floor(Math.random() * streetTypes.length)];
      const number = Math.floor(Math.random() * 200) + 1;
      
      return `${number} ${streetName} ${streetType}, ${location.city}`;
    }
    return null;
  }

}

const blynkServiceInstance = new BlynkService();
export default blynkServiceInstance;