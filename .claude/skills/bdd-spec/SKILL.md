---
name: bdd-spec
description: Create user stories with Mike Cohn format and Gherkin acceptance criteria. Use when turning user needs into development-ready work with clear outcomes and testable conditions.
---

# Purpose

Create clear, concise user stories with Gherkin-style acceptance criteria. Use this to translate user needs into actionable development work that focuses on outcomes, ensures shared understanding between product and engineering, and provides testable success criteria.

This is not a feature spec — it's a conversation starter that captures _who_ benefits, _what_ they're trying to do, _why_ it matters, and _how_ you'll know it works.

# Key Concepts

## The Gherkin Format

```
Feature: Name of the Feature
  An optional, short user story.

  Scenario: Specific behavior scenario
    Given [step defining the preconditions]
    When [definition of the action taken]
    Then [definition of the outcome]
```

### Feature

- section denoting product or feature under test
- contains a one-line title
- contains extra lines for description
- description should include the user story
- may have one Background section
- may have multiple Scenario and Scenario Outline sections
- should be one Feature per feature file

### Scenario

- section for a specific behavior scenario
- contains a one-line title
- contains multiple Given, When, and Then steps
- each type of step is optional
- step order matters
- each scenario runs independently

### Given

- step to define the preconditions (initial state or context)
- should put the product under test into the desired state
- may be parameterized

### When

- step to define the action to be performed
- may be parameterized

### Then

- step to define the expected result from the action taken by When
- may be parameterized

### And

- an additional step added to a Given, When, or Then
- used instead of repeating Given, When, or Then
- example: Given-Given-When-Then = Given-And-When-Then
- associated with the immediately preceding step
- order matters

### But

- functions the same as And, but might be easier to read
- interchangeable with And

### Data Tables

- inline tabular data attached to a single step
- useful when a step needs structured input that would be awkward to express inline
- the first row is typically a header row describing the columns
- each subsequent row is one record or set of values
- example:

```gherkin
Given the following users exist:
  | name    | role    | status   |
  | Alice   | admin   | active   |
  | Bob     | viewer  | inactive |
```

- different from Scenario Outline: data tables pass data **into a single step**, Scenario Outline runs the **entire scenario** once per row in `Examples`
- do not use a data table when a simple parameter in the step text reads more clearly

### Scenario Outline

- runs the same scenario multiple times with different values
- uses `<placeholder>` tokens in steps and an `Examples` table to supply values
- each row in `Examples` produces one independent scenario run
- example:

```gherkin
Scenario Outline: discount applied by tier
  Given a customer with a <tier> account
  When they purchase a product worth <amount>
  Then they receive a <discount> discount

  Examples:
    | tier     | amount | discount |
    | standard | $100   | 0%       |
    | premium  | $100   | 5%       |
    | vip      | $100   | 10%      |
```

- prefer a Scenario Outline over copy-pasting near-identical scenarios
- keep the `Examples` table small; if it grows beyond ~5 rows, consider whether the scenarios are truly equivalent

## When to Use This

- Translating user needs into development work
- Backlog grooming and sprint planning
- Communicating value to engineering and design
- Ensuring testable acceptance criteria exist before development

## When NOT to Use This

- For pure technical debt or refactoring (use engineering tasks instead)
- Before understanding the user problem (write a problem statement first)

# Application

## Step 1: Gather Context

Before writing a story, ensure you have:

- **Problem understanding:** What need does this address?
- **Desired outcome:** What does success look like?
- **Constraints:** Technical, time, or scope limitations

**If missing context:** Run discovery interviews or problem validation work first. Ask the user questions.

## Step 2: Write the Acceptance Criteria

Fill in the template:

```markdown
#### Acceptance Criteria:

- **Feature:** [Brief summary of the feature under test]
- **Scenario:** [Brief, human-readable scenario describing value]
- **Given:** [Initial context or precondition]
- **and Given:** [Additional context or preconditions]
- **and Given:** [Additional context as needed]
- **and Given:** [UI-focused context ensuring 'When' can happen]
- **and Given:** [Outcomes-focused context ensuring 'Then' is delivered]
- **When:** [Event that triggers the action—aligns with 'I want to']
- **Then:** [Expected outcome—aligns with 'so that']
```

**Quality checks:**

- **Multiple Givens are okay:** Preconditions stack up (e.g., "Given I'm logged in" + "Given I have items in my cart")
- **Only one When:** If you need multiple "When" statements, you likely have multiple stories—split them
- **Only one Then:** If you need multiple "Then" statements, you likely have multiple stories—split them
- **Alignment:** Does "When" match "I want to"? Does "Then" match "so that"?

### Step 5: Validate and Refine

- **RLet user verify:** Does everyone understand who, what, why?
- **Ensure testability:** Can you prove "Then" happened?

# Examples

**Good (Business-focused):**

```gherkin
Given a customer with a premium account
When they purchase a product worth $500
Then they receive a 10% loyalty discount
```

**Bad (Too much technical detail):**

```gherkin
Given the database has a user with premium_flag = true in users table
When a POST request is sent to /api/purchase with JSON body {"amount":500}
Then the HTTP response status code is 200
And the response contains discount_percentage: 10
```

**Acceptable (Minimal technical context for clarity):**

```gherkin
Given a customer record exists with premium status
When they submit a purchase request for $500
Then the purchase is confirmed
And a 10% loyalty discount is applied
```
