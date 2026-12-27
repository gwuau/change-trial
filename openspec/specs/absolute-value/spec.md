# absolute-value Specification

## Purpose
Allow consumers to obtain the absolute value of a JavaScript number.

## Requirements

### Requirement: Absolute value of a number
As a consumer, I want the absolute value of a number, so that I can use its non-negative magnitude. The exported `abs` function SHALL return the same numeric result as JavaScript `Math.abs` for every Number input.

#### Scenario: Positive and negative numbers
- **GIVEN** a positive or negative finite number, including a fractional value
- **WHEN** the consumer calls `abs` with it
- **THEN** the result is its non-negative magnitude

#### Scenario: Signed zero
- **GIVEN** positive zero or negative zero
- **WHEN** the consumer calls `abs` with it
- **THEN** the result is positive zero

#### Scenario: Infinite values
- **GIVEN** positive infinity or negative infinity
- **WHEN** the consumer calls `abs` with it
- **THEN** the result is positive infinity

#### Scenario: NaN
- **GIVEN** NaN
- **WHEN** the consumer calls `abs` with it
- **THEN** the result is NaN
