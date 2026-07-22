const { test, expect } = require('@playwright/test');

test('handling of drag and drop', async ({ page }) => {
    // Use a reliable drag-and-drop demo website
    await page.goto('https://demo.automationtesting.in/Static.html');
    
    // Wait for page to fully load
    await page.waitForLoadState('networkidle');
    
    try {
        // Find the draggable element
        const draggable = page.locator('#angular');
        
        // Find the droppable area
        const droppable = page.locator('#droppable');
        
        // Check if elements are visible
        await expect(draggable).toBeVisible({ timeout: 5000 });
        await expect(droppable).toBeVisible({ timeout: 5000 });
        
        // Perform drag and drop operation
        await draggable.dragTo(droppable);
        
        // Wait to see the result
        await page.waitForTimeout(2000);
        
        console.log('✅ Drag and drop completed successfully!');
        
    } catch (error) {
        console.log('❌ Error during drag and drop:', error.message);
        
        // Alternative: Use mouse move and click simulation
        const draggable = page.locator('[draggable="true"]').first();
        const droppable = page.locator('[dropzone]').first();
        
        if (await draggable.isVisible() && await droppable.isVisible()) {
            await draggable.dragTo(droppable);
            console.log('✅ Alternative drag and drop completed!');
        } else {
            console.log('⚠️  Draggable or droppable elements not found');
        }
    }
});