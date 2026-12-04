output "cloud_run_url" {
  description = "Live HTTPS URL of the deployed portfolio on GCP Cloud Run"
  value       = google_cloud_run_v2_service.portfolio.uri
}

output "artifact_registry_repository" {
  description = "Artifact Registry Docker repository path"
  value       = "${var.region}-docker.pkg.dev/${var.project_id}/${google_artifact_registry_repository.portfolio.repository_id}"
}
