# 센서 그래프 20가지의 정적 HTML을 Figma 좌표로 만든다 (02 설계 B1·B2·B6)
# 좌표는 모두 그래프 칸(324x220) 바깥 테두리 기준. Figma 루트 레벨 좌표(+1)는 미리 더해 둠.
param([string]$Root, [string]$Out)
$ErrorActionPreference = 'Stop'
$inv = [Globalization.CultureInfo]::InvariantCulture
function F($n){ ([double]$n).ToString('0.##', $inv) }

function Read-Path($file){
  $svg = [IO.File]::ReadAllText($file)
  $d = ([regex]::Match($svg, ' d="([^"]+)"')).Groups[1].Value
  $pts = New-Object System.Collections.Generic.List[double[]]
  $x=0.0; $y=0.0
  foreach($m in [regex]::Matches($d, '([MLHV])([^MLHV]*)')){
    $nums = @([regex]::Matches($m.Groups[2].Value, '-?\d*\.?\d+(?:e-?\d+)?') | % { [double]::Parse($_.Value, $inv) })
    switch($m.Groups[1].Value){
      'M' { $x=$nums[0]; $y=$nums[1]; $pts.Add(@($x,$y)) }
      'L' { for($i=0;$i -lt $nums.Count;$i+=2){ $x=$nums[$i]; $y=$nums[$i+1]; $pts.Add(@($x,$y)) } }
      'H' { foreach($n in $nums){ $x=$n; $pts.Add(@($x,$y)) } }
      'V' { foreach($n in $nums){ $y=$n; $pts.Add(@($x,$y)) } }
    }
  }
  $h = [double]::Parse(([regex]::Match($svg,'height="([\d.]+)"')).Groups[1].Value, $inv)
  return @{ pts=$pts; h=$h }
}
function Y-At($pts, $xs){
  $best = $null
  for($i=0;$i -lt $pts.Count-1;$i++){
    $a=$pts[$i]; $b=$pts[$i+1]
    if($xs -ge $a[0] -and $xs -le $b[0]){
      if($b[0] -eq $a[0]){ $best=$b[1] } else { $best = $a[1] + ($b[1]-$a[1])*($xs-$a[0])/($b[0]-$a[0]) }
    }
  }
  if($null -eq $best){ if($xs -lt $pts[0][0]){ $best=$pts[0][1] } else { $best=$pts[$pts.Count-1][1] } }
  return $best
}
function Map($panel, $y){
  $g = $panel.grid; $a=$g[0]; $b=$g[$g.Count-1]
  return $a[1] + ($b[1]-$a[1])*($y-$a[0])/($b[0]-$a[0])
}
function Fmt($panel, $v){
  if($panel.text){ if($v -ge $panel.text.cut){ return $panel.text.lo } else { return $panel.text.hi } }
  $min = ($panel.grid | % { $_[1] } | Measure-Object -Minimum).Minimum; if($v -lt $min){ $v = $min }
  $s = ([Math]::Round($v, $panel.dec)).ToString(('0.' + ('0' * $panel.dec)).TrimEnd('.'), $inv)
  if($s -eq '-0' -or $s -eq '-0.0'){ $s = $s.TrimStart('-') }
  return $s.Replace('-', '−')
}

# ---------- 패널 정의 (Figma 패널 좌표) ----------
$PAN = @{}
$PAN.tempBody = @{ name='신체 온도'; nameTop=13; cur='36.5'; unit='℃'; unitSr='도'; curTop=11; dec=1
  grid=@(@(36,38),@(58.4,37),@(80.8,36)); thr=@(@{y=47.2;kind='danger';label='위험 37.5';top=33.2})
  series=@{ live=@(69.6,2.2,'temp-body-live'); '1h'=@(69.3,3,'temp-body-1h'); '6h'=@(68.9,6.2,'temp-body-6h'); '24h'=@(62.6,14.6,'temp-body-24h') }
  latest=65.6; bars=@(@(62.88,15.68),@(60.64,15.68),@(65.12,15.68),@(56.16,20.16),@(62.88,15.68)) }
$PAN.tempAmb = @{ name='주변 온도'; nameTop=109; cur='−5.0'; unit='℃'; unitSr='도'; curTop=107; dec=1
  grid=@(@(132,10),@(160,0),@(188,-10)); thr=@(@{y=174;kind='danger';label='위험 −5';top=160})
  series=@{ live=@(173.8,0.4,'temp-amb-live'); '1h'=@(171.5,2.7,'temp-amb-1h'); '6h'=@(158.4,15.6,'temp-amb-6h'); '24h'=@(154.8,21.6,'temp-amb-24h') }
  latest=170; bars=@(@(151.6,28),@(148.8,28),@(154.4,28),@(146,28),@(157.2,28)) }
$PAN.pressure = @{ name='압력'; nameTop=13; cur='22.4'; unit='kPa'; unitSr='킬로파스칼'; curTop=11; dec=1
  grid=@(@(48,30),@(118,15),@(188,0)); thr=@(@{y=118;kind='warning';label='주의 15';top=104},@{y=94.67;kind='danger';label='위험 20';top=80.67})
  series=@{ live=@(83.5,1.5,'pressure-live'); '1h'=@(83.5,8.1,'pressure-1h'); '6h'=@(83.5,94.9,'pressure-6h'); '24h'=@(83.5,97.6,'pressure-24h') }
  latest=79.47; bars=@(@(80.67,98),@(66.67,116.667),@(90,84),@(76,102.667),@(99.33,84)) }
$PAN.impact = @{ name='충격'; nameTop=13; cur='0.0'; unit='G'; unitSr='G'; curTop=11; dec=1
  grid=@(@(47.2,4),@(69.6,2),@(92,0)); thr=@(@{y=69.6;kind='warning';label='주의 2';top=55.6},@{y=47.2;kind='danger';label='위험 4';top=33.2})
  series=@{ live=@(91.1,0.9,'impact-live'); '1h'=@(78.6,13.4,'impact-1h'); '6h'=@(65.1,26.9,'impact-6h'); '24h'=@(65.1,26.9,'impact-24h') }
  latest=88; bars=@(@(88.64,4),@(79.68,12.32),@(62.88,29.12),@(87.52,4.48),@(89.76,4)) }
$PAN.motion = @{ name='움직임'; nameTop=109; cur='0.2'; unit='G'; unitSr='G'; curTop=107; dec=1
  grid=@(@(132,1),@(160,0.5),@(188,0)); thr=@(@{y=176.8;kind='warning';label='주의 0.2';top=162.8})
  series=@{ live=@(176.8,4.7,'motion-live'); '1h'=@(176.4,11.6,'motion-1h'); '6h'=@(171.6,14.6,'motion-6h'); '24h'=@(166,18.8,'motion-24h') }
  latest=172.8; bars=@(@(154.4,32.48),@(148.8,37.52),@(160,27.44),@(143.2,43.68),@(154.4,32.48)) }
$PAN.contact = @{ name='접촉'; nameTop=13; cur='있음'; unit=''; unitSr=''; curTop=11; dec=0
  grid=@(@(36,1),@(92,0)); gridLabels=@('있음','없음'); text=@{cut=0.5; lo='있음'; hi='없음'}; thr=@()
  series=@{ live=@(36,56,'contact-live'); '1h'=@(36,56,'contact-1h'); '6h'=@(36,56,'contact-6h'); '24h'=@(36,56,'contact-24h') }
  latest=32 }
$PAN.contactWeek = @{ name='접촉 횟수 (하루)'; hdr='하루 접촉 횟수 (회)'; nameTop=13; cur='5'; unit='회'; unitSr='회'; curTop=11; dec=0
  grid=@(@(36,10),@(64,5),@(92,0)); thr=@(); countBars=$true
  bars=@(@(75.2,16.8),@(64,28),@(80.8,11.2),@(58.4,33.6),@(69.6,22.4)) }
$PAN.distance = @{ name='전방 물체 거리'; nameTop=109; cur='35'; unit='cm'; unitSr='센티미터'; curTop=107; dec=0
  grid=@(@(132,100),@(160,50),@(188,0)); thr=@(@{y=171.2;kind='warning';label='주의 30';top=157.2})
  series=@{ live=@(153.5,14.9,'distance-live'); '1h'=@(139.5,34.1,'distance-1h'); '6h'=@(135.7,35.6,'distance-6h'); '24h'=@(138,33.2,'distance-24h') }
  latest=164.4; bars=@(@(134.8,40.88),@(133.12,39.2),@(137.6,40.32),@(134.24,39.76),@(132.56,38.64)) }

$sensors = [ordered]@{
  temperature = @{ label='신체·주변 온도'; panels=@('tempBody','tempAmb') }
  pressure    = @{ label='압력'; panels=@('pressure') }
  impact      = @{ label='충격·움직임'; panels=@('impact','motion') }
  contact     = @{ label='접촉·근접'; panels=@('contact','distance') }
}
$barX = @(63.2,117.6,172,226.4,280.8)
$ranges = [ordered]@{
  live = @{ label='실시간'; sr='최근 10분'; axis=@(@('15:20',0),@('15:22',0.2),@('15:24',0.4),@('15:26',0.6),@('15:28',0.8),@('15:30',1)) }
  '1h' = @{ label='1시간'; sr='최근 1시간'; axis=@(@('14:30',0),@('15:00',0.5),@('15:30',1)) }
  '6h' = @{ label='6시간'; sr='최근 6시간'; axis=@(@('09:30',0),@('11:30',(1/3)),@('13:30',(2/3)),@('15:30',1)) }
  '24h'= @{ label='24시간'; sr='최근 24시간'; axis=@(@('어제 15:30',0),@('21:30',0.25),@('03:30',0.5),@('09:30',0.75),@('15:30',1)) }
  weekday = @{ label='평일'; sr='평일 (월~금)'; days=@('월','화','수','목','금') }
}
# 실시간 말풍선 (Figma 루트 좌표 +1)
$live = @{
  temperature=@{ tip=@(127.63,71); hover=@(66.31,168.85); lines=@('신체 온도  36.4 ℃','주변 온도  −4.9 ℃') }
  pressure   =@{ tip=@(141.63,70); hover=@(79.14);        lines=@('압력  22.3 kPa') }
  impact     =@{ tip=@(147.63,71); hover=@(86.32,172.99); lines=@('충격  0.1 G','움직임  0.2 G') }
  contact    =@{ tip=@(114.63,71); hover=@(31,158.68);    lines=@('접촉  있음','전방 물체 거리  43 cm') }
}

$sb = New-Object System.Text.StringBuilder
function W($s){ [void]$sb.AppendLine($s) }

foreach($sk in $sensors.Keys){ foreach($rk in $ranges.Keys){
  $SEN=$sensors[$sk]; $RNG=$ranges[$rk]; $isWeek = ($rk -eq 'weekday')
  $panels = @($SEN.panels | % { if($isWeek -and $_ -eq 'contact'){ $PAN.contactWeek } else { $PAN[$_] } })
  $id = "chart-$sk-$rk"
  $hidden = if($sk -eq 'temperature' -and $rk -eq 'live'){ '' } else { ' hidden' }

  # --- 표 데이터 ---
  $rows = @(); $heads = @('시각')
  if($isWeek){ $heads = @('요일') }
  foreach($p in $panels){
    $u = if($p.unit){ " ($($p.unit))" } else { '' }; if($p.hdr){ $heads += $p.hdr; continue }
    if($isWeek -and -not $p.countBars){ $heads += "$($p.name) 최저~최고$u" } else { $heads += "$($p.name)$u" }
  }
  $summ = @()
  if($isWeek){
    for($i=0;$i -lt 5;$i++){
      $cells=@($RNG.days[$i])
      foreach($p in $panels){
        $b=$p.bars[$i]
        if($p.countBars){ $cells += (Fmt $p (Map $p $b[0])) }
        else { $lo = Fmt $p (Map $p ($b[0]+$b[1])); $hi = Fmt $p (Map $p $b[0]); $cells += "$lo~$hi" }
      }
      $rows += ,$cells
    }
  } else {
    $series = @{}
    foreach($pk in $SEN.panels){ $p=$PAN[$pk]; $s=$p.series[$rk]; $series[$pk] = Read-Path (Join-Path $Root "assets\charts\series-$($s[2]).svg") }
    foreach($a in $RNG.axis){
      $cells=@($a[0]); $xb = 40 + 272*$a[1]
      foreach($pk in $SEN.panels){
        $p=$PAN[$pk]; $s=$p.series[$rk]; $sv=$series[$pk]
        $imgTop = $s[0] - ($sv.h - $s[1])/2
        $yb = (Y-At $sv.pts ($xb - 39)) + $imgTop
        $cells += (Fmt $p (Map $p $yb))
      }
      $rows += ,$cells
    }
  }
  # 요약 문장
  for($k=0;$k -lt $panels.Count;$k++){
    $p=$panels[$k]; $first=$rows[0][$k+1]; $last=$rows[$rows.Count-1][$k+1]
    $us = if($p.unitSr){ " $($p.unitSr)" } else { '' }
    if($isWeek){ $summ += "$($p.name) 월요일 ${first}, 금요일 ${last}$us" }
    elseif($p.text){ $summ += "$($p.name) ${first}에서 ${last}" }
    else { $summ += "$($p.name) ${first}에서 ${last}$us" }
  }
  $thrs = @($panels | % { $_.thr } | % { $_.label })
  $thrText = if($thrs.Count){ ". 기준선 " + ($thrs -join ', ') } else { '' }
  $aria = "$($SEN.label), $($RNG.sr). " + ($summ -join ', ') + $thrText

  W "<figure class=`"chart`" id=`"$id`" data-sensor=`"$sk`" data-range=`"$rk`"$hidden>"
  W "  <figcaption class=`"sr-only`">$($SEN.label) 그래프, $($RNG.sr)</figcaption>"
  W "  <div class=`"chart__plot`" role=`"img`" aria-label=`"$aria`">"
  foreach($p in $panels){
    W "    <span class=`"chart__name text-body-small-semibold`" style=`"top:$(F $p.nameTop)px`">$($p.name)</span>"
    $unitHtml = if($p.unit){ "<span class=`"chart__unit text-body-small-regular`">$($p.unit)</span>" } else { '' }
    W "    <span class=`"chart__current`" style=`"top:$(F $p.curTop)px`"><span class=`"text-body-medium-semibold`">$($p.cur)</span>$unitHtml</span>"
    for($g=0;$g -lt $p.grid.Count;$g++){
      $gy=$p.grid[$g][0]
      $lab = if($p.gridLabels){ $p.gridLabels[$g] } else { (F $p.grid[$g][1]).Replace('-','−') }
      W "    <span class=`"chart__grid`" style=`"top:$(F $gy)px`"></span><span class=`"chart__tick text-body-small-regular`" style=`"top:$(F ($gy-7))px`">$lab</span>"
    }
    foreach($t in $p.thr){ W "    <span class=`"chart__threshold chart__threshold--$($t.kind)`" style=`"top:$(F $t.y)px`"></span>" }
    if($isWeek){
      for($i=0;$i -lt 5;$i++){ $b=$p.bars[$i]; W "    <span class=`"chart__bar`" style=`"left:$(F $barX[$i])px;top:$(F $b[0])px;height:$(F $b[1])px`"></span>" }
    } else {
      $s=$p.series[$rk]; $sv = Read-Path (Join-Path $Root "assets\charts\series-$($s[2]).svg")
      $imgTop = $s[0] - ($sv.h - $s[1])/2
      W "    <img class=`"chart__series`" src=`"assets/charts/series-$($s[2]).svg`" style=`"top:$(F $imgTop)px;height:$(F $sv.h)px`" alt=`"`">"
    }
    foreach($t in $p.thr){ W "    <span class=`"chart__threshold-label text-body-small-regular`" style=`"top:$(F $t.top)px`">$($t.label)</span>" }
    if(-not $isWeek){ W "    <span class=`"chart__latest`" style=`"top:$(F ($p.latest-2))px`"></span>" }
  }
  if($isWeek){
    for($i=0;$i -lt 5;$i++){ W "    <span class=`"chart__axis chart__axis--center text-body-small-regular`" style=`"left:$(F ($barX[$i]+4))px`">$($RNG.days[$i])</span>" }
  } else {
    $n=$RNG.axis.Count
    for($i=0;$i -lt $n;$i++){
      $a=$RNG.axis[$i]
      if($i -eq 0){ W "    <span class=`"chart__axis chart__axis--start text-body-small-regular`">$($a[0])</span>" }
      elseif($i -eq $n-1){ W "    <span class=`"chart__axis chart__axis--end text-body-small-regular`">$($a[0])</span>" }
      else { W "    <span class=`"chart__axis chart__axis--center text-body-small-regular`" style=`"left:$(F (40+272*$a[1]))px`">$($a[0])</span>" }
    }
  }
  if($rk -eq 'live'){
    $LV=$live[$sk]
    W "    <span class=`"chart__crosshair`"></span>"
    foreach($hy in $LV.hover){ W "    <span class=`"chart__hover`" style=`"top:$(F ($hy-2))px`"></span>" }
    W "    <span class=`"chart__tooltip`" style=`"left:$(F $LV.tip[0])px;top:$(F $LV.tip[1])px`">"
    W "      <span class=`"text-body-medium-semibold`">15:27</span>"
    foreach($ln in $LV.lines){ W "      <span class=`"chart__tooltip-line text-body-small-regular`">$ln</span>" }
    W "    </span>"
  }
  W "  </div>"
  W "  <table class=`"sr-only chart__table`">"
  W "    <caption>$($SEN.label) $($RNG.sr) 값 (예시 데이터)</caption>"
  W ("    <thead><tr>" + (($heads | % { "<th scope=`"col`">$_</th>" }) -join '') + "</tr></thead>")
  W "    <tbody>"
  foreach($r in $rows){ W ("      <tr><th scope=`"row`">$($r[0])</th>" + ((@($r)[1..($r.Count-1)] | % { "<td>$_</td>" }) -join '') + "</tr>") }
  W "    </tbody>"
  W "  </table>"
  W "</figure>"
}}
[IO.File]::WriteAllText($Out, $sb.ToString(), [Text.UTF8Encoding]::new($false))
"ok"
