resource "google_project_service" "compute_api" {
  project            = var.project_id
  service            = "compute.googleapis.com"
  disable_on_destroy = false
}

resource "google_compute_firewall" "allow_http" {
  name    = "${var.vm_name}-allow-http"
  network = "default"

  allow {
    protocol = "tcp"
    ports    = ["80", "443"]
  }

  source_ranges = ["0.0.0.0/0"]
  target_tags   = ["portfolio-http"]

  depends_on = [google_project_service.compute_api]
}

resource "google_compute_instance" "portfolio_vm" {
  name         = var.vm_name
  machine_type = var.machine_type
  zone         = var.zone
  tags         = ["portfolio-http"]

  boot_disk {
    initialize_params {
      image = "ubuntu-os-cloud/ubuntu-2204-lts"
      size  = 20
      type  = "pd-standard"
    }
  }

  network_interface {
    network = "default"
    access_config {
      // Ephemeral public IP
    }
  }

  metadata = {
    ssh-keys = "${var.ssh_user}:${var.ssh_public_key}"
  }

  metadata_startup_script = <<-EOF
    #!/bin/bash
    set -e
    if ! command -v docker >/dev/null 2>&1; then
      apt-get update -y
      apt-get install -y docker.io
      systemctl enable --now docker
    fi
    usermod -aG docker ${var.ssh_user} || true
  EOF

  depends_on = [
    google_project_service.compute_api,
    google_compute_firewall.allow_http,
  ]
}
