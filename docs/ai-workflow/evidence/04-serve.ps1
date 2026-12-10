param([string]$Root,[int]$Port=8402)
$Root=(Resolve-Path $Root).Path
$types=@{'.html'='text/html; charset=utf-8';'.css'='text/css; charset=utf-8';'.js'='text/javascript; charset=utf-8';'.svg'='image/svg+xml';'.png'='image/png';'.jpg'='image/jpeg';'.jpeg'='image/jpeg';'.json'='application/json';'.ico'='image/x-icon';'.woff2'='font/woff2'}
$l=[Net.HttpListener]::new(); $l.Prefixes.Add("http://localhost:$Port/"); $l.Start(); "serving $Root on http://localhost:$Port/"
while($l.IsListening){
  $ctx=$l.GetContext(); $res=$ctx.Response
  try{
    $rel=[Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/'); if(-not $rel){$rel='index.html'}
    $full=[IO.Path]::GetFullPath([IO.Path]::Combine($Root,$rel))
    if(-not $full.StartsWith($Root,[StringComparison]::OrdinalIgnoreCase) -or $ctx.Request.HttpMethod -ne 'GET' -or -not [IO.File]::Exists($full)){ $res.StatusCode=404; "404 $rel" }
    else{ $b=[IO.File]::ReadAllBytes($full); $ext=[IO.Path]::GetExtension($full).ToLower(); $res.ContentType=$(if($types[$ext]){$types[$ext]}else{'application/octet-stream'}); $res.Headers['Cache-Control']='no-store'; $res.OutputStream.Write($b,0,$b.Length); "200 $rel" }
  } catch { "ERR $_" } finally { $res.Close() }
}