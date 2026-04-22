# 🛡️ AMU Monitor — Antimicrobial Usage Monitoring Platform

A digital platform for **Antimicrobial Usage (AMU) Monitoring and Management in Livestock Farming**, focused on improving antimicrobial stewardship and ensuring compliance with Maximum Residue Limits (MRL).

Built for India's livestock sector — designed to be used by **farmers, veterinarians, and regulatory authorities**.

![Dashboard Preview](https://img.shields.io/badge/Status-Production_Ready-brightgreen) ![License](https://img.shields.io/badge/License-MIT-blue) ![Platform](https://img.shields.io/badge/Platform-Web-orange)

---

## 🎯 Features

| Feature | Description |
|---------|-------------|
| 🔐 **Role-Based Auth** | Farmer, Veterinarian, and Regulator roles with separate views |
| 💊 **AMU Tracking** | Record drug name, dosage, frequency, duration, species, animal ID |
| 📋 **Prescription Management** | Issue, track, and validate veterinary prescriptions |
| ✅ **MRL Compliance** | Auto-calculate withdrawal periods and safe sale dates |
| 🔔 **Alert System** | Critical, warning, and info alerts for compliance violations |
| 📈 **Analytics & AI Insights** | Charts, trends, overuse detection, AMR risk predictions |
| 🔗 **Blockchain Traceability** | Tamper-proof hash-chain audit trail for all transactions |
| 🗃️ **Drug Database** | 10+ antimicrobials with MRL values, withdrawal periods, CIA status |
| 🐄 **Animal Registry** | Livestock records with tag IDs, breeds, treatment history |
| 📥 **CSV Export** | One-click report download for compliance reporting |
| 📱 **Responsive Design** | Works on desktop, tablet, and mobile browsers |

---

## 🚀 Quick Start

No installation or build tools needed. Just open in a browser:

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/amu-monitor.git

# Open in browser
open index.html
# or on Windows:
start index.html
```

---

## 📁 Project Structure

```
amu-platform/
├── index.html          # Main single-page application
├── styles.css          # Design system (dark theme, glassmorphism, responsive)
├── data.js             # Sample datasets (drugs, animals, records, alerts)
├── app.js              # Application logic (auth, CRUD, charts, blockchain)
├── docs/
│   └── architecture.md # System architecture, DB schema, API design, deployment guide
└── README.md           # This file
```

---

## 🖥️ Pages

1. **Dashboard** — Stats overview, AMU trend charts, recent records & alerts
2. **AMU Tracking** — Create and manage antimicrobial usage records
3. **Prescriptions** — Issue and track veterinary prescriptions
4. **MRL Compliance** — Withdrawal period tracker with safe sale date calculation
5. **Alerts** — System notifications for violations, overuse, and deadlines
6. **Analytics** — Usage by species/region, compliance rates, AI-powered insights
7. **Blockchain Logs** — Immutable audit trail with hash verification
8. **Drug Database** — Antimicrobial reference with MRL and CIA classification
9. **Animal Registry** — Livestock records with treatment history

---

## 🏗️ Architecture

```
┌─────────────────────────────────────┐
│          CLIENT (SPA)               │
│  HTML + CSS + JavaScript + Chart.js │
└──────────────┬──────────────────────┘
               │ (future: REST API)
┌──────────────┴──────────────────────┐
│        SERVER (Express.js)          │
│   JWT Auth │ CRUD API │ Blockchain  │
└──────────────┬──────────────────────┘
               │
┌──────────────┴──────────────────────┐
│     DATABASE (PostgreSQL/SQLite)    │
│  8 tables: users, farms, animals,  │
│  drugs, amu_records, prescriptions,│
│  alerts, blockchain_logs           │
└─────────────────────────────────────┘
```

> Full database schema, API endpoints, and Google Cloud deployment guide available in [`docs/architecture.md`](docs/architecture.md)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Charts | Chart.js 4.4 |
| Styling | Custom CSS (dark theme, glassmorphism) |
| Fonts | Inter (Google Fonts) |
| Blockchain | Client-side hash-chain simulation |

### Production Stack (documented in architecture.md)
- **Backend**: Node.js + Express / Django
- **Database**: PostgreSQL / MongoDB
- **Auth**: JWT + bcrypt
- **Cloud**: Google Cloud (Cloud Run, Cloud SQL, Firebase Hosting)
- **AI/ML**: Python (TensorFlow / Scikit-learn) for AMR prediction

---

## 📊 Sample Data Included

- **10 antimicrobial drugs** with real MRL values and withdrawal periods
- **8 animal records** across cattle, buffalo, poultry, and goat
- **8 AMU treatment records** with various statuses
- **5 veterinary prescriptions**
- **8 MRL compliance entries** with withdrawal tracking
- **8 alert notifications** (critical, warning, info)
- **8 blockchain ledger entries**

---

## 🌍 Designed For

- 🇮🇳 India's livestock sector
- 🏥 Veterinary clinics and hospitals
- 🧑‍🌾 Small and large-scale farmers
- 🏛️ FSSAI and state regulatory authorities
- 📶 Low-bandwidth rural environments

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request
