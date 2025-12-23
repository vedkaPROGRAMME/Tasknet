#!/bin/sh
set -e

# Replace environment variables in JavaScript files
# This allows runtime configuration of the API URL
if [ -n "$VITE_API_URL" ]; then
    echo "Setting VITE_API_URL to: $VITE_API_URL"
    find /usr/share/nginx/html -type f -name "*.js" -exec sed -i "s|http://localhost:8000|$VITE_API_URL|g" {} \;
fi

# Execute the main container command
exec "$@"
