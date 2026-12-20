# Expense Tracker App - Academic / Practice Project

> B.Tech final-year level practice project for learning full-stack development. Sample data only.

## Overview
A personal expense tracker to record income and spending, categorise transactions, set monthly budgets and visualise where money goes.

## Problem
Students and young professionals lose track of small daily expenses. A simple tracker with budgets and charts makes spending visible.

## Features
- Add, edit and delete income/expense entries
- Categories: food, travel, rent, shopping, bills, other
- Monthly budget with remaining-amount indicator
- Category-wise and month-wise charts
- Search and filter by date/category
- CSV export concept

## Tech stack
React, JavaScript, Node.js/Express concepts, MongoDB or localStorage, Chart.js/Recharts concepts

## Architecture
React UI -> state/API layer -> transaction store -> aggregation helpers for totals by category/month -> charts. expenseTracker.js contains the starter aggregation logic.

## Setup
1. Clone the repository.
2. Run the starter logic with Node: node expenseTracker.js
3. For the full app, create a Vite React project, copy the logic into src/, then npm install and npm run dev.

## Future scope
- User accounts with cloud sync
- Recurring expenses and reminders
- PDF monthly reports and savings goals
