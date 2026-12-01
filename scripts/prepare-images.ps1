# Prepares the hero photos from reference/Images into public/img/hero.
# Cover-crops each photo to its card shape around a focus point, resizes it,
# and applies one gentle, shared grade (a touch more contrast and colour) so the set looks consistent.
# Run:  powershell -ExecutionPolicy Bypass -File scripts/prepare-images.ps1

Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$src = Join-Path $root 'reference\Images'
$out = Join-Path $root 'public\img\hero'
New-Item -ItemType Directory -Force $out | Out-Null

# name, source file, aspect (w/h), focus x, focus y (0..1), max width, optional source crop "x,y,w,h" in source pixels
$jobs = @(
  @('winning',            'Winning.jpeg',            0.8, 0.5,  0.38, 1000, ''),
  @('volunteering-laptop','Bhumi Volunteering.jpeg', 1.5, 0.62, 0.45, 1600, ''),
  @('speaking-bhumi',     'Volunteering.jpeg',       1.5, 0.52, 0.42, 1600, ''),
  @('changemaker-award',  'Award.jpeg',              0.8, 0.5,  0.5,  1000, ''),
  @('adventure-camp',     'State camp Pic.jpeg',     0.8, 0.5,  0.52, 1000, ''),
  @('nic-speech',         'NSS.jpeg',                1.5, 0.72, 0.55, 1600, ''),
  @('certificate-stage',  'Cerificate getting.jpeg', 1.5, 0.4,  0.5,  1080, ''),
  @('nss-state-camp',     'NSS State camp pic.jpeg', 1.5, 0.5,  0.5,  1200, '20,8,1240,330'),
  @('finale',             'Bhumi Volunteering.jpeg', 1.7778, 0.58, 0.45, 2000, '')
)

$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 82L

# Gentle grade: contrast 1.06, saturation 1.06
$c = 1.06; $t = (1.0 - $c) / 2.0
$s = 1.06; $lr = 0.3086 * (1 - $s); $lg = 0.6094 * (1 - $s); $lb = 0.0820 * (1 - $s)
$sat = @(
  @(($lr + $s), $lr, $lr, 0, 0),
  @($lg, ($lg + $s), $lg, 0, 0),
  @($lb, $lb, ($lb + $s), 0, 0),
  @(0, 0, 0, 1, 0),
  @(0, 0, 0, 0, 1)
)
$con = @(
  @($c, 0, 0, 0, 0), @(0, $c, 0, 0, 0), @(0, 0, $c, 0, 0), @(0, 0, 0, 1, 0), @($t, $t, $t, 0, 1)
)
function Multiply($a, $b) {
  $r = New-Object 'single[][]' 5
  for ($i = 0; $i -lt 5; $i++) { $r[$i] = New-Object 'single[]' 5; for ($j = 0; $j -lt 5; $j++) { $v = 0.0; for ($k = 0; $k -lt 5; $k++) { $v += $a[$i][$k] * $b[$k][$j] }; $r[$i][$j] = [single]$v } }
  return ,$r
}
$matrix = New-Object System.Drawing.Imaging.ColorMatrix (,(Multiply $sat $con))
$attrs = New-Object System.Drawing.Imaging.ImageAttributes
$attrs.SetColorMatrix($matrix)

foreach ($j in $jobs) {
  $name, $file, $aspect, $fx, $fy, $maxW, $pre = $j
  $img = [System.Drawing.Image]::FromFile((Join-Path $src $file))
  # honour camera rotation (EXIF orientation)
  if ($img.PropertyIdList -contains 0x0112) {
    switch ([int]$img.GetPropertyItem(0x0112).Value[0]) {
      3 { $img.RotateFlip('Rotate180FlipNone') } 6 { $img.RotateFlip('Rotate90FlipNone') } 8 { $img.RotateFlip('Rotate270FlipNone') }
    }
  }
  $bx = 0; $by = 0; $bw = $img.Width; $bh = $img.Height
  if ($pre) { $p = $pre.Split(',') | ForEach-Object { [int]$_ }; $bx, $by, $bw, $bh = $p }
  # cover-crop inside the base rectangle
  if ($bw / $bh -gt $aspect) { $cw = [int]($bh * $aspect); $ch = $bh } else { $cw = $bw; $ch = [int]($bw / $aspect) }
  $cx = $bx + [int](($bw - $cw) * $fx); $cy = $by + [int](($bh - $ch) * $fy)
  $ow = [int][math]::Min($maxW, $cw); $oh = [int]($ow / $aspect)
  $bmp = New-Object System.Drawing.Bitmap $ow, $oh
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.SmoothingMode = 'HighQuality'; $g.PixelOffsetMode = 'HighQuality'
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, $ow, $oh), $cx, $cy, $cw, $ch, 'Pixel', $attrs)
  $dest = Join-Path $out ($name + '.jpg')
  $bmp.Save($dest, $enc, $ep)
  $g.Dispose(); $bmp.Dispose(); $img.Dispose()
  '{0,-20} {1}x{2}  {3} KB' -f $name, $ow, $oh, [int]((Get-Item $dest).Length / 1KB)
}
