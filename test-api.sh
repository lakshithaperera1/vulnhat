#!/bin/bash

# VulnHat API Test Script
echo "🚀 Testing VulnHat API endpoints..."
echo "=================================="

API_URL="http://localhost:3001"

# Test public endpoints (no auth required)
echo "📋 Testing public endpoints:"

echo "1. Testing GET /blogs"
curl -s "$API_URL/blogs" | jq -r 'if type == "array" then "✅ Blogs: \(length) items" else "❌ Error: \(.)" end'

echo "2. Testing GET /ctf"
curl -s "$API_URL/ctf" | jq -r 'if type == "array" then "✅ CTF Events: \(length) items" else "❌ Error: \(.)" end'

echo "3. Testing GET /workshops"
curl -s "$API_URL/workshops" | jq -r 'if type == "array" then "✅ Workshops: \(length) items" else "❌ Error: \(.)" end'

# Test admin endpoints (auth required)
echo ""
echo "🔐 Testing admin endpoints:"

# Get admin token
echo "Getting admin token..."
TOKEN=$(curl -s -X POST "$API_URL/auth/admin/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@vulnhat.com","password":"DARkalph123A"}' | \
  jq -r '.token // empty')

if [ -z "$TOKEN" ] || [ "$TOKEN" = "null" ]; then
  echo "❌ Failed to get admin token"
  exit 1
fi

echo "✅ Got admin token: ${TOKEN:0:20}..."

echo "4. Testing GET /admin/stats"
curl -s -H "Authorization: Bearer $TOKEN" "$API_URL/admin/stats" | \
  jq -r 'if .totalBlogs then "✅ Stats: \(.totalBlogs) blogs, \(.totalCTFs) CTFs, \(.totalWorkshops) workshops" else "❌ Error: \(.)" end'

echo "5. Testing GET /admin/activity"
curl -s -H "Authorization: Bearer $TOKEN" "$API_URL/admin/activity" | \
  jq -r 'if type == "array" then "✅ Activity: \(length) items" else "❌ Error: \(.)" end'

echo "6. Testing GET /admin/ctf"
curl -s -H "Authorization: Bearer $TOKEN" "$API_URL/admin/ctf" | \
  jq -r 'if type == "array" then "✅ Admin CTF: \(length) items" else "❌ Error: \(.)" end'

echo "7. Testing GET /admin/workshops"
curl -s -H "Authorization: Bearer $TOKEN" "$API_URL/admin/workshops" | \
  jq -r 'if type == "array" then "✅ Admin Workshops: \(length) items" else "❌ Error: \(.)" end'

echo ""
echo "🎯 Test completed!"
echo "Now visit your frontend pages:"
echo "- http://localhost:3000/blogs"
echo "- http://localhost:3000/ctf-events" 
echo "- http://localhost:3000/workshops"
echo "- http://localhost:3000/admin"