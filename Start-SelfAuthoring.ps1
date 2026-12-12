# Start Self Authoring without typing npm. Double-click the desktop shortcut.
$ErrorActionPreference = 'SilentlyContinue'
$project = Split-Path -Parent $MyInvocation.MyCommand.Path
$url = 'http://localhost:3001'
$running = $false
try {
  $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2
  if ($r.StatusCode -eq 200) { $running = $true }
} catch { $running = $false }
if (-not $running) {
  Start-Process -FilePath 'node' -ArgumentList 'server.js' -WorkingDirectory $project -WindowStyle Hidden
  Start-Sleep -Seconds 2
}
Start-Process $url
