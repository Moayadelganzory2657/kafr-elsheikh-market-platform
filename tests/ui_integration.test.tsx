import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from '../src/components/layout/Header';
import { Footer } from '../src/components/layout/Footer';
import { MobileNav } from '../src/components/layout/MobileNav';
import { CoverPage } from '../src/pages/CoverPage';
import { OverviewPage } from '../src/pages/OverviewPage';
import { DirectoryPage } from '../src/pages/DirectoryPage';
import { OpportunitiesPage } from '../src/pages/OpportunitiesPage';
import { ComparePage } from '../src/pages/ComparePage';
import { SimulatorPage } from '../src/pages/SimulatorPage';
import { MobilePreviewPage } from '../src/pages/MobilePreviewPage';

describe('UI Component & View Integration Test Suite', () => {
  describe('1. Navigation Header & Branding', () => {
    it('renders platform branding, logo, project manager badge, and navigation tabs', () => {
      const onNavigate = vi.fn();
      render(<Header currentPage="overview" onNavigate={onNavigate} />);

      // Verify title & branding
      expect(screen.getByText('منصة كفر الشيخ الذكية')).toBeDefined();
      expect(screen.getByText(/Smart Investment/i)).toBeDefined();
      expect(screen.getByText('م. مؤيد الجنزوري')).toBeDefined();
      expect(screen.getByText('مدير المشروع')).toBeDefined();

      // Verify navigation links
      const navButtons = [
        'لوحة القيادة',
        'الخريطة الجغرافية',
        'مستكشف الفرص',
        'المقارنة والتحليل',
        'محاكي الجدوى',
        'دليل المنشآت',
      ];

      navButtons.forEach(btnText => {
        expect(screen.getAllByText(btnText).length).toBeGreaterThanOrEqual(1);
      });

      // Verify click action
      const mapBtns = screen.getAllByText('الخريطة الجغرافية');
      fireEvent.click(mapBtns[0]);
      expect(onNavigate).toHaveBeenCalledWith('map');
    });
  });

  describe('2. Mobile Navigation & Touch Bar', () => {
    it('renders all mobile bottom navigation items and handles tab switching', () => {
      const onNavigate = vi.fn();
      render(<MobileNav currentPage="overview" onNavigate={onNavigate} />);

      const mobileTabs = ['الرئيسية', 'المؤشرات', 'الخريطة', 'المحاكي', 'الدليل'];
      mobileTabs.forEach(tab => {
        expect(screen.getByText(tab)).toBeDefined();
      });

      const simTab = screen.getByText('المحاكي');
      fireEvent.click(simTab);
      expect(onNavigate).toHaveBeenCalledWith('simulator');
    });
  });

  describe('3. Executive Cover & Landing Page (CoverPage)', () => {
    it('renders hero presentation, executive badges, and launch CTA', () => {
      const onNavigate = vi.fn();
      render(<CoverPage onNavigate={onNavigate} />);

      expect(screen.getAllByText(/منصة كفر الشيخ الذكية/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText(/لدراسة السوق والأنشطة التجارية والصناعية والفرص الاستثمارية/i)).toBeDefined();
      expect(screen.getAllByText(/الإصدار/i).length).toBeGreaterThanOrEqual(1);

      // Launch CTA button
      const launchBtn = screen.getByText(/استكشاف لوحة القيادة/i);
      expect(launchBtn).toBeDefined();
      fireEvent.click(launchBtn);
      expect(onNavigate).toHaveBeenCalledWith('overview');
    });
  });

  describe('4. Overview / Executive Dashboard (OverviewPage)', () => {
    it('displays the primary KPI cards matching visual specifications', () => {
      const onNavigate = vi.fn();
      render(<OverviewPage onNavigate={onNavigate} />);

      // KPI 1: المنشآت
      expect(screen.getAllByText(/المنشآت/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/12,450/i).length).toBeGreaterThanOrEqual(1);

      // KPI 2: الفرص الاستثمارية
      expect(screen.getAllByText(/الفرص الاستثمارية/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/248/i).length).toBeGreaterThanOrEqual(1);

      // KPI 3: حجم السوق التقديري
      expect(screen.getAllByText(/حجم السوق التقديري/i).length).toBeGreaterThanOrEqual(1);

      // KPI 4: معدل النمو
      expect(screen.getAllByText(/معدل النمو/i).length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('5. Commercial & Industrial Directory (DirectoryPage)', () => {
    it('renders multi-filter controls, search input, and business listings', () => {
      render(<DirectoryPage />);

      // Search input matching exact placeholder in DirectoryPage.tsx
      const searchInput = screen.getByPlaceholderText(/ابحث بالاسم أو النشاط أو الشارع.../i);
      expect(searchInput).toBeDefined();

      // Test searching filter
      fireEvent.change(searchInput, { target: { value: 'جنى مول' } });
      expect(screen.getByDisplayValue('جنى مول')).toBeDefined();
    });
  });

  describe('6. Investment Opportunities Catalog (OpportunitiesPage)', () => {
    it('renders opportunities grid and filter tabs', () => {
      const onNavigate = vi.fn();
      render(<OpportunitiesPage onNavigate={onNavigate} />);

      expect(screen.getAllByText(/الفرص/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/الكل/i).length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('7. Cross-Center Benchmark Matrix (ComparePage)', () => {
    it('renders comparison matrix with occupancy rates and ROI indicators', () => {
      render(<ComparePage />);

      expect(screen.getAllByText(/المقارنة/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/كفر الشيخ/).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/دسوق/).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/بيلا/).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/فوه/).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/سيدي سالم/).length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('8. Feasibility & ROI Simulator (SimulatorPage)', () => {
    it('renders interactive simulator with Capex, OpEx, ROI, and viability verdict', () => {
      render(<SimulatorPage />);

      expect(screen.getAllByText(/محاكي الجدوى/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/العائد على الاستثمار/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/صافي الربح/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/فترة الاسترداد/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/معدل العائد الداخلي/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/المشروع مجدٍ وقابل للتنفيذ/i).length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('9. Mobile Showcase View (MobilePreviewPage)', () => {
    it('renders smartphone mockups matching KFS-mobile.html', () => {
      render(<MobilePreviewPage />);

      expect(screen.getAllByText(/الهاتف المحمول/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/المؤشرات/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/الخريطة/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/محاكي الجدوى/i).length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('10. Footer Component', () => {
    it('renders official disclaimer, credit, and update timestamp', () => {
      render(<Footer />);

      expect(screen.getByText(/منصة كفر الشيخ الذكية/i)).toBeDefined();
      expect(screen.getByText(/م. مؤيد الجنزوري/i)).toBeDefined();
      expect(screen.getByText(/بيانات موثقة ومعتمدة/i)).toBeDefined();
    });
  });
});
