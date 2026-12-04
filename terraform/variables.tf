variable "project_id" {
  description = "Google Cloud Project ID"
  type        = string
}

variable "region" {
  description = "GCP region for Artifact Registry and Cloud Run"
  type        = string
  default     = "asia-south1"
}

variable "service_name" {
  description = "Cloud Run service name"
  type        = string
  default     = "premy-portfolio"
}

variable "artifact_repo_name" {
  description = "Artifact Registry Docker repository name"
  type        = string
  default     = "portfolio-repo"
}

variable "image_url" {
  description = "Full container image URI in Artifact Registry"
  type        = string
}
