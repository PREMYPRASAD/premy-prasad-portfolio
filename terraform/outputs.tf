output "vm_external_ip" {
  description = "Public External IP address of the Compute Engine VM"
  value       = google_compute_instance.portfolio_vm.network_interface[0].access_config[0].nat_ip
}

output "portfolio_url" {
  description = "Live HTTP URL of the portfolio running on the GCP VM"
  value       = "http://${google_compute_instance.portfolio_vm.network_interface[0].access_config[0].nat_ip}"
}
