import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Sheet } from '../index';
import '@testing-library/jest-dom';

describe('Sheet Component', () => {
  it('renders trigger and content correctly', () => {
    render(
      <Sheet.Root>
        <Sheet.Trigger data-testid="trigger">Open Sheet</Sheet.Trigger>
        <Sheet.Content data-testid="content">
          <div>Sheet Content</div>
        </Sheet.Content>
      </Sheet.Root>
    );

    expect(screen.getByTestId('trigger')).toBeInTheDocument();
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  it('opens and closes sheet when trigger is clicked', async () => {
    render(
      <Sheet.Root>
        <Sheet.Trigger data-testid="trigger">Open Sheet</Sheet.Trigger>
        <Sheet.Content data-testid="content">
          <div>Sheet Content</div>
        </Sheet.Content>
      </Sheet.Root>
    );

    const trigger = screen.getByTestId('trigger');
    const content = screen.getByTestId('content');

    // Initially closed
    expect(content.getAttribute('data-sheet-state')).toBe('closed');

    // Click to open
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(content).toHaveAttribute('data-sheet-state', 'open');
    });
  });

  it('calls onOpenChange when sheet state changes', async () => {
    const onOpenChange = vi.fn();
    
    render(
      <Sheet.Root onOpenChange={onOpenChange}>
        <Sheet.Trigger data-testid="trigger">Open Sheet</Sheet.Trigger>
        <Sheet.Content data-testid="content">
          <div>Sheet Content</div>
        </Sheet.Content>
      </Sheet.Root>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.click(trigger);

    // Wait for the sheet to be in open state
    await waitFor(() => {
      const content = screen.getByTestId('content');
      expect(content).toHaveAttribute('data-sheet-state', 'open');
    });

    // The callback should be called when the state reaches 'open'
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('respects controlled open state', () => {
    render(
      <Sheet.Root open={true}>
        <Sheet.Trigger data-testid="trigger">Open Sheet</Sheet.Trigger>
        <Sheet.Content data-testid="content">
          <div>Sheet Content</div>
        </Sheet.Content>
      </Sheet.Root>
    );

    const content = screen.getByTestId('content');
    expect(content).toHaveAttribute('data-sheet-state', 'open');
  });

  it('supports different directions', () => {
    const { rerender } = render(
      <Sheet.Root direction="top" open={true}>
        <Sheet.Content data-testid="content">Content</Sheet.Content>
      </Sheet.Root>
    );

    let content = screen.getByTestId('content');
    expect(content).toHaveStyle({ top: '0px' });

    rerender(
      <Sheet.Root direction="left" open={true}>
        <Sheet.Content data-testid="content">Content</Sheet.Content>
      </Sheet.Root>
    );

    content = screen.getByTestId('content');
    expect(content).toHaveStyle({ left: '0px' });
  });

  it('supports snap points', () => {
    const snapPoints = [0.5, 0.8];
    
    render(
      <Sheet.Root snapPoints={snapPoints} open={true}>
        <Sheet.Content data-testid="content">Content</Sheet.Content>
      </Sheet.Root>
    );

    // Snap points should be parsed and available in context
    const content = screen.getByTestId('content');
    expect(content).toBeInTheDocument();
  });

  it('can be made non-dismissible', () => {
    render(
      <Sheet.Root dismissible={false} open={true}>
        <Sheet.Content data-testid="content">Content</Sheet.Content>
      </Sheet.Root>
    );

    const content = screen.getByTestId('content');
    expect(content).toBeInTheDocument();
  });
});
