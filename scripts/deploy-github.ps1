Write-Host "=== Deploy Toko Buku Aul ===" -ForegroundColor Cyan

$repoUrl = Read-Host "Masukkan URL Git remote (contoh: https://github.com/username/repo.git)"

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
Write-Host "Push ke remote... (masukkan credentials jika diminta)" -ForegroundColor Yellow
git push -u origin main

if ($?) {
    Write-Host "=== Berhasil! ===" -ForegroundColor Green
    Write-Host "Repo: $repoUrl" -ForegroundColor Cyan
} else {
    Write-Host "Gagal push. Pastikan repo sudah dibuat di remote." -ForegroundColor Red
    Write-Host ""
    Write-Host "Cara buat repo:" -ForegroundColor Yellow
    Write-Host "1. Buka https://github.com/new" -ForegroundColor White
    Write-Host "2. Buat repo baru (jangan centang apapun)" -ForegroundColor White
    Write-Host "3. Jalankan script ini lagi dengan URL repo yang baru" -ForegroundColor White
}
