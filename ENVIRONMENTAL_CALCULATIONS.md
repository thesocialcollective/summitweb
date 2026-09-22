# Environmental Impact Calculations

## Overview
The Summit BWT client portal calculates environmental impact using scientifically accurate conversion factors to show the benefits of electric robotic cleaning vs traditional methods.

## Carbon Emissions Calculations

### Car Equivalent (Annual)
- **Data Source**: EPA (Environmental Protection Agency)
- **Metric**: Average passenger vehicle emits 4.6 metric tons (4,600 kg) CO₂ per year
- **Calculation**: `CO₂ saved (kg) ÷ 4,600 kg = Cars off road annually`
- **Example**: 688 kg CO₂ saved = 0.15 cars off road for a year

### Driving Distance Equivalent
- **Data Source**: EPA average emissions per kilometer
- **Metric**: Average car emits 0.249 kg CO₂ per kilometer
- **Calculation**: `CO₂ saved (kg) ÷ 0.249 kg/km = Kilometers driven`
- **Example**: 688 kg CO₂ saved = 2,763 km driven

### Tree Absorption Equivalent
- **Data Source**: Forest carbon sequestration studies
- **Metric**: One mature tree absorbs ~21.77 kg CO₂ per year
- **Calculation**: `CO₂ saved (kg) ÷ 21.77 kg = Trees needed annually`
- **Example**: 688 kg CO₂ saved = 32 mature trees (annual absorption)

## CO₂ Savings Calculation

### Electric vs Diesel Generator
The machines use electric power from the grid instead of diesel generators commonly used in traditional building washing:

- **Grid Electricity**: ~0.6 kg CO₂ per kWh (New Zealand average)
- **Diesel Generator**: ~1.0 kg CO₂ per kWh
- **Savings**: 0.4 kg CO₂ per kWh used

### Water Efficiency
Additional CO₂ savings from reduced water usage:
- Traditional pressure washing: Higher water volumes
- Electric robotic systems: 85% water reduction
- Less water = less pumping energy = additional CO₂ savings

## Display Format

### Main Dashboard
```
🚗 0.15 Cars Off Road (Annual)
   Equivalent to 2,763 km driven

🌳 32 Mature Trees (Annual)
   CO₂ absorption equivalent
```

### Job Breakdown
For individual jobs, showing per-job impact:
```
🚗 550km driving equivalent
🌳 5 mature trees (annual)
```

## Verification Sources

1. **EPA Vehicle Emissions**: [EPA.gov](https://www.epa.gov/greenvehicles/greenhouse-gas-emissions-typical-passenger-vehicle)
2. **Tree Carbon Sequestration**: Forest Service studies on mature tree CO₂ absorption
3. **Electricity Grid Factors**: New Zealand grid carbon intensity data
4. **Diesel Generator Emissions**: EPA diesel engine emission factors

## Implementation Notes

- All calculations round to appropriate precision for readability
- Large numbers use locale formatting (e.g., 2,763 instead of 2763)
- Consistent use of "annual" terminology to clarify time frame
- Separate metrics for total fleet vs individual jobs

## Future Enhancements

- **Location-specific factors**: Grid carbon intensity varies by region
- **Time-based factors**: Grid gets cleaner over time as renewables increase
- **Seasonal adjustments**: Tree absorption varies by season
- **Real-time grid data**: Use live grid carbon intensity when available