#!/usr/bin/env bash

# Variables
USER="ubuntu"
REPO_DIR="/home/${USER}/nest-nepal"
INFO_DIR="/home/${USER}/nest-nepal-log"
LOG_FILE="${INFO_DIR}/build.log"
SERVER_LOG="${INFO_DIR}/server.log"
WHMCS_JSON="${REPO_DIR}/data/whmcs.json"
WHMCS_JSON_BACKUP="${REPO_DIR}/data/whmcs.json.bak"

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Helper functions

# Appends log messages to both console and file
append_log() {
    local log_message="$1"
    local log_level="$2"
    printf '%s - [%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$log_level" "$log_message" | tee "$LOG_FILE"
}

# Prints informational messages
print_info() {
    local message="${1}"
    printf "${YELLOW}[INFO]${NC} %s\n" "$message"
    append_log "$message" "INFO"
}

# Prints success messages
print_success() {
    local message="${1}"
    printf "${GREEN}[SUCCESS]${NC} %s\n" "$message"
    append_log "$message" "SUCCESS"
}

# Prints error messages
print_error() {
    local message="${1}"
    printf "${RED}[ERROR]${NC} %s\n" "$message"
    append_log "$message" "ERROR"
}

# Center align text
center_text() {
    local text="$1"
    local text_length=${#text}
    local terminal_width=$(tput cols)
    local padding=$(( (terminal_width - text_length) / 2 ))
    printf "%*s%s%*s\n" $padding "" "$text" $padding ""
}

# Creates log directories
create_log_dirs() {
    print_info "Creating log directories"
    mkdir -p "$INFO_DIR" || {
        print_error "Failed to create log directory"
        exit 1
    }
}

# Kills the current running process on port 3002
kill_existing() {
    local pid
    pid=$(ss -lptn 'sport = 3002' | grep -oP '(?<=pid=)\d+')
    if [ -n "$pid" ]; then
        print_info "Killing existing process with PID $pid"
        kill -9 "$pid" || {
            print_error "Failed to kill process with PID $pid"
            exit 1
        }
    else
        print_info "No existing process found on port 3002"
    fi
}

# Builds the website
website_build() {
    print_info "Installing required modules"
    pnpm install 2>&1 | tee "$LOG_FILE" || {
        print_error "Failed to install modules"
        return 1
    }

    print_info "Building website"
    npm run build | tee "$LOG_FILE" && {
        print_success "Build successful, starting website"
        kill_existing
        nohup pnpm start >>"$SERVER_LOG" 2>&1 &
        print_success "Website is live and running"
    } || {
        print_error "Build failed"
        return 1
    }
}


# Main function
main() {
    cd "$REPO_DIR" || {
        print_error "Unable to change directory to $REPO_DIR"
        exit 1
    }

    if [ -f "$WHMCS_JSON" ]; then
        mv "$WHMCS_JSON" "$WHMCS_JSON_BACKUP"
        print_info "Backed up whmcs.json to whmcs.json.bak"
    fi

    print_info "Pulling latest changes from the production branch"
    git status | tee "$INFO_DIR"/git-status.log
    git pull origin production --rebase --autostash || {
        print_error "Failed to pull latest changes from production branch"
        exit 1
    }

    create_log_dirs
    website_build || {
        print_info "Build failed, attempting to build from previous commit"
        print_info "Reverting to previous commit"
        if ! git checkout HEAD~; then
            print_error "Failed to revert to previous commit"
            exit 1
        fi
        if ! website_build; then
            print_error "Build from previous commit failed"
            exit 1
        fi
    }
}

# Execute main function
main
