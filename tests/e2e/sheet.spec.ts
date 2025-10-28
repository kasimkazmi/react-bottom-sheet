import { test, expect } from '@playwright/test';

test.describe('Sheet Component E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should open and close sheet', async ({ page }) => {
    // Check that sheet is initially closed
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'closed');
    
    // Click trigger to open sheet
    await page.click('[data-testid="sheet-trigger"]');
    
    // Wait for sheet to open
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    
    // Click overlay to close sheet
    await page.click('[data-sheet-overlay]');
    
    // Wait for sheet to close
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'closed');
  });

  test('should handle drag interactions', async ({ page }) => {
    // Open the sheet first
    await page.click('[data-testid="sheet-trigger"]');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    
    // Get the sheet content element
    const sheetContent = page.locator('[data-sheet-content]');
    
    // Perform drag gesture
    await sheetContent.hover();
    await page.mouse.down();
    await page.mouse.move(0, 200); // Drag down
    await page.mouse.up();
    
    // Sheet should be closed after drag
    await expect(sheetContent).toHaveAttribute('data-sheet-state', 'closed');
  });

  test('should work on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Open sheet
    await page.click('[data-testid="sheet-trigger"]');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    
    // Test touch interactions
    const sheetContent = page.locator('[data-sheet-content]');
    await sheetContent.tap();
    
    // Sheet should still be open after tap
    await expect(sheetContent).toHaveAttribute('data-sheet-state', 'open');
  });

  test('should handle keyboard navigation', async ({ page }) => {
    // Focus the trigger
    await page.focus('[data-testid="sheet-trigger"]');
    
    // Press Enter to open sheet
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    
    // Press Escape to close sheet
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'closed');
  });

  test('should support different snap points', async ({ page }) => {
    // Navigate to snap points demo
    await page.click('[data-testid="snap-points-demo"]');
    
    // Open sheet
    await page.click('[data-testid="sheet-trigger"]');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    
    // Test snap point buttons
    await page.click('[data-testid="snap-50"]');
    // Sheet should snap to 50% height
    
    await page.click('[data-testid="snap-80"]');
    // Sheet should snap to 80% height
  });

  test('should handle non-dismissible sheets', async ({ page }) => {
    // Navigate to non-dismissible demo
    await page.click('[data-testid="non-dismissible-demo"]');
    
    // Open sheet
    await page.click('[data-testid="sheet-trigger"]');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    
    // Try to close by clicking overlay (should not work)
    await page.click('[data-sheet-overlay]');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    
    // Try to close by dragging (should not work)
    const sheetContent = page.locator('[data-sheet-content]');
    await sheetContent.hover();
    await page.mouse.down();
    await page.mouse.move(0, 200);
    await page.mouse.up();
    
    // Sheet should still be open
    await expect(sheetContent).toHaveAttribute('data-sheet-state', 'open');
  });

  test('should handle different directions', async ({ page }) => {
    // Test bottom sheet (default)
    await page.click('[data-testid="sheet-trigger"]');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    await page.click('[data-sheet-overlay]');
    
    // Test top sheet
    await page.click('[data-testid="top-sheet-trigger"]');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    await page.click('[data-sheet-overlay]');
    
    // Test left sheet
    await page.click('[data-testid="left-sheet-trigger"]');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    await page.click('[data-sheet-overlay]');
    
    // Test right sheet
    await page.click('[data-testid="right-sheet-trigger"]');
    await expect(page.locator('[data-sheet-content]')).toHaveAttribute('data-sheet-state', 'open');
    await page.click('[data-sheet-overlay]');
  });
});
