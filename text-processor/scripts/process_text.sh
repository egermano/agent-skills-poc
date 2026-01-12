#!/bin/bash

if [ $# -lt 2 ]; then
    echo "Usage: $0 <operation> <text>"
    echo "Operations: uppercase, lowercase, reverse, wordcount, capitalize"
    exit 1
fi

operation=$1
shift
text="$*"

case $operation in
    uppercase)
        echo "$text" | tr '[:lower:]' '[:upper:]'
        ;;
    lowercase)
        echo "$text" | tr '[:upper:]' '[:lower:]'
        ;;
    reverse)
        echo "$text" | rev
        ;;
    wordcount)
        count=$(echo "$text" | wc -w | tr -d ' ')
        echo "Word count: $count"
        ;;
    capitalize)
        echo "$text" | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) tolower(substr($i,2))}1'
        ;;
    *)
        echo "Error: Unknown operation '$operation'"
        echo "Valid operations: uppercase, lowercase, reverse, wordcount, capitalize"
        exit 1
        ;;
esac
