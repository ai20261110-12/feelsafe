# 04 검증 5차: Figma 원본과 브라우저 스크린샷(같은 402 너비)을 나란히 놓고 차이를 표시한다.
# 브라우저는 상태 표시줄(38)을 그리지 않으므로(DESIGN.md) 웹 이미지를 38 내려서 맞춘다.
# 사용: powershell -File 04-v5-compare.ps1 -Dir <evidence 폴더>
param([string]$Dir = $PSScriptRoot, [int]$Offset = 38, [int]$Tol = 40)
Add-Type -AssemblyName System.Drawing
$pairs = Get-ChildItem $Dir -Filter '04-v5-figma-*.png'
foreach ($f in $pairs) {
  $key = $f.Name -replace '^04-v5-figma-', ''
  $w = Join-Path $Dir ("04-v5-web-" + $key)
  if (-not (Test-Path $w)) { continue }
  $a = [System.Drawing.Bitmap]::FromFile($f.FullName)
  $raw = [System.Drawing.Bitmap]::FromFile($w)
  # 웹 캡처는 402 너비 iframe을 담은 더 넓은 창이라 왼쪽 402만 쓴다
  $b = $raw.Clone((New-Object System.Drawing.Rectangle 0, 0, ([math]::Min(402, $raw.Width)), $raw.Height), $raw.PixelFormat)
  $raw.Dispose()
  $W = $a.Width; $H = $a.Height
  # 로그인(0-x)은 Header가 없어 시안과 같은 자리에서 시작한다
  $Off = if ($key -like '0-*') { 0 } else { $Offset }
  $out = New-Object System.Drawing.Bitmap ($W * 3 + 20), $H
  $g = [System.Drawing.Graphics]::FromImage($out)
  $g.Clear([System.Drawing.Color]::White)
  $g.DrawImage($a, 0, 0, $W, $H)
  $g.DrawImage($b, $W + 10, $Off, $b.Width, $b.Height)
  $diff = 0; $total = 0
  for ($y = 0; $y -lt $H; $y += 1) {
    for ($x = 0; $x -lt $W; $x += 1) {
      $pa = $a.GetPixel($x, $y)
      $yb = $y - $Off
      if ($yb -lt 0 -or $yb -ge $b.Height -or $x -ge $b.Width) { continue }
      $pb = $b.GetPixel($x, $yb)
      $total++
      $d = [math]::Abs($pa.R - $pb.R) + [math]::Abs($pa.G - $pb.G) + [math]::Abs($pa.B - $pb.B)
      if ($d -gt $Tol) { $diff++; $out.SetPixel($W * 2 + 20 + $x, $y, [System.Drawing.Color]::Red) }
      else { $gray = [int](($pa.R + $pa.G + $pa.B) / 3 * 0.25 + 191); $out.SetPixel($W * 2 + 20 + $x, $y, [System.Drawing.Color]::FromArgb($gray, $gray, $gray)) }
    }
  }
  $g.Dispose()
  $name = Join-Path $Dir ("04-v5-diff-" + $key)
  $out.Save($name, [System.Drawing.Imaging.ImageFormat]::Png)
  "{0}`t다른 픽셀 {1:P1} ({2}/{3})" -f $key, ($diff / [math]::Max($total,1)), $diff, $total
  $a.Dispose(); $b.Dispose(); $out.Dispose()
}
