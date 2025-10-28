import type { NextPage } from 'next';
import { Sheet } from '@react-bottom-sheet/core';
import { useState } from 'react';

const Home: NextPage = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          React Bottom Sheet Playground
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Sheet Demo */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Basic Sheet</h2>
            <p className="text-gray-600 mb-4">
              A simple bottom sheet that can be opened and closed.
            </p>
            <Sheet.Root open={isOpen} onOpenChange={setIsOpen}>
              <Sheet.Trigger 
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                data-testid="sheet-trigger"
              >
                Open Sheet
              </Sheet.Trigger>
              <Sheet.Content 
                className="bg-white rounded-t-lg shadow-lg"
                data-testid="sheet-content"
              >
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Sheet Content</h3>
                  <p className="text-gray-600 mb-4">
                    This is the content of the bottom sheet. You can drag it down to close or click the overlay.
                  </p>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Close Sheet
                  </button>
                </div>
              </Sheet.Content>
              <Sheet.Overlay 
                className="bg-black bg-opacity-50"
                data-testid="sheet-overlay"
              />
            </Sheet.Root>
          </div>

          {/* Snap Points Demo */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Snap Points</h2>
            <p className="text-gray-600 mb-4">
              Sheet with multiple snap points for different heights.
            </p>
            <Sheet.Root snapPoints={[0.3, 0.6, 0.9]}>
              <Sheet.Trigger 
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                data-testid="snap-points-trigger"
              >
                Open with Snap Points
              </Sheet.Trigger>
              <Sheet.Content className="bg-white rounded-t-lg shadow-lg">
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Snap Points Demo</h3>
                  <div className="space-y-2">
                    <button 
                      className="w-full bg-blue-100 text-blue-800 px-4 py-2 rounded"
                      data-testid="snap-30"
                    >
                      Snap to 30%
                    </button>
                    <button 
                      className="w-full bg-blue-100 text-blue-800 px-4 py-2 rounded"
                      data-testid="snap-60"
                    >
                      Snap to 60%
                    </button>
                    <button 
                      className="w-full bg-blue-100 text-blue-800 px-4 py-2 rounded"
                      data-testid="snap-90"
                    >
                      Snap to 90%
                    </button>
                  </div>
                </div>
              </Sheet.Content>
              <Sheet.Overlay className="bg-black bg-opacity-50" />
            </Sheet.Root>
          </div>

          {/* Non-dismissible Demo */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Non-dismissible</h2>
            <p className="text-gray-600 mb-4">
              Sheet that cannot be dismissed by dragging or clicking overlay.
            </p>
            <Sheet.Root dismissible={false}>
              <Sheet.Trigger 
                className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
                data-testid="non-dismissible-trigger"
              >
                Open Non-dismissible
              </Sheet.Trigger>
              <Sheet.Content className="bg-white rounded-t-lg shadow-lg">
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Non-dismissible Sheet</h3>
                  <p className="text-gray-600 mb-4">
                    This sheet cannot be closed by dragging or clicking the overlay. 
                    You must use the close button.
                  </p>
                  <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                    Close Sheet
                  </button>
                </div>
              </Sheet.Content>
              <Sheet.Overlay className="bg-black bg-opacity-50" />
            </Sheet.Root>
          </div>

          {/* Different Directions Demo */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Different Directions</h2>
            <p className="text-gray-600 mb-4">
              Sheets can slide from different directions.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Sheet.Root direction="top">
                <Sheet.Trigger 
                  className="bg-orange-500 text-white px-3 py-2 rounded text-sm hover:bg-orange-600"
                  data-testid="top-sheet-trigger"
                >
                  Top
                </Sheet.Trigger>
                <Sheet.Content className="bg-white rounded-b-lg shadow-lg">
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Top Sheet</h4>
                    <p className="text-sm text-gray-600">Slides from top</p>
                  </div>
                </Sheet.Content>
                <Sheet.Overlay className="bg-black bg-opacity-50" />
              </Sheet.Root>

              <Sheet.Root direction="left">
                <Sheet.Trigger 
                  className="bg-pink-500 text-white px-3 py-2 rounded text-sm hover:bg-pink-600"
                  data-testid="left-sheet-trigger"
                >
                  Left
                </Sheet.Trigger>
                <Sheet.Content className="bg-white rounded-r-lg shadow-lg">
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Left Sheet</h4>
                    <p className="text-sm text-gray-600">Slides from left</p>
                  </div>
                </Sheet.Content>
                <Sheet.Overlay className="bg-black bg-opacity-50" />
              </Sheet.Root>

              <Sheet.Root direction="right">
                <Sheet.Trigger 
                  className="bg-indigo-500 text-white px-3 py-2 rounded text-sm hover:bg-indigo-600"
                  data-testid="right-sheet-trigger"
                >
                  Right
                </Sheet.Trigger>
                <Sheet.Content className="bg-white rounded-l-lg shadow-lg">
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Right Sheet</h4>
                    <p className="text-sm text-gray-600">Slides from right</p>
                  </div>
                </Sheet.Content>
                <Sheet.Overlay className="bg-black bg-opacity-50" />
              </Sheet.Root>

              <Sheet.Root direction="bottom">
                <Sheet.Trigger 
                  className="bg-teal-500 text-white px-3 py-2 rounded text-sm hover:bg-teal-600"
                  data-testid="bottom-sheet-trigger"
                >
                  Bottom
                </Sheet.Trigger>
                <Sheet.Content className="bg-white rounded-t-lg shadow-lg">
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Bottom Sheet</h4>
                    <p className="text-sm text-gray-600">Slides from bottom</p>
                  </div>
                </Sheet.Content>
                <Sheet.Overlay className="bg-black bg-opacity-50" />
              </Sheet.Root>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
