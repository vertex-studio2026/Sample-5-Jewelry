$ErrorActionPreference = 'Continue'
$root = Split-Path $PSScriptRoot -Parent
$dir = Join-Path $root 'public\images'
New-Item -ItemType Directory -Force -Path $dir | Out-Null

$files = @(
  @{ name = 'hero.jpg';                    dims = 'w=2000&h=1250&fit=crop';        ids = @('1515562141207-7a88fb7ce338', '1601121141461-9d6647bca1ed', '1604594849809-dfedbc827105') },
  @{ name = 'collection-bridal.jpg';       dims = 'w=1200&h=1500&fit=crop';        ids = @('1601121141461-9d6647bca1ed', '1608042314453-ae338d80c427', '1604594849809-dfedbc827105') },
  @{ name = 'collection-diamond.jpg';      dims = 'w=1200&h=1500&fit=crop';        ids = @('1535632066927-ab7c9ab60908', '1605100804763-247f67b3557e', '1522312346375-d1a52e2b99b3') },
  @{ name = 'collection-gold.jpg';         dims = 'w=1200&h=1500&fit=crop';        ids = @('1611652022419-a9419f74343d', '1516026672322-bc52d61a55d5', '1604594849809-dfedbc827105') },
  @{ name = 'collection-everyday.jpg';     dims = 'w=1200&h=1500&fit=crop';        ids = @('1522312346375-d1a52e2b99b3', '1605100804763-247f67b3557e', '1516026672322-bc52d61a55d5') },
  @{ name = 'product-royal-necklace.jpg';  dims = 'w=1000&h=1250&fit=crop';        ids = @('1608042314453-ae338d80c427', '1604594849809-dfedbc827105', '1515562141207-7a88fb7ce338') },
  @{ name = 'product-royal-necklace-2.jpg';dims = 'w=1000&h=1250&fit=crop&crop=entropy'; ids = @('1608042314453-ae338d80c427', '1604594849809-dfedbc827105') },
  @{ name = 'product-solitaire-ring.jpg';  dims = 'w=1000&h=1250&fit=crop';        ids = @('1535632066927-ab7c9ab60908', '1605100804763-247f67b3557e') },
  @{ name = 'product-solitaire-ring-2.jpg';dims = 'w=1000&h=1250&fit=crop&crop=entropy'; ids = @('1535632066927-ab7c9ab60908') },
  @{ name = 'product-jhumka.jpg';          dims = 'w=1000&h=1250&fit=crop';        ids = @('1599643478518-a784e5dc4c8f', '1602173574767-37ac01994b2a', '1573408301185-9146fe634ad0') },
  @{ name = 'product-jhumka-2.jpg';        dims = 'w=1000&h=1250&fit=crop&crop=entropy'; ids = @('1599643478518-a784e5dc4c8f') },
  @{ name = 'product-pendant.jpg';         dims = 'w=1000&h=1250&fit=crop';        ids = @('1602173574767-37ac01994b2a', '1599643478518-a784e5dc4c8f') },
  @{ name = 'product-pendant-2.jpg';       dims = 'w=1000&h=1250&fit=crop&crop=entropy'; ids = @('1602173574767-37ac01994b2a') },
  @{ name = 'product-bangles.jpg';         dims = 'w=1000&h=1250&fit=crop';        ids = @('1611652022419-a9419f74343d', '1604594849809-dfedbc827105') },
  @{ name = 'product-bangles-2.jpg';       dims = 'w=1000&h=1250&fit=crop&crop=entropy'; ids = @('1611652022419-a9419f74343d') },
  @{ name = 'product-celestial-earrings.jpg'; dims = 'w=1000&h=1250&fit=crop';    ids = @('1573408301185-9146fe634ad0', '1599643478518-a784e5dc4c8f') },
  @{ name = 'product-celestial-earrings-2.jpg'; dims = 'w=1000&h=1250&fit=crop&crop=entropy'; ids = @('1573408301185-9146fe634ad0') },
  @{ name = 'product-nizam-chain.jpg';     dims = 'w=1000&h=1250&fit=crop';        ids = @('1604594849809-dfedbc827105', '1608042314453-ae338d80c427') },
  @{ name = 'product-nizam-chain-2.jpg';   dims = 'w=1000&h=1250&fit=crop&crop=entropy'; ids = @('1604594849809-dfedbc827105') },
  @{ name = 'product-kada.jpg';            dims = 'w=1000&h=1250&fit=crop';        ids = @('1516026672322-bc52d61a55d5', '1611652022419-a9419f74343d') },
  @{ name = 'product-kada-2.jpg';          dims = 'w=1000&h=1250&fit=crop&crop=entropy'; ids = @('1516026672322-bc52d61a55d5') },
  @{ name = 'studio-packaging.jpg';        dims = 'w=1200&h=1200&fit=crop';        ids = @('1516026672322-bc52d61a55d5', '1611652022419-a9419f74343d') },
  @{ name = 'studio-macro.jpg';            dims = 'w=1200&h=1200&fit=crop&crop=entropy'; ids = @('1535632066927-ab7c9ab60908', '1605100804763-247f67b3557e') },
  @{ name = 'bridal-bg.jpg';               dims = 'w=2000&h=1200&fit=crop';        ids = @('1583937007697-5bc80cc01ed4', '1603561591411-07134e71a2a9', '1601121141461-9d6647bca1ed', '1515562141207-7a88fb7ce338') },
  @{ name = 'craft-main.jpg';              dims = 'w=1200&h=1500&fit=crop';        ids = @('1611591437281-460bfbe1220a', '1452860606245-08befc0ff44b') },
  @{ name = 'craft-detail.jpg';            dims = 'w=1000&h=750&fit=crop';         ids = @('1617038220319-276d3cfab638', '1452860606245-08befc0ff44b', '1611591437281-460bfbe1220a') },
  @{ name = 'heritage.jpg';                dims = 'w=1200&h=1500&fit=crop';        ids = @('1605100804763-247f67b3557e', '1522312346375-d1a52e2b99b3') },
  @{ name = 'showroom.jpg';                dims = 'w=1200&h=1400&fit=crop';        ids = @('1600596542815-ffad4c1539a9', '1600585154340-be6161a56a0c', '1600210492486-724fe5c67fb0') }
)

foreach ($f in $files) {
  $out = Join-Path $dir $f.name
  if (Test-Path -LiteralPath $out) {
    Write-Output "SKIP  $($f.name) (already exists)"
    continue
  }
  $done = $false
  foreach ($id in $f.ids) {
    $url = "https://images.unsplash.com/photo-$id`?q=80&fm=jpg&$($f.dims)"
    try {
      $code = & curl.exe -s -L --max-time 90 -o $out -w "%{http_code}" $url
      $size = if (Test-Path -LiteralPath $out) { (Get-Item -LiteralPath $out).Length } else { 0 }
      if ($code -eq '200' -and $size -gt 20000) {
        Write-Output "OK    $($f.name)  ($([math]::Round($size/1KB)) KB  id=$id)"
        $done = $true
        break
      } else {
        Remove-Item -LiteralPath $out -Force -ErrorAction SilentlyContinue
        Write-Output "FAIL  $($f.name)  code=$code size=$size  id=$id"
      }
    } catch {
      Write-Output "ERR   $($f.name)  id=$id  $($_.Exception.Message)"
    }
  }
  if (-not $done) { Write-Output "!!!   $($f.name) -- ALL CANDIDATES FAILED" }
}
Write-Output "DONE"

