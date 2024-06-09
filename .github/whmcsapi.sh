#!/usr/bin/env bash

# Define variables
url='https://myaccount.nestwebhost.com/includes/api.php?timestamp=$(date +%s)'

action='GetProducts'

# IDENTIFIER_OR_ADMIN_USERNAME
username="SJXNo1uNrTj0AIO4wwNyBISTROsstVy5"

# SECRET_OR_HASHED_PASSWORD
password="wL3SJpcfbUtLQzgygS73dXjTdNGx4byR"

responsetype='json'

outputfile='/var/lib/jenkins/workspace/NestNepal.com/src/data/whmcs.json'
errorlog='/var/lib/jenkins/workspace/NestNepal.com/src/data/error_log.txt'

echo "------------------------------------------------------------------------------------------------"
echo "OUTPUT_FILE: $outputfile"
echo "ERROR_LOG: $errorlog"
echo "------------------------------------------------------------------------------------------------"


# Create a backup of the existing output file
if [ -e "$outputfile" ]; then
  echo "A backup json file already exist, moving as  backup"
  echo
  echo "------------------------------------------------------------------------------------------------"
  cp "$outputfile" "$outputfile.bak"
fi

# Make curl request, check for success, and save the output to the file
response=$(curl -X POST \
  "$url" \
  -d "action=$action&username=$username&password=$password&responsetype=$responsetype")

# Check if the response contains "success"
if echo "$response" | grep -q '"result": *"success"'; then
  echo "$response" > "$outputfile"
else
  echo "$(date +"%Y-%m-%d %H:%M:%S"): $response" >> "$errorlog"
  echo "Request was not successful. Error logged to $errorlog"
  echo "Copying backup to original file"
  cp "$outputfile.bak" "$outputfile" && echo "copy succeed" || echo "copy failed"
fi
