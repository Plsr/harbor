# Authentication

## Story 1: Login

**As a** visitor, **I want to** log in, **so that** I can access and manage my blogs.

#### Acceptance Criteria:

```gherkin
Feature: Login
  As a visitor, I want to log in so that I can access and manage my blogs.

  Scenario: Visitor logs in successfully
    Given I am on the public homepage
    And I am not logged in
    When I click the Login button
    And I complete the login flow
    Then I am taken to my blog management dashboard
```

---

## Story 2: Protected section redirects unauthenticated users

**As a** product owner, **I want** the blog management section to be inaccessible without login, **so that** users' blogs are protected from unauthorized access.

#### Acceptance Criteria:

```gherkin
Feature: Protected Route
  As a product owner, I want the blog management section to be
  inaccessible without login so that users' blogs are protected.

  Scenario: Visitor is redirected to login when accessing a protected page
    Given I am not logged in
    When I navigate directly to a protected page
    Then I am taken to the login page

  Scenario: Visitor lands on the intended page after logging in
    Given I am not logged in
    And I was redirected to the login page from a protected page
    When I complete the login flow
    Then I am taken to the page I originally tried to visit
```

---

## Story 3: Logout

**As a** blog author, **I want to** log out, **so that** my blogs are no longer accessible on this device.

#### Acceptance Criteria:

```gherkin
Feature: Logout
  As a blog author, I want to log out so that my blogs are
  no longer accessible on this device.

  Scenario: Authenticated user logs out
    Given I am logged in
    And I am on the blog management dashboard
    When I log out
    Then I am taken to the public homepage
    And the blog management section is no longer accessible to me
```
