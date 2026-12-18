# Creates small copies of every photo in public/images for the gallery and marquee,
# which display photos at most about 320 CSS pixels wide. Full-size photos are still
# used for the Timeline and when a photo is opened.
# Run from the project folder after adding photos:
#   powershell -ExecutionPolicy Bypass -File scripts/make-thumbnails.ps1
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$maxWidth = 640    # Sharp on 2x screens for a 320px-wide frame.
$maxHeight = 960
$quality = 82

$projectRoot = Split-Path -Parent $PSScriptRoot
$imagesFolder = Join-Path $projectRoot 'public\images'
$thumbsFolder = Join-Path $imagesFolder 'thumbs'
New-Item -ItemType Directory -Force $thumbsFolder | Out-Null

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encoderOptions = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderOptions.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$quality)

Get-ChildItem $imagesFolder -Filter 'swapna-*.jpg' | ForEach-Object {
  $thumbPath = Join-Path $thumbsFolder $_.Name
  # Skip thumbnails that are newer than their photo.
  if ((Test-Path $thumbPath) -and (Get-Item $thumbPath).LastWriteTime -ge $_.LastWriteTime) { return }

  $photo = [System.Drawing.Image]::FromFile($_.FullName)
  try {
    $scale = [math]::Min([double]1, [math]::Min([double]$maxWidth / $photo.Width, [double]$maxHeight / $photo.Height))
    $width = [int][math]::Round($photo.Width * $scale)
    $height = [int][math]::Round($photo.Height * $scale)
    $thumb = New-Object System.Drawing.Bitmap($width, $height)
    try {
      $graphics = [System.Drawing.Graphics]::FromImage($thumb)
      try {
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        # Tile-flip wrap mode stops a faint dark line from appearing along the edges.
        $wrapMode = New-Object System.Drawing.Imaging.ImageAttributes
        $wrapMode.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)
        $graphics.DrawImage($photo, (New-Object System.Drawing.Rectangle(0, 0, $width, $height)), 0, 0, $photo.Width, $photo.Height, [System.Drawing.GraphicsUnit]::Pixel, $wrapMode)
      } finally { $graphics.Dispose() }
      $thumb.Save($thumbPath, $jpegCodec, $encoderOptions)
    } finally { $thumb.Dispose() }
  } finally { $photo.Dispose() }
  "{0}: {1}x{2}, {3} KB" -f $_.Name, $width, $height, [math]::Round((Get-Item $thumbPath).Length / 1KB)
}
