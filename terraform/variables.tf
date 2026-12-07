variable "project_id" {
  description = "Google Cloud Project ID"
  type        = string
}

variable "region" {
  description = "GCP region"
  type        = string
  default     = "us-central1"
}

variable "zone" {
  description = "GCP zone for the Compute Engine VM"
  type        = string
  default     = "us-central1-a"
}

variable "vm_name" {
  description = "Compute Engine VM instance name"
  type        = string
  default     = "premy-portfolio-vm"
}

variable "machine_type" {
  description = "Compute Engine machine type (e2-micro is Always Free eligible in us-central1)"
  type        = string
  default     = "e2-micro"
}

variable "ssh_user" {
  description = "Linux username for SSH deployment"
  type        = string
  default     = "premy"
}

variable "ssh_public_key" {
  description = "SSH public key injected into the VM for GitHub Actions deployment"
  type        = string
  sensitive   = true
}
