const { execFile } = require('child_process');
const path = require('path');

const scriptPath = path.join(__dirname, 'predict_scam.py');
const testText = "Earn $500 daily from home. Pay refundable registration deposit to receive equipment.";

console.time("predict_timer");
execFile('python', [scriptPath, testText], { maxBuffer: 1024 * 1024 }, (error, stdout, stderr) => {
    console.timeEnd("predict_timer");
    if (error) {
        console.error("Exec error:", error);
        return;
    }
    try {
        const result = JSON.parse(stdout);
        console.log("Prediction Result:", result);
    } catch (e) {
        console.error("Parse error:", stdout);
    }
});
