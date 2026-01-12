#!/bin/bash

if [ $# -lt 3 ]; then
    echo "Usage: $0 <operation> <number1> <number2>"
    echo "Operations: add, subtract, multiply, divide"
    exit 1
fi

operation=$1
num1=$2
num2=$3

case $operation in
    add)
        result=$(echo "$num1 + $num2" | bc -l)
        echo "Result: $result"
        ;;
    subtract)
        result=$(echo "$num1 - $num2" | bc -l)
        echo "Result: $result"
        ;;
    multiply)
        result=$(echo "$num1 * $num2" | bc -l)
        echo "Result: $result"
        ;;
    divide)
        if [ "$num2" = "0" ]; then
            echo "Error: Division by zero is not allowed"
            exit 1
        fi
        result=$(echo "scale=4; $num1 / $num2" | bc -l)
        echo "Result: $result"
        ;;
    *)
        echo "Error: Unknown operation '$operation'"
        echo "Valid operations: add, subtract, multiply, divide"
        exit 1
        ;;
esac
