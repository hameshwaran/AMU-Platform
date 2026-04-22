# AMU Monitor Platform — Architecture & Documentation

## 📁 Project Structure
```
amu-platform/
├── index.html      # Main application (single-page app)
├── styles.css      # Design system & all styling
├── data.js         # Sample datasets (drugs, animals, records)
├── app.js          # Application logic (auth, navigation, CRUD, charts)
└── docs/
    └── architecture.md  # This file
```

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────┐
│                    CLIENT LAYER                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │  Auth &   │ │Dashboard │ │  Forms   │            │
│  │  Roles   │ │ & Charts │ │  & CRUD  │            │
│  └──────────┘ └──────────┘ └──────────┘            │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │   MRL    │ │ Alerts & │ │Blockchain│            │
│  │Compliance│ │Analytics │ │  Ledger  │            │
│  └──────────┘ └──────────┘ └──────────┘            │
└─────────────────────┬───────────────────────────────┘
                      │ REST API (future)
┌─────────────────────┴───────────────────────────────┐
│                   SERVER LAYER                       │
│  Express.js / Django  │  JWT Auth  │  Blockchain    │
└─────────────────────┬───────────────────────────────┘
                      │
┌─────────────────────┴───────────────────────────────┐
│                    DATA LAYER                        │
│  PostgreSQL / SQLite  │  Redis Cache  │  File Store │
└─────────────────────────────────────────────────────┘
```

## 📊 Database Schema

### users
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | Unique user ID |
| email | VARCHAR | Login email |
| password_hash | VARCHAR | Bcrypt hash |
| role | ENUM | farmer, vet, admin |
| name | VARCHAR | Full name |
| phone | VARCHAR | For SMS alerts |
| farm_id | FK | Associated farm |
| created_at | TIMESTAMP | Registration date |

### farms
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | Farm ID |
| name | VARCHAR | Farm name |
| owner_id | FK→users | Farm owner |
| location | VARCHAR | Address/coords |
| state | VARCHAR | Indian state |
| district | VARCHAR | District |
| animal_count | INT | Total animals |

### animals
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | Internal ID |
| tag_id | VARCHAR | National tag (e.g. IN-MH-0421) |
| species | ENUM | cattle, buffalo, poultry, goat, swine |
| breed | VARCHAR | Breed name |
| dob | DATE | Date of birth |
| farm_id | FK→farms | Home farm |
| status | ENUM | healthy, in_treatment, in_withdrawal |

### drugs
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | Drug ID |
| name | VARCHAR | Drug name |
| drug_class | VARCHAR | Antimicrobial class |
| route | VARCHAR | IM, Oral, IV, etc. |
| withdrawal_meat | INT | Days (meat) |
| withdrawal_milk | INT | Days (milk) |
| mrl_value | DECIMAL | μg/kg |
| cia_status | VARCHAR | WHO CIA classification |
| species | VARCHAR[] | Approved species |

### amu_records
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | Record ID |
| animal_id | FK→animals | Treated animal |
| drug_id | FK→drugs | Drug used |
| prescription_id | FK→prescriptions | Linked Rx |
| dosage | DECIMAL | mg/kg |
| frequency | VARCHAR | Dosing schedule |
| duration_days | INT | Treatment duration |
| start_date | DATE | Treatment start |
| end_date | DATE | Treatment end |
| purpose | ENUM | therapeutic, prophylactic, metaphylactic |
| safe_sale_date | DATE | Auto-calculated |
| status | ENUM | active, completed, violated |
| created_by | FK→users | Recording user |
| blockchain_hash | VARCHAR | Ledger reference |

### prescriptions
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | Rx ID |
| vet_id | FK→users | Issuing vet |
| farm_id | FK→farms | Target farm |
| drug_id | FK→drugs | Prescribed drug |
| species | VARCHAR | Target species |
| animal_count | INT | Number of animals |
| instructions | TEXT | Dosage instructions |
| valid_until | DATE | Expiry date |
| status | ENUM | active, used, expired |

### alerts
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | Alert ID |
| user_id | FK→users | Target user |
| type | ENUM | critical, warning, info |
| title | VARCHAR | Alert title |
| message | TEXT | Alert body |
| read | BOOLEAN | Read status |
| created_at | TIMESTAMP | When triggered |

### blockchain_logs
| Column | Type | Description |
|--------|------|-------------|
| block_number | INT PK | Sequential block # |
| hash | VARCHAR | Block hash |
| prev_hash | VARCHAR | Previous block hash |
| data_type | VARCHAR | Record type |
| data_id | VARCHAR | Referenced record |
| data_snapshot | JSONB | Immutable data copy |
| created_at | TIMESTAMP | Block timestamp |

## 🔌 API Endpoints

### Authentication
```
POST /api/auth/register   → Register new user
POST /api/auth/login      → Login, returns JWT
GET  /api/auth/me         → Get current user profile
```

### AMU Records
```
GET    /api/amu-records          → List all (paginated, filtered)
POST   /api/amu-records          → Create new record
GET    /api/amu-records/:id      → Get single record
PUT    /api/amu-records/:id      → Update record
DELETE /api/amu-records/:id      → Delete record
```

### Prescriptions
```
GET    /api/prescriptions        → List all
POST   /api/prescriptions        → Create new
GET    /api/prescriptions/:id    → Get single
PUT    /api/prescriptions/:id    → Update
```

### MRL Compliance
```
GET  /api/mrl/check/:animalId    → Check withdrawal status
GET  /api/mrl/violations         → List current violations
GET  /api/mrl/cleared            → List cleared animals
```

### Analytics
```
GET  /api/analytics/trends       → AMU trends over time
GET  /api/analytics/by-species   → Usage grouped by species
GET  /api/analytics/by-region    → Usage grouped by state
GET  /api/analytics/top-drugs    → Most used drugs
GET  /api/analytics/compliance   → Compliance rate over time
```

### Blockchain
```
GET  /api/blockchain/logs        → Get all ledger entries
GET  /api/blockchain/verify/:id  → Verify block integrity
```

## 🚀 Deployment Guide (Google Cloud)

### 1. Setup
```bash
# Install Google Cloud SDK
# Create project
gcloud projects create amu-monitor-prod
gcloud config set project amu-monitor-prod
```

### 2. Database (Cloud SQL)
```bash
gcloud sql instances create amu-db \
  --database-version=POSTGRES_15 \
  --tier=db-f1-micro \
  --region=asia-south1
```

### 3. Backend (Cloud Run)
```bash
# Build and deploy
gcloud run deploy amu-api \
  --source ./server \
  --region=asia-south1 \
  --allow-unauthenticated
```

### 4. Frontend (Firebase Hosting)
```bash
firebase init hosting
firebase deploy
```

### 5. Monitoring
- Enable Cloud Monitoring
- Set up alerting policies
- Configure log-based metrics

## 🔒 Security Considerations
- All passwords hashed with bcrypt (12 rounds)
- JWT tokens with 24h expiry
- Role-based access control on all endpoints
- Input validation and SQL injection prevention
- HTTPS enforced in production
- Data encryption at rest (Cloud SQL)
- Audit logging via blockchain ledger
