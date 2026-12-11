
$baseUrl = "http://3.110.80.98:8081/assets/images/"
$saveDir = "C:\Users\Rinku\Desktop\Projects\XIntroSection\images"

# Create destination folder if it doesn't exist
New-Item -ItemType Directory -Force -Path $saveDir | Out-Null

# Get server directory listing
$response = Invoke-WebRequest -Uri $baseUrl -UseBasicParsing

# Find and download all image files
$response.Links | ForEach-Object {

    $href = $_.href

    if ($href -match '\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$') {

        $fileUrl = [System.Uri]::new([System.Uri]$baseUrl, $href)
        $fileName = [System.IO.Path]::GetFileName($fileUrl.AbsolutePath)
        $destination = Join-Path $saveDir $fileName

        Invoke-WebRequest -Uri $fileUrl.AbsoluteUri -OutFile $destination

        Write-Host "Downloaded: $fileName" -ForegroundColor Green
    }
}

Write-Host "`nDownload completed!" -ForegroundColor Cyan
Write-Host "Location: $saveDir"
