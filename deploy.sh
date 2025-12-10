#!/bin/bash

# AWS S3 Portfolio Deployment Script
# Make sure AWS CLI is configured with your credentials

# Configuration
BUCKET_NAME="your-portfolio-bucket-name"  # Replace with your actual bucket name
REGION="us-west-2"  # Replace with your preferred region

echo "🚀 Deploying Harry Zhao's Portfolio to AWS S3..."

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed. Please install it first."
    exit 1
fi

# Check if bucket name is set
if [ "$BUCKET_NAME" == "your-portfolio-bucket-name" ]; then
    echo "❌ Please update the BUCKET_NAME variable in this script with your actual bucket name."
    exit 1
fi

# Create bucket if it doesn't exist
echo "📦 Creating S3 bucket (if it doesn't exist)..."
aws s3 mb s3://$BUCKET_NAME --region $REGION 2>/dev/null || echo "Bucket already exists or creation failed"

# Enable static website hosting
echo "🌐 Enabling static website hosting..."
aws s3 website s3://$BUCKET_NAME \
    --index-document index.html \
    --error-document 404.html

# Set bucket policy for public read access
echo "🔓 Setting bucket policy for public access..."
cat > bucket-policy.json << EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::$BUCKET_NAME/*"
    }
  ]
}
EOF

aws s3api put-bucket-policy --bucket $BUCKET_NAME --policy file://bucket-policy.json
rm bucket-policy.json

# Upload files to S3
echo "📤 Uploading files to S3..."
aws s3 sync . s3://$BUCKET_NAME \
    --exclude "*.sh" \
    --exclude "*.md" \
    --exclude ".git/*" \
    --exclude "bucket-policy.json" \
    --cache-control "max-age=86400" \
    --delete

# Set specific cache headers for different file types
echo "⚡ Optimizing cache headers..."

# HTML files (shorter cache)
aws s3 cp index.html s3://$BUCKET_NAME/index.html --cache-control "max-age=3600"
aws s3 cp 404.html s3://$BUCKET_NAME/404.html --cache-control "max-age=3600"

# CSS and JS files (longer cache)
aws s3 cp styles.css s3://$BUCKET_NAME/styles.css --cache-control "max-age=604800" --content-type "text/css"
aws s3 cp script.js s3://$BUCKET_NAME/script.js --cache-control "max-age=604800" --content-type "application/javascript"

# PDF files
aws s3 cp Harry_Zhao_Resume_2025.pdf s3://$BUCKET_NAME/Harry_Zhao_Resume_2025.pdf --cache-control "max-age=2592000"

# Get website endpoint
WEBSITE_URL="http://$BUCKET_NAME.s3-website-$REGION.amazonaws.com"

echo ""
echo "✅ Deployment completed successfully!"
echo "🌐 Your website is now live at: $WEBSITE_URL"
echo ""
echo "🔧 Next steps:"
echo "1. Update your domain DNS to point to this URL (if using custom domain)"
echo "2. Consider setting up CloudFront for better performance and HTTPS"
echo "3. Update robots.txt and sitemap.xml with your actual domain"
echo ""
echo "📊 To check deployment status:"
echo "aws s3 ls s3://$BUCKET_NAME"