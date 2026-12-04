$uiPath = 'C:\PLUTO6_Trabalho\PLUTO6_v32_EXE\app\tactics\dungeon_edition\dungeon_edition_ui.js'
$tilesetsRoot = 'C:\PLUTO6_Trabalho\PLUTO6_v32_EXE\app\tactics\assets\tilesets'

$files = Get-ChildItem -LiteralPath $tilesetsRoot -Recurse -File | Where-Object { $_.Extension -match '^\.(png|webp)$' } | Sort-Object FullName
$catalog = @()
$usedKeys = @{}

foreach ($f in $files) {
  $rel = $f.FullName.Substring($tilesetsRoot.Length).TrimStart('\') -replace '\\', '/'
  $webPath = '../assets/tilesets/' + $rel
  $name = $f.BaseName
  $folder = Split-Path -Parent $rel

  $kind = 'main'
  if ($webPath -eq '../assets/tilesets/ruins_aquatic/tf_A5_ruins1.png') {
    $key = 'main'; $kind = 'main'
  } elseif ($webPath -eq '../assets/tilesets/ruins_aquatic/tf_B_ruins1.png') {
    $key = 'props'; $kind = 'props'
  } elseif ($webPath -eq '../assets/tilesets/ruins_aquatic/tf_A1_ruins.png') {
    $key = 'water'; $kind = 'water'
  } else {
    if ($name -match '(^|_)([BCDE])($|_)|prop|obj|decor|furn|door|chest') { $kind = 'props' }
    elseif ($name -match '(^|_)A1($|_)|water|agua|river|sea|lava') { $kind = 'water' }
    else { $kind = 'main' }

    $baseKey = ($rel -replace '\.[^.]+$', '' -replace '[^a-zA-Z0-9]+', '_').ToLower()
    $key = $baseKey
    $n = 2
    while ($usedKeys.ContainsKey($key)) { $key = "${baseKey}_$n"; $n++ }
  }
  $usedKeys[$key] = $true

  $tag = if ($kind -eq 'props') { '[Prop]' } elseif ($kind -eq 'water') { '[Agua]' } else { '[Piso/Par]' }
  $label = if ($folder) { "$tag $folder / $name" } else { "$tag $name" }

  $catalog += [PSCustomObject]@{ key = $key; label = $label; path = $webPath; kind = $kind }
}

$catalogJson = $catalog | ConvertTo-Json -Depth 3
$raw = [System.IO.File]::ReadAllText($uiPath, [System.Text.UTF8Encoding]::new($false))
$updated = [regex]::Replace($raw, 'const SHEET_CATALOG = [\s\S]*?;\r?\n\r?\n  const DEFAULT_SHEETS = \{\};', "const SHEET_CATALOG = $catalogJson;`r`n`r`n  const DEFAULT_SHEETS = {};")

[System.IO.File]::WriteAllText($uiPath, $updated, [System.Text.UTF8Encoding]::new($false))
$chk = & node --check $uiPath 2>&1
Write-Output ("Catalogo atualizado: {0} folhas | node --check exit: {1} {2}" -f $catalog.Count, $LASTEXITCODE, ($chk -join ' '))