# Premy Prasad — Cloud-Native React Portfolio (GCP + Terraform + GitHub Actions)

A modern, dark-themed React + Vite developer portfolio showcasing **3.5+ years** of Full Stack (MERN/PERN), Cybersecurity R&D, and DevOps experience — containerized with Docker + Nginx and deployed to **Google Cloud Run** using **Terraform** and **GitHub Actions CI/CD**.

## Architecture

```text
Git Push (main)
  └── GitHub Actions (.github/workflows/deploy-gcp.yml)
        ├── 1. Verify React production build (Node 20 + Vite)
        ├── 2. Build multi-stage Docker image (Nginx on port 8080)
        ├── 3. Push image to GCP Artifact Registry
        └── 4. Terraform init / plan / apply -> GCP Cloud Run (public HTTPS)
```

## Project Structure

```text
premy-portfolio-react/
├── .github/workflows/deploy-gcp.yml   # CI/CD pipeline (Build -> Push -> Terraform Apply)
├── src/
│   ├── data/profile.js                # Centralized resume/portfolio data
│   ├── App.jsx                        # Interactive React UI
│   ├── index.css                      # Modern dark theme & responsive styling
│   └── main.jsx
├── terraform/
│   ├── versions.tf                    # Google provider & optional GCS remote backend
│   ├── variables.tf                   # Configurable GCP project/region/image vars
│   ├── main.tf                        # APIs, Artifact Registry, Cloud Run v2, IAM
│   ├── outputs.tf                     # Live HTTPS Cloud Run URL output
│   └── terraform.tfvars.example
├── Dockerfile                         # Multi-stage Vite build + Nginx Alpine runner
├── nginx.conf                         # Port 8080, SPA routing, gzip, /health probe
└── package.json
```

---

## 1. Run Locally

```bash
npm install
npm run dev
```

## 2. Push to a New GitHub Repository

1. Create a new public repo on GitHub under `PREMYPRASAD` (for example: `premy-portfolio`).
2. Inside this folder, run:

```bash
git init
git add .
git commit -m "Initial React portfolio with Terraform and GCP CI/CD"
git branch -M main
git remote add origin https://github.com/PREMYPRASAD/premy-portfolio.git
git push -u origin main
```

## 3. One-Time GCP Setup

In Google Cloud Shell (or local `gcloud` CLI), replace `YOUR_PROJECT_ID` with your GCP Project ID:

```bash
export PROJECT_ID="YOUR_PROJECT_ID"
gcloud config set project $PROJECT_ID

# Create a deployment service account
gcloud iam service-accounts create github-deployer \
  --display-name="GitHub Actions Terraform Deployer"

# Grant required roles for Artifact Registry, Cloud Run & APIs
for ROLE in roles/run.admin roles/artifactregistry.admin roles/iam.serviceAccountUser roles/serviceusage.serviceUsageAdmin; do
  gcloud projects add-iam-policy-binding $PROJECT_ID \
    --member="serviceAccount:github-deployer@${PROJECT_ID}.iam.gserviceaccount.com" \
    --role="$ROLE"
done

# Generate JSON key for GitHub Actions secret
gcloud iam service-accounts keys create gcp-sa-key.json \
  --iam-account="github-deployer@${PROJECT_ID}.iam.gserviceaccount.com"
```

## 4. Add GitHub Repository Secrets

In your GitHub repo go to **Settings → Secrets and variables → Actions → New repository secret** and add:

| Secret Name | Value |
|---|---|
| `GCP_PROJECT_ID` | Your GCP Project ID |
| `GCP_SA_KEY` | Full JSON contents of `gcp-sa-key.json` |
| `GCP_REGION` *(optional)* | `asia-south1` (defaults to `asia-south1` if omitted) |

*(Delete `gcp-sa-key.json` from your machine once pasted into GitHub Secrets.)*

## 5. Deploy!
<img width="1747" height="947" alt="image" src="https://github.com/user-attachments/assets/f1376a83-b101-44bf-aea2-8905e6f20aaf" />




Push any commit to `main` (or click **Actions → Deploy React Portfolio to GCP → Run workflow**).
When the workflow finishes, your live HTTPS URL appears directly in the **GitHub Actions Job Summary**!
