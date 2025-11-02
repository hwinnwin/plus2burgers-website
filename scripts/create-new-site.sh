#!/bin/bash

# 🚀 Food Business Website Generator
# Creates a new site from this template

echo "🎨 Food Business Website Generator"
echo "===================================="
echo ""

# Get new site details
read -p "Business name: " BUSINESS_NAME
read -p "Owner's name: " OWNER_NAME
read -p "Domain (e.g., example.com): " DOMAIN
read -p "Email: " EMAIL
read -p "Instagram handle (without @): " INSTAGRAM

# Create sanitized folder name
FOLDER_NAME=$(echo "$BUSINESS_NAME" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')

echo ""
echo "Creating new site: $FOLDER_NAME"
echo "Location: ../$FOLDER_NAME"
echo ""

# Copy template
cd ..
cp -r "Bean Brewed - Curly Carly" "$FOLDER_NAME"
cd "$FOLDER_NAME"

# Update package.json
sed -i '' "s/\"name\": \"carly-food-van-website-mvp\"/\"name\": \"$FOLDER_NAME\"/" package.json

# Update index.html title
sed -i '' "s/<title>.*<\/title>/<title>$BUSINESS_NAME - Conscious Food<\/title>/" index.html

# Create a config file for easy updates
cat > SITE_INFO.txt << EOF
BUSINESS: $BUSINESS_NAME
OWNER: $OWNER_NAME
DOMAIN: $DOMAIN
EMAIL: $EMAIL
INSTAGRAM: @$INSTAGRAM
CREATED: $(date)

NEXT STEPS:
1. Edit src/content/copy.ts (update all copy)
2. Edit src/data/menu.json (update menu items)
3. Replace images in public/images/
4. Run: npm install
5. Run: npm run dev (test locally)
6. Run: npm run build (create production build)
7. Deploy dist/ folder to Netlify
8. Configure domain DNS to point to Netlify
EOF

echo "✅ New site created!"
echo ""
echo "📁 Location: $(pwd)"
echo ""
echo "📝 Next steps:"
echo "  1. cd ../$FOLDER_NAME"
echo "  2. Read SITE_INFO.txt"
echo "  3. Edit src/content/copy.ts"
echo "  4. Edit src/data/menu.json"
echo "  5. Replace images"
echo "  6. npm install && npm run dev"
echo ""
echo "🚀 See CREATE_NEW_SITE.md for full guide"
