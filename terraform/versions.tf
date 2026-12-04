terraform {
  required_version = ">= 1.6.0"

  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.0"
    }
  }

  # Optional: Configure a GCS bucket for remote state in CI/CD via
  # terraform init -backend-config="bucket=YOUR_TF_STATE_BUCKET"
  # backend "gcs" {
  #   prefix = "premy-portfolio/state"
  # }
}

provider "google" {
  project = var.project_id
  region  = var.region
}
