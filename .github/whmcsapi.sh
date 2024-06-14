#!/usr/bin/env bash

# Define variables
url='https://myaccount.nestwebhost.com/includes/api.php?timestamp=$(date +%s)'

action='GetProducts'

# IDENTIFIER_OR_ADMIN_USERNAME
username="SJXNo1uNrTj0AIO4wwNyBISTROsstVy5"

# SECRET_OR_HASHED_PASSWORD
password="wL3SJpcfbUtLQzgygS73dXjTdNGx4byR"

responsetype='json'

# Define output and error log directories and files
output_dir='/home/ubuntu/nest-nepal/src/data'
outputfile="$output_dir/whmcs.json"
errorlog="$output_dir/error_log.txt"
log_dir="$output_dir/../../log"

echo "------------------------------------------------------------------------------------------------"
echo "OUTPUT_FILE: $outputfile"
echo "ERROR_LOG: $errorlog"
echo "------------------------------------------------------------------------------------------------"

# Create necessary directories if they do not exist
if [ ! -d "$output_dir" ]; then
  echo "Creating directory $output_dir"
  mkdir -p "$output_dir"
fi

if [  -d "$log_dir" ]; then
  echo "removing log dir $log_dir"
  rm -rf  "$log_dir"
fi

# Create a backup of the existing output file
if [ -e "$outputfile" ]; then
  echo "A backup json file already exists, moving as backup"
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
  echo "Request was successful. Output saved to $outputfile"
else
  echo "$(date +"%Y-%m-%d %H:%M:%S"): $response" >> "$errorlog"
  echo "Request was not successful. Error logged to $errorlog"
  if [ -e "$outputfile.bak" ]; then
    echo "Copying backup to original file"
    cp "$outputfile.bak" "$outputfile" && echo "Copy succeeded" || echo "Copy failed"
  fi
fi

