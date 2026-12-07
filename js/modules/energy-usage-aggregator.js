/**
 * Energy Usage Aggregator module for GreenPulse.
 */

export class EnergyUsageAggregatorService {
  constructor(options = {}) {
    this.enabled = options.enabled !== false;
    this.precision = typeof options.precision === 'number' ? options.precision : 2;
    this.records = [];
  }

  validateInput(entry) {
    if (!entry || typeof entry !== 'object') {
      throw new Error('Invalid entry for Energy Usage Aggregator');
    }
    return true;
  }

  process(entry) {
    this.validateInput(entry);
    const value = Number(entry.value || 0);
    const normalized = Number(value.toFixed(this.precision));
    const record = {
      ...entry,
      module: 'energy-usage-aggregator',
      normalizedValue: normalized,
      processedAt: new Date().toISOString(),
    };
    this.records.push(record);
    return record;
  }

  summarize() {
    const total = this.records.reduce((acc, item) => acc + item.normalizedValue, 0);
    return {
      module: 'energy-usage-aggregator',
      count: this.records.length,
      total: Number(total.toFixed(this.precision)),
    };
  }
}
