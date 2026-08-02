// Main application class
class QuotexSignalGenerator {
    constructor() {
        this.connected = false;
        this.client = null;
        this.chart = null;
        this.candles = [];
        this.signals = [];
        this.totalSignals = 0;
        this.winningSignals = 0;
        
        this.initializeEventListeners();
        this.initializeChart();
    }
    
    initializeEventListeners() {
        document.getElementById('connectBtn').addEventListener('click', () => {
            if (this.connected) {
                this.disconnect();
            } else {
                this.connect();
            }
        });
    }
    
    initializeChart() {
        const ctx = document.getElementById('priceChart').getContext('2d');
        this.chart = new Chart(ctx, {
            type: 'candlestick',
            data: {
                datasets: [{
                    label: 'Price',
                    data: []
                }]
            },