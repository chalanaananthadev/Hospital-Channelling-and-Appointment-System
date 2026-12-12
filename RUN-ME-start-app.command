#!/bin/bash
export JAVA_HOME="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home"
if [ ! -x "$JAVA_HOME/bin/java" ]; then
  JAVA_HOME="/opt/homebrew/opt/openjdk@21"
fi
export PATH="$JAVA_HOME/bin:$PATH"
ROOT="/Users/bimsaraimalka/Downloads/Hospital-Channelling-and-Appointment-System-chalana"
osascript <<APPLESCRIPT
tell application "Terminal"
  do script "export JAVA_HOME='$JAVA_HOME'; export PATH=\\\"\$JAVA_HOME/bin:\\\$PATH\\\"; cd '$ROOT/backend' && mvn spring-boot:run"
  do script "cd '$ROOT/frontend' && npm run dev"
end tell
APPLESCRIPT
echo "Started backend and frontend in Terminal."
