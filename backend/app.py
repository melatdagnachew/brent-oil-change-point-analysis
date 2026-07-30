from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd

app = Flask(__name__)
CORS(app)

# ----------------------------
# Load Brent Oil Prices
# ----------------------------
prices = pd.read_csv("data/BrentOilPrices.csv")
prices["Date"] = pd.to_datetime(prices["Date"], format="mixed")

# Convert datetime back to string for JSON serialization
prices["Date"] = prices["Date"].dt.strftime("%Y-%m-%d")

# ----------------------------
# Load Events
# ----------------------------
try:
    events = pd.read_csv("data/key_events.csv")
except FileNotFoundError:
    events = pd.DataFrame(columns=["Date", "Event", "Category"])

# ----------------------------
# Home
# ----------------------------
@app.route("/")
def home():
    return jsonify({
        "status": "success",
        "message": "Brent Oil Analysis API is running"
    })

# ----------------------------
# Historical Prices
# ----------------------------
@app.route("/prices")
def get_prices():
    return jsonify(prices.to_dict(orient="records"))

# ----------------------------
# Summary Statistics
# ----------------------------
@app.route("/summary")
def summary():

    return jsonify({
        "average_price": round(prices["Price"].mean(), 2),
        "maximum_price": round(prices["Price"].max(), 2),
        "minimum_price": round(prices["Price"].min(), 2),
        "volatility": round(prices["Price"].std(), 2),
        "total_records": len(prices)
    })

# ----------------------------
# Events
# ----------------------------
@app.route("/events")
def get_events():
    return jsonify(events.to_dict(orient="records"))

# ----------------------------
# Placeholder Change Point Result
# ----------------------------
@app.route("/change-points")
def change_points():

    return jsonify({
        "change_date": "2020-03-08",
        "before_mean": 52.6,
        "after_mean": 31.1,
        "impact_percent": -40.8
    })

if __name__ == "__main__":
    app.run(debug=True, port=5001)
