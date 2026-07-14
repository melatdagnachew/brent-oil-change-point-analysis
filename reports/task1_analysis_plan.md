# Change Point Analysis and Statistical Modeling of Brent Oil Prices

## 1. Business Objective

Birhan Energies is a data-driven energy consultancy that provides insights to investors, policymakers, and energy companies. The objective of this project is to analyze how major geopolitical, economic, and policy events influence Brent crude oil prices.

The oil market is highly affected by external shocks such as conflicts in oil-producing regions, international sanctions, global economic crises, and OPEC production decisions. These events can create sudden changes in oil price behavior, volatility, and market conditions.

This analysis aims to identify significant structural changes in Brent oil prices using Bayesian change point analysis and investigate whether these changes occur around major historical events.

The results will help stakeholders better understand market risks, improve investment decisions, support energy policy planning, and assist companies with operational strategies.

---

# 2. Data Analysis Workflow

## Step 1: Data Collection and Preparation

The analysis uses historical Brent crude oil prices from May 20, 1987, to September 30, 2022. The dataset contains daily observations with two main variables:

- Date: Date of oil price observation
- Price: Brent crude oil price in USD per barrel

The dataset was loaded using Python and pandas. Dates were converted into datetime format and observations were sorted chronologically.

---

## Step 2: Data Quality Assessment

The dataset was inspected for missing values, duplicate records, incorrect data types, and inconsistencies.

The analysis found:

- 9,011 daily observations
- No missing values
- No duplicate records
- Correct numerical format for price values

This confirmed that the dataset was suitable for further time series analysis.

---

## Step 3: Exploratory Data Analysis

Exploratory analysis was conducted to understand the behavior of Brent oil prices over time.

The following analyses were performed:

- Historical price trend analysis
- Rolling mean analysis
- Rolling volatility analysis
- Return distribution analysis

The price series showed periods of significant increases and decreases, reflecting the influence of major global events.

Rolling volatility analysis was used to identify periods where market uncertainty increased.

---

## Step 4: Time Series Diagnostics

Before applying statistical models, the properties of the Brent oil price series were examined.

### Trend Analysis

The historical price plot shows that Brent oil prices are not constant over time. The series contains long-term trends and sudden price movements associated with economic and geopolitical events.

### Stationarity Testing

The Augmented Dickey-Fuller (ADF) test was applied to determine whether the price series is stationary.

The test produced:

ADF Statistic: -1.99

p-value: 0.289

Since the p-value is greater than 0.05, the null hypothesis of stationarity is rejected. This indicates that Brent oil prices are non-stationary.

This result is expected because financial price series usually contain trends and changing variance.

### Volatility Analysis

Rolling standard deviation was calculated to measure changes in market uncertainty. Higher volatility periods indicate times when oil prices experienced larger fluctuations.

### Autocorrelation Analysis

ACF and PACF plots were generated using daily returns to examine dependency patterns in the time series.

---

# 3. Event Dataset Development

A structured event dataset was created containing major geopolitical events, economic shocks, OPEC decisions, and policy changes that could influence Brent oil prices.

The dataset includes:

- Event date
- Event name
- Event category
- Description
- Expected market impact
- Source reference

The event dataset will later be compared with detected change points to understand whether structural breaks coincide with important historical events.

---

# 4. Change Point Model Explanation

A change point model identifies moments where the statistical properties of a time series significantly change.

Instead of assuming that oil prices follow the same behavior throughout the entire historical period, the model identifies points where parameters such as average price level or volatility change.

For Brent oil prices, these changes may correspond to:

- geopolitical conflicts
- economic crises
- OPEC production decisions
- supply disruptions
- unexpected global events

A Bayesian change point model implemented using PyMC will estimate the probability of different change points and quantify uncertainty around these estimates.

---

# 5. Expected Model Outputs

The change point analysis is expected to produce:

- Estimated dates where structural changes occurred
- Probability distribution of possible change points
- Average price before and after detected changes
- Changes in volatility before and after events
- Uncertainty intervals for model estimates

These outputs will help interpret periods of major market transitions.

---

# 6. Assumptions

This analysis assumes that:

- Brent oil prices accurately represent global crude oil market conditions.
- Major geopolitical and economic events can influence oil price behavior.
- Historical patterns provide useful information about market changes.
- The selected event dates represent approximate periods when market effects may have started.

---

# 7. Limitations

This analysis has several limitations.

First, identifying a statistical relationship between an event and a price change does not prove causation. A change point occurring near an event only indicates a temporal association.

Oil prices are affected by many simultaneous factors, including supply, demand, investor expectations, currency movements, and unexpected market conditions.

Additionally, financial markets may react before official event dates because investors anticipate future developments.

Therefore, this analysis should be interpreted as identifying associations between major events and structural changes rather than proving direct causal effects.

---

# 8. Communication Strategy

Results will be communicated differently depending on stakeholder needs.

## Investors

Communication format:

- Interactive dashboards
- Risk reports
- Market trend summaries

Purpose:

Support investment decisions and risk management.

## Policymakers

Communication format:

- Policy briefs
- Executive summaries

Purpose:

Support energy security planning and economic decision-making.

## Energy Companies

Communication format:

- Technical reports
- Forecasting insights

Purpose:

Improve operational planning and supply chain decisions.

## Technical Team

Communication format:

- Jupyter notebooks
- GitHub documentation

Purpose:

Ensure reproducibility and collaboration.
