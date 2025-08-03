# Run this script as Administrator
Write-Host "Setting up Android environment..." -ForegroundColor Green

# Set ANDROID_HOME environment variable
$androidHome = "C:\Users\$env:USERNAME\AppData\Local\Android\Sdk"
[Environment]::SetEnvironmentVariable("ANDROID_HOME", $androidHome, "User")

# Add to PATH
$currentPath = [Environment]::GetEnvironmentVariable("PATH", "User")
$androidPaths = "$androidHome\platform-tools;$androidHome\tools;$androidHome\tools\bin"
[Environment]::SetEnvironmentVariable("PATH", "$currentPath;$androidPaths", "User")

Write-Host "Environment variables set!" -ForegroundColor Green
Write-Host "Please restart PowerShell and run: `$env:ANDROID_HOME" -ForegroundColor Yellow