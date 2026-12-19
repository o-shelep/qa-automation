# Swag Labs - Cart Page Test Plan

## Application Overview

Swag Labs is a demo e-commerce web application. The Cart page (/cart.html) lists products the user added from the inventory: quantity (QTY), product name (link to details), description, price and a Remove button. The page has Continue Shopping and Checkout buttons, a header with the cart badge and the burger menu (All Items, Logout, Reset App State). Cart contents are stored client-side and survive a page reload.

## Test Scenarios

### 1. Cart contents

**Seed:** `tests/seed.spec.ts`

#### 1.1. Empty cart shows no items

**File:** `tests/cart/empty-cart-shows-no-items.spec.ts`

**Steps:**
  1. Click the cart icon in the header
    - expect: The page title shows "Your Cart"
    - expect: No cart items are displayed
    - expect: The cart badge is not shown

#### 1.2. Single added item is displayed with details

**File:** `tests/cart/single-item-details.spec.ts`

**Steps:**
  1. Click "Add to cart" for "Sauce Labs Backpack"
    - expect: The cart badge shows "1"
  2. Click the cart icon
    - expect: One item is listed
    - expect: Item name is "Sauce Labs Backpack"
    - expect: Item price is "$29.99"
    - expect: QTY is "1"
    - expect: A "Remove" button is shown for the item

#### 1.3. Multiple items are listed in the order they were added

**File:** `tests/cart/multiple-items-order.spec.ts`

**Steps:**
  1. Add "Sauce Labs Bike Light", then "Sauce Labs Backpack", then "Sauce Labs Onesie"
    - expect: The cart badge shows "3"
  2. Open the cart
    - expect: Three items are listed in order: Bike Light, Backpack, Onesie

#### 1.4. Quantity is shown as a read-only value

**File:** `tests/cart/quantity-read-only.spec.ts`

**Steps:**
  1. Add "Sauce Labs Backpack" and open the cart
    - expect: QTY shows "1"
    - expect: QTY is plain text, there is no input to change it

#### 1.5. Adding the same product twice keeps a single cart line

**File:** `tests/cart/same-product-twice.spec.ts`

**Steps:**
  1. Click "Add to cart" for "Sauce Labs Backpack" twice
    - expect: After the first click the button changes to "Remove"
    - expect: The cart badge shows "1"
  2. Open the cart
    - expect: Backpack is listed once with QTY "1"

### 2. Removing items

**Seed:** `tests/seed.spec.ts`

#### 2.1. Remove one of several items

**File:** `tests/cart/remove-one-item.spec.ts`

**Steps:**
  1. Add "Sauce Labs Backpack" and "Sauce Labs Bike Light", open the cart
    - expect: Two items are listed
  2. Click "Remove" for "Sauce Labs Backpack"
    - expect: Only "Sauce Labs Bike Light" is listed
    - expect: The cart badge shows "1"

#### 2.2. Remove the last item empties the cart

**File:** `tests/cart/remove-last-item.spec.ts`

**Steps:**
  1. Add "Sauce Labs Backpack", open the cart and click "Remove"
    - expect: No items are listed
    - expect: The cart badge is not shown

#### 2.3. Removed item can be added again from inventory

**File:** `tests/cart/re-add-removed-item.spec.ts`

**Steps:**
  1. Add "Sauce Labs Backpack", open the cart and remove it
    - expect: The cart is empty
  2. Click "Continue Shopping"
    - expect: Backpack card shows "Add to cart" button
  3. Click "Add to cart" for Backpack and open the cart
    - expect: Backpack is listed again

### 3. Navigation and state

**Seed:** `tests/seed.spec.ts`

#### 3.1. Continue Shopping returns to inventory and keeps the cart

**File:** `tests/cart/continue-shopping.spec.ts`

**Steps:**
  1. Add "Sauce Labs Backpack", open the cart
    - expect: Backpack is listed
  2. Click "Continue Shopping"
    - expect: URL is /inventory.html
    - expect: The cart badge shows "1"
    - expect: Backpack card shows "Remove"

#### 3.2. Checkout opens customer information step

**File:** `tests/cart/checkout-opens-step-one.spec.ts`

**Steps:**
  1. Add "Sauce Labs Backpack", open the cart and click "Checkout"
    - expect: URL is /checkout-step-one.html
    - expect: Title shows "Checkout: Your Information"

#### 3.3. Checkout with an empty cart

**File:** `tests/cart/checkout-empty-cart.spec.ts`

**Steps:**
  1. Open the cart without adding items and click "Checkout"
    - expect: The customer information step (/checkout-step-one.html) opens - the application does not block checkout of an empty cart

#### 3.4. Product name opens product details

**File:** `tests/cart/item-name-opens-details.spec.ts`

**Steps:**
  1. Add "Sauce Labs Backpack", open the cart and click the product name
    - expect: Product details page for Backpack is shown
    - expect: "Back to products" button is shown

#### 3.5. Cart survives page reload

**File:** `tests/cart/cart-survives-reload.spec.ts`

**Steps:**
  1. Add "Sauce Labs Bike Light", open the cart and reload the page
    - expect: Bike Light is still listed
    - expect: The cart badge shows "1"

#### 3.6. Reset App State clears the cart

**File:** `tests/cart/reset-app-state.spec.ts`

**Steps:**
  1. Add "Sauce Labs Backpack", open the cart
    - expect: Backpack is listed
  2. Open the menu and click "Reset App State", then reload the cart page
    - expect: No items are listed
    - expect: The cart badge is not shown

#### 3.7. Cart is not accessible without login

**File:** `tests/cart/cart-requires-login.spec.ts`

**Steps:**
  1. Log out via the menu and navigate directly to /cart.html
    - expect: Login form is shown
    - expect: Error "Epic sadface: You can only access '/cart.html' when you are logged in." is displayed

#### 3.8. Cart page layout is responsive on mobile viewport

**File:** `tests/cart/mobile-layout.spec.ts`

**Steps:**
  1. Resize the browser to 375x667, add an item and open the cart
    - expect: All cart elements are visible without horizontal scrolling
