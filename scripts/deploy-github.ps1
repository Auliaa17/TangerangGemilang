Write-Host "=== Push Tangerang Gemilang ke GitHub ===" -ForegroundColor Cyan

$repoUrl = Read-Host "Masukkan URL GitLab repo (contoh: https://gitlab.com/sandraauliaa17/TangerangGemilang.git)"

if (-not $repoUrl) {
    Write-Host "URL tidak boleh kosong!" -ForegroundColor Red
    exit 1
}

Set-Location -LiteralPath "C:\Users\SANDRA\AuliaProject"

# Ganti remote
git remote remove origin 2>$null
git remote add origin $repoUrl
Write-Host "Remote origin diubah ke: $repoUrl" -ForegroundColor Green

# Push
Write-Host "Push ke GitHub... (masukkan credentials jika diminta)" -ForegroundColor Yellow
git push -u origin main

if ($?) {
    Write-Host "=== Berhasil! ===" -ForegroundColor Green
    Write-Host "Repo: $repoUrl" -ForegroundColor Cyan
} else {
    Write-Host "Gagal push. Pastikan repo sudah dibuat di GitHub." -ForegroundColor Red
    Write-Host ""
    Write-Host "Cara buat repo:" -ForegroundColor Yellow
    Write-Host "1. Buka https://github.com/new" -ForegroundColor White
    Write-Host "2. Nama repo: TangerangGemilang (sudah dibuat di GitLab)" -ForegroundColor White
    Write-Host "3. Jangan centang apapun, langsung Create" -ForegroundColor White
    Write-Host "4. Jalankan script ini lagi" -ForegroundColor White
}
