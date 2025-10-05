#!/bin/bash

echo "======================================"
echo "  FAVICON VERIFICATION TEST"
echo "======================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test 1: Check if files exist
echo "TEST 1: Checking if favicon files exist..."
if [ -f "public/favicon.ico" ] && [ -f "public/favicon-32x32.png" ] && [ -f "public/logo1.png" ]; then
    echo -e "${GREEN}✓ All favicon files exist${NC}"
else
    echo -e "${RED}✗ Some favicon files are missing${NC}"
    exit 1
fi
echo ""

# Test 2: Check file sizes
echo "TEST 2: Checking favicon file sizes..."
FAVICON_SIZE=$(stat -f%z public/favicon.ico 2>/dev/null || stat -c%s public/favicon.ico)
LOGO_SIZE=$(stat -f%z public/logo1.png 2>/dev/null || stat -c%s public/logo1.png)

if [ "$FAVICON_SIZE" -eq "$LOGO_SIZE" ]; then
    echo -e "${GREEN}✓ Favicon and logo have same size ($FAVICON_SIZE bytes)${NC}"
else
    echo -e "${YELLOW}⚠ Favicon size: $FAVICON_SIZE, Logo size: $LOGO_SIZE${NC}"
fi
echo ""

# Test 3: Test HTTP response
echo "TEST 3: Testing HTTP response for favicon.ico..."
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8080/favicon.ico)
if [ "$HTTP_CODE" -eq 200 ]; then
    echo -e "${GREEN}✓ favicon.ico returns HTTP 200${NC}"
else
    echo -e "${RED}✗ favicon.ico returns HTTP $HTTP_CODE${NC}"
fi
echo ""

# Test 4: Test content type
echo "TEST 4: Checking content type..."
CONTENT_TYPE=$(curl -s -I http://localhost:8080/favicon.ico | grep -i "content-type" | cut -d' ' -f2)
if [[ "$CONTENT_TYPE" == *"image"* ]]; then
    echo -e "${GREEN}✓ Content-Type is correct: $CONTENT_TYPE${NC}"
else
    echo -e "${RED}✗ Content-Type might be wrong: $CONTENT_TYPE${NC}"
fi
echo ""

# Test 5: Check cache headers
echo "TEST 5: Checking cache control headers..."
CACHE_HEADER=$(curl -s -I http://localhost:8080/favicon.ico | grep -i "cache-control")
if [[ "$CACHE_HEADER" == *"no-cache"* ]]; then
    echo -e "${GREEN}✓ Cache-Control headers are set correctly${NC}"
    echo "   $CACHE_HEADER"
else
    echo -e "${YELLOW}⚠ Cache-Control headers might not be optimal${NC}"
fi
echo ""

# Test 6: Check HTML meta tags
echo "TEST 6: Checking HTML favicon meta tags..."
FAVICON_COUNT=$(curl -s http://localhost:8080 | grep -c "favicon")
if [ "$FAVICON_COUNT" -gt 0 ]; then
    echo -e "${GREEN}✓ Found $FAVICON_COUNT favicon references in HTML${NC}"
else
    echo -e "${RED}✗ No favicon references found in HTML${NC}"
fi
echo ""

# Test 7: Direct image test
echo "TEST 7: Testing if favicon image is valid..."
curl -s http://localhost:8080/favicon.ico | file - | grep -q "PNG image"
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Favicon is a valid PNG image${NC}"
else
    echo -e "${YELLOW}⚠ Favicon might not be a standard format${NC}"
fi
echo ""

echo "======================================"
echo "  VERIFICATION COMPLETE"
echo "======================================"
echo ""
echo -e "${YELLOW}If all tests pass but favicon doesn't show in browser:${NC}"
echo -e "1. Open ${GREEN}http://localhost:8080${NC} in INCOGNITO/PRIVATE mode"
echo -e "2. Or clear browser cache: ${GREEN}Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)${NC}"
echo -e "3. Or use DevTools: ${GREEN}Right-click reload > Empty Cache and Hard Reload${NC}"
echo ""
echo -e "Read ${GREEN}FAVICON-FIX-GUIDE.md${NC} for detailed manual steps."
echo ""

