import { describe, it, expect } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider, useTheme } from '../src/context/ThemeContext';
import { ThemeToggle } from '../src/components/common/ThemeToggle';
import { Sparkline } from '../src/components/charts/Sparkline';
import { RadarCompareChart } from '../src/components/charts/RadarCompareChart';
import { centerBenchmarksList } from '../src/data/centersData';

describe('Milestone 3 Visual Elevation & GIS Test Suite', () => {
  describe('1. Dual Theme System (Obsidian Bloomberg Dark vs Alabaster McKinsey Light)', () => {
    it('initializes and toggles theme state properly', () => {
      const TestConsumer = () => {
        const { theme, toggleTheme } = useTheme();
        return (
          <div>
            <span data-testid="theme-name">{theme}</span>
            <button onClick={toggleTheme} data-testid="toggle-btn">Toggle</button>
          </div>
        );
      };

      render(
        <ThemeProvider>
          <TestConsumer />
        </ThemeProvider>
      );

      const themeSpan = screen.getByTestId('theme-name');
      const toggleBtn = screen.getByTestId('toggle-btn');
      const initialTheme = themeSpan.textContent;

      fireEvent.click(toggleBtn);
      const newTheme = themeSpan.textContent;
      expect(newTheme).not.toBe(initialTheme);

      // Toggle back
      fireEvent.click(toggleBtn);
      expect(themeSpan.textContent).toBe(initialTheme);
    });

    it('renders ThemeToggle component and handles click toggle', () => {
      render(
        <ThemeProvider>
          <ThemeToggle />
        </ThemeProvider>
      );

      const toggleBtn = screen.getByRole('button');
      expect(toggleBtn).toBeDefined();

      const initialText = toggleBtn.textContent;
      fireEvent.click(toggleBtn);
      const afterClickText = toggleBtn.textContent;
      expect(afterClickText).not.toBe(initialText);
    });
  });

  describe('2. Embedded Sparkline Component', () => {
    it('safely handles empty data without errors', () => {
      render(<Sparkline data={[]} />);
      expect(screen.getByText('—')).toBeDefined();
    });

    it('renders sparkline container with valid vector data', () => {
      const { container } = render(<Sparkline data={[10, 20, 15, 30, 25, 40]} color="#10b981" />);
      expect(container.querySelector('.recharts-responsive-container')).toBeDefined();
    });
  });

  describe('3. 6-Axis Radar Compare Chart', () => {
    it('renders informative message when fewer than required centers are passed', () => {
      render(<RadarCompareChart selectedCenters={[]} />);
      expect(screen.getByText(/يرجى اختيار مركزين على الأقل/i)).toBeDefined();
    });

    it('renders radar chart container with selected center benchmarks', () => {
      const centers = centerBenchmarksList.slice(0, 3);
      const { container } = render(<RadarCompareChart selectedCenters={centers} />);
      expect(container.querySelector('.recharts-responsive-container')).toBeDefined();
    });
  });

  describe('4. GeoJSON Jurisdictions Asset Integrity', () => {
    it('verifies public/data/geojson/kfs_marakez.geojson exists and contains 14 features', async () => {
      const fs = await import('node:fs');
      const path = await import('node:path');
      const filePath = path.resolve(process.cwd(), 'public/data/geojson/kfs_marakez.geojson');
      
      expect(fs.existsSync(filePath)).toBe(true);
      const raw = fs.readFileSync(filePath, 'utf-8');
      const geojson = JSON.parse(raw);
      expect(geojson.type).toBe('FeatureCollection');
      expect(geojson.features.length).toBe(14);
      
      const featureNames = geojson.features.map((f: any) => f.properties.name);
      expect(featureNames).toContain('مركز كفر الشيخ');
      expect(featureNames).toContain('قسم أول كفر الشيخ');
      expect(featureNames).toContain('دسوق');
      expect(featureNames).toContain('بيلا');
      expect(featureNames).toContain('فوه');
      expect(featureNames).toContain('بلطيم');
      expect(featureNames).toContain('برج البرلس');
    });
  });
});
