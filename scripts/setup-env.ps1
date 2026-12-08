[CmdletBinding()]
param(
    [string]$DatabasePassword = "",
    [string]$AdminPassword = "AdminPassword#2026",
    [string]$SeedPassword = "DemoPassword#2026",
    [int]$BackendPort = 8080,
    [switch]$NoSeedDemo,
    [switch]$Force
)

$ErrorActionPreference = "Stop"

function New-RandomBase64([int]$ByteLength) {
    $bytes = New-Object byte[] $ByteLength
    [System.Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
    return [Convert]::ToBase64String($bytes)
}

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$rootEnvPath = Join-Path $repoRoot ".env"
$frontendEnvPath = Join-Path $repoRoot "frontend\.env.local"
$utf8NoBom = [System.Text.UTF8Encoding]::new($false)

if ((Test-Path $rootEnvPath) -and (-not $Force)) {
    Write-Host "[OK] Root .env already exists: $rootEnvPath" -ForegroundColor Green
    Write-Host "     Pass -Force to overwrite it." -ForegroundColor Yellow
} else {
    if ([string]::IsNullOrWhiteSpace($DatabasePassword)) {
        $entered = Read-Host "Enter your local PostgreSQL password for user 'postgres' (press Enter to set a placeholder and edit .env later)"
        if ([string]::IsNullOrWhiteSpace($entered)) {
            $DatabasePassword = "CHANGE_ME_DATABASE_PASSWORD"
        } else {
            $DatabasePassword = $entered
        }
    }

    $aesKey = New-RandomBase64 32
    $hmacKey = New-RandomBase64 32
    $jwtSecret = New-RandomBase64 48
    $seedDemoValue = if ($NoSeedDemo) { "false" } else { "true" }

    $envContent = @"
# Local development configuration (auto-loaded by Spring Boot and git-ignored)
DATABASE_URL=jdbc:postgresql://localhost:5432/medichannel?sslmode=disable
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=$DatabasePassword

AES_256_KEY=$aesKey
HMAC_SHA256_KEY=$hmacKey

JWT_SECRET=$jwtSecret
JWT_EXPIRATION_MS=28800000

ADMIN_EMAIL=admin@lankacare.lk
ADMIN_PASSWORD=$AdminPassword
ADMIN_FULL_NAME=System Administrator

SEED_DEMO=$seedDemoValue
SEED_PASSWORD=$SeedPassword

FRONTEND_URL=http://localhost:3000
API_URL=http://localhost:$BackendPort
NEXT_PUBLIC_WS_URL=http://localhost:$BackendPort/ws
BACKEND_PORT=$BackendPort
COOKIE_SECURE=false

PUBLIC_CACHE_TTL_SECONDS=120
"@

    [System.IO.File]::WriteAllText($rootEnvPath, $envContent + "`n", $utf8NoBom)
    Write-Host "[CREATED] $rootEnvPath (with fresh 256-bit AES/HMAC keys and 384-bit JWT secret)" -ForegroundColor Green
    if ($DatabasePassword -eq "CHANGE_ME_DATABASE_PASSWORD") {
        Write-Host "[ACTION NEEDED] Update DATABASE_PASSWORD in .env before starting the backend." -ForegroundColor Yellow
    }
}

if ((Test-Path $frontendEnvPath) -and (-not $Force)) {
    Write-Host "[OK] Frontend .env.local already exists: $frontendEnvPath" -ForegroundColor Green
} else {
    $frontendContent = @"
API_URL=http://localhost:$BackendPort
NEXT_PUBLIC_WS_URL=http://localhost:$BackendPort/ws
COOKIE_SECURE=false
NODE_ENV=development
"@
    [System.IO.File]::WriteAllText($frontendEnvPath, $frontendContent + "`n", $utf8NoBom)
    Write-Host "[CREATED] $frontendEnvPath" -ForegroundColor Green
}

Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Ensure PostgreSQL is running and database 'medichannel' is initialized (database/schema.sql + database/seed-data.sql)"
Write-Host "  2. Start Backend : cd backend && mvn spring-boot:run"
Write-Host "  3. Start Frontend: cd frontend && npm install && npm run dev"
Write-Host "  4. Demo logins   : docs/instructions/demo-accounts-and-dummy-data.txt"
