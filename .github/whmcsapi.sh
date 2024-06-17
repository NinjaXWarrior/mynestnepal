#!/usr/bin/env bash

# Variables
URL="https://myaccount.nestwebhost.com/includes/api.php?timestamp=$(date +%s)"
ACTION="GetProducts"
USERNAME="SJXNo1uNrTj0AIO4wwNyBISTROsstVy5"
PASSWORD="wL3SJpcfbUtLQzgygS73dXjTdNGx4byR"
RESPONSE_TYPE="json"

OUTPUT_DIR="/home/ubuntu/nest-nepal/data"
OUTPUT_FILE="$OUTPUT_DIR/whmcs.json"
ERROR_LOG="$OUTPUT_DIR/error_log.txt"

# Functions
create_dir() {
    local dir="$1"
    if [ ! -d "$dir" ]; then
        echo "Creating directory $dir"
        mkdir -p "$dir"
    fi
}

remove_dir() {
    local dir="$1"
    if [ -d "$dir" ]; then
        echo "Removing directory $dir"
        rm -rf "$dir"
    fi
}

backup_file() {
    local file="$1"
    if [ -e "$file" ]; then
        echo "A backup json file already exists, moving as backup"
        mv "$file" "$file.bak"
    fi
}

log_error() {
    local message="$1"
    echo "$(date +"%Y-%m-%d %H:%M:%S"): $message" >> "$ERROR_LOG"
    echo "Request was not successful. Error logged to $ERROR_LOG"
}

restore_backup() {
    local file="$1"
    if [ -e "$file.bak" ]; then
        echo "Restoring backup to $file"
        mv "$file.bak" "$file"
    fi
}

send_request() {
    curl -s -X POST "$URL" \
        -d "action=$ACTION&username=$USERNAME&password=$PASSWORD&responsetype=$RESPONSE_TYPE"
}


main() {
        create_dir "$OUTPUT_DIR"
        backup_file "$OUTPUT_FILE"

        response=$(send_request)

        if echo "$response" | grep -q '"result": *"success"'; then
                echo "$response" > "$OUTPUT_FILE"
                echo "Request was successful. Output saved to $OUTPUT_FILE"
        else
                log_error "$response"
                restore_backup "$OUTPUT_FILE"
        fi

}


#execute
main

