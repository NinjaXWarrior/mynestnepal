#!/bin/sh

# Written by @pwnwriter
# This script builds the Nest Nepal website. If the build fails, it attempts to build from the previous commit.

### Variables
REPO_DIR="/home/ubuntu/nest-nepal"
INFO_DIR="/home/ubuntu/nest-nepal-log"
LOG_FILE="$INFO_DIR/build.log"
SERVER_LOG="$INFO_DIR/server.log"

# Color codes
RED='[0;31m'
GREEN='[0;32m'
YELLOW='[1;33m'
NC='[0m' # No Color

# -------------------- Helper functions ---------

# Appends log messages
append_log() {
    printf '%s - %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$1" | tee -a "$LOG_FILE"
}

# Prints informational messages
print_info() {
    local message="${1}"
    printf "${YELLOW}[INFO]${NC} %s\n" "$message"
    append_log "[INFO] $message"
}

# Prints success messages
print_success() {
    local message="${1}"
    printf "${GREEN}[SUCCESS]${NC} %s\n" "$message"
    append_log "[SUCCESS] $message"
}

# Prints error messages
print_error() {
    local message="${1}"
    printf "${RED}[ERROR]${NC} %s\n" "$message"
    append_log "[ERROR] $message"
}


# center align text
center_text() {
    local text="$1"
    local text_length=${#text}
    local padding=$(( (max_length - text_length) / 2 ))
    printf "%*s%s%*s\n" $padding "" "$text" $padding ""
}


print_app_info() {
    local npm_version=$(npm --version)
    local pnpm_version=$(pnpm --version)
    local node_version=$(node --version)

    local max_length=40


    printf "##########################################\n"
    printf "#                                        #\n"
    center_text "Version Info"
    printf "#                                        #\n"
    printf "##########################################\n"
    printf "#                                        #\n"
    center_text "Node.js version: ${node_version}"
    center_text "npm version: ${npm_version}"
    center_text "pnpm version: ${pnpm_version}"
    printf "#                                        #\n"
    printf "##########################################\n"
}

# Prints Git branch, commit hash, and committer info
print_git_info() {
    local branch commit_hash committer_info
    branch=$(git rev-parse --abbrev-ref HEAD)
    commit_hash=$(git rev-parse --short HEAD)
    committer_info=$(git log -1 --pretty=format:'%cn <%ce> committed %h (%s)' HEAD)

    printf "##########################################\n"
    printf "#                                        #\n"
    center_text "Git Information"
    printf "#                                        #\n"
    printf "##########################################\n"
    printf "#                                        #\n"
    center_text "Branch: $branch"
    center_text "Commit Hash: $commit_hash"
    center_text "Committer Info: $committer_info"
    printf "#                                        #\n"
    printf "##########################################\n\n"
}


# Creates log directories
create_log_dirs() {
    print_info "Creating log directories"
    mkdir -p "$INFO_DIR" || {
        print_error "Failed to create log directory"
        exit 1
    }
}

# Kills the current running process on port 3001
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
    pnpm install 2>&1 | tee -a "$LOG_FILE" || {
        print_error "Failed to install modules"
        return 1
    }

    print_info "Building website"
    npm run build 2>&1 | tee -a "$LOG_FILE"
    if [ $? -eq 0 ]; then
        print_success "Build successful, starting website"
        kill_existing
        nohup pnpm start >>"$SERVER_LOG" 2>&1 &
        print_success "Website is live and running"
    else
        print_error "Build failed"
        return 1
    fi
}

# Main function
main() {

    cd "$REPO_DIR" || {
        print_error "Unable to change directory to $REPO_DIR"
        exit 1
    }

    print_info "Pulling latest changes from the main branch"
    git pull --no-edit origin production || {
        print_error "Failed to pull latest changes from main branch"
        exit 1
    }

    print_app_info
    create_log_dirs
    print_git_info
    website_build

    if [ $? -ne 0 ]; then
        print_info "Build failed, attempting to build from previous commit"
        print_info "Reverting to previous commit"
        git checkout HEAD~ || {
            print_error "Failed to revert to previous commit"
            exit 1
        }
        website_build || {
            print_error "Build from previous commit failed"
            exit 1
        }
    fi
}

# Execute
main
